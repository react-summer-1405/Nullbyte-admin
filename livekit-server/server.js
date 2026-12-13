
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const { randomUUID } = require("crypto");

const {
  AccessToken,
  RoomServiceClient,
} = require("livekit-server-sdk");

// Load the exact server env file and override old system variables
dotenv.config({
  path: path.join(__dirname, ".env.server"),
  override: true,
});

// Environment variables
const LIVEKIT_URL = (process.env.LIVEKIT_URL || "").trim();
const LIVEKIT_API_KEY = (process.env.LIVEKIT_API_KEY || "").trim();
const LIVEKIT_API_SECRET = (process.env.LIVEKIT_API_SECRET || "").trim();

const PORT = Number(process.env.PORT) || 5001;

const CLIENT_ORIGINS = (
  process.env.CLIENT_ORIGINS ||
  "http://localhost:3000,http://localhost:5173"
)
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

// Validate configuration
if (!LIVEKIT_URL || !LIVEKIT_API_KEY || !LIVEKIT_API_SECRET) {
  console.error("LiveKit configuration is incomplete.");
  process.exit(1);
}

if (!LIVEKIT_URL.startsWith("wss://")) {
  console.error("LIVEKIT_URL must start with wss://");
  process.exit(1);
}

// LiveKit server-side HTTP URL
const LIVEKIT_HTTP_URL = LIVEKIT_URL
  .replace(/^wss:\/\//, "https://")
  .replace(/^ws:\/\//, "http://");

// Express app
const app = express();

app.use(express.json());

app.use(
  cors({
    origin(origin, callback) {
      // Allow requests without origin (Postman/server-to-server)
      if (!origin || CLIENT_ORIGINS.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("CORS origin not allowed"));
    },
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// LiveKit Room Service
const roomService = new RoomServiceClient(
  LIVEKIT_HTTP_URL,
  LIVEKIT_API_KEY,
  LIVEKIT_API_SECRET
);

// Helpers
function getRoomName(meetingId) {
  return `nullbyte-${meetingId}`;
}

function validateMeetingId(meetingId) {
  return (
    typeof meetingId === "string" &&
    meetingId.trim().length > 0
  );
}

// Health check
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Nullbyte LiveKit Server is running",
    port: PORT,
  });
});

app.get("/health", (req, res) => {
  res.json({
    success: true,
    livekitConfigured: Boolean(
      LIVEKIT_URL &&
      LIVEKIT_API_KEY &&
      LIVEKIT_API_SECRET
    ),
  });
});

// Generate meeting token
app.post("/api/meetings/token", async (req, res) => {
  try {
    const { meetingId, participantName } = req.body;

    if (!validateMeetingId(meetingId)) {
      return res.status(400).json({
        success: false,
        message: "meetingId is required",
      });
    }

    const roomName = getRoomName(meetingId.trim());

    const identity = `participant-${randomUUID()}`;

    const displayName =
      typeof participantName === "string" &&
      participantName.trim()
        ? participantName.trim()
        : "Nullbyte Participant";

    const token = new AccessToken(
      LIVEKIT_API_KEY,
      LIVEKIT_API_SECRET,
      {
        identity,
        name: displayName,
        ttl: "2h",
      }
    );

    token.addGrant({
      roomJoin: true,
      room: roomName,
      canPublish: true,
      canSubscribe: true,
      canPublishData: true,
    });

    const jwt = await token.toJwt();

    console.log("----------------------------------");
    console.log("Meeting token generated");
    console.log("Room:", roomName);
    console.log("Identity:", identity);
    console.log("Token generated:", Boolean(jwt));
    console.log("----------------------------------");

    return res.json({
      success: true,
      token: jwt,
      serverUrl: LIVEKIT_URL,
      roomName,
    });
  } catch (error) {
    console.error("TOKEN GENERATION ERROR:", error.message);

    return res.status(500).json({
      success: false,
      message: "Could not generate meeting token",
    });
  }
});

// End meeting
app.post("/api/meetings/end", async (req, res) => {
  try {
    const { meetingId } = req.body;

    if (!validateMeetingId(meetingId)) {
      return res.status(400).json({
        success: false,
        message: "meetingId is required",
      });
    }

    const roomName = getRoomName(meetingId.trim());

    await roomService.deleteRoom(roomName);

    console.log("Meeting room deleted:", roomName);

    return res.json({
      success: true,
      message: "Meeting ended successfully",
      roomName,
    });
  } catch (error) {
    console.error("END MEETING ERROR:", error.message);

    return res.status(500).json({
      success: false,
      message: "Could not end meeting",
    });
  }
});

// Global error handler
app.use((error, req, res, next) => {
  console.error("SERVER ERROR:", error.message);

  if (error.message === "CORS origin not allowed") {
    return res.status(403).json({
      success: false,
      message: error.message,
    });
  }

  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
});

// Start server and verify LiveKit credentials
app.listen(PORT, async () => {
  console.log("----------------------------------");
  console.log("Nullbyte LiveKit Server running");
  console.log("Port:", PORT);
  console.log("LiveKit URL:", LIVEKIT_URL);
  console.log("API KEY loaded:", Boolean(LIVEKIT_API_KEY));
  console.log("API SECRET loaded:", Boolean(LIVEKIT_API_SECRET));
  console.log("API SECRET length:", LIVEKIT_API_SECRET.length);
  console.log("----------------------------------");

  console.log("Checking LiveKit credentials...");

  try {
    await roomService.listRooms();

    console.log("=================================");
    console.log("LIVEKIT AUTH: SUCCESS");
    console.log("API KEY and SECRET accepted by LiveKit Cloud.");
    console.log("=================================");
  } catch (error) {
    console.error("=================================");
    console.error("LIVEKIT AUTH: FAILED");
    console.error(
      "Status:",
      error.status || error.statusCode || "Unknown"
    );
    console.error("Message:", error.message);
    console.error("=================================");
  }
});
