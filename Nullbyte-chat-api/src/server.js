
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const chatRoutes = require("./routes/chat.routes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
  })
);

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Nullbyte Chat API is running.",
  });
});

app.use("/api/chat", chatRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Chat API running on port ${PORT}`);
});
