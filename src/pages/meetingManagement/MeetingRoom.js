
import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  LiveKitRoom,
  RoomAudioRenderer,
  useParticipants,
  useLocalParticipant,
  useIsSpeaking,
  useTracks,
  VideoTrack,
  useRoomContext,
} from "@livekit/components-react";

import { RoomEvent, Track } from "livekit-client";
import "@livekit/components-styles";

import {
  AlertCircle,
  Clock,
  MessageCircle,
  Mic,
  MicOff,
  Monitor,
  MoreHorizontal,
  PhoneOff,
  Radio,
  Send,
  Users,
  Volume2,
  UserPlus,
} from "react-feather";

import {
  Spinner,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from "reactstrap";

import { endMeeting } from "@src/services/meetingService";

import {
  getMeetingMessages,
  sendMeetingMessage,
  subscribeMeetingMessages,
} from "@src/services/meetingMessageService";

import "./MeetingRoom.css";

const SERVER_URL = "http://localhost:5001";



const MeetingRoom = () => {
  const { meetingId } = useParams();
  const navigate = useNavigate();

  const [connection, setConnection] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [connectionStatus, setConnectionStatus] =
    useState("connecting");
  const [roomError, setRoomError] = useState("");
  const [endingMeeting, setEndingMeeting] = useState(false);


  const [pageMessage, setPageMessage] = useState("");


  const [endConfirmOpen, setEndConfirmOpen] = useState(false);


  

  const handleEndMeeting = () => {
    if (!meetingId) {
      setPageMessage("شناسه جلسه پیدا نشد.");
      return;
    }

    if (endingMeeting) return;

    setEndConfirmOpen(true);
  };

  const confirmEndMeeting = async () => {
    if (!meetingId || endingMeeting) return;

    try {
      setEndingMeeting(true);
      setPageMessage("");

      await endMeeting(meetingId);

      const response = await fetch(
        `${SERVER_URL}/api/meetings/end`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ meetingId }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "بستن اتاق LiveKit ناموفق بود."
        );
      }

      setEndConfirmOpen(false);

      navigate("/MeetingManagement", {
        replace: true,
      });
    } catch (error) {
      console.error("END MEETING ERROR:", error);

      setEndConfirmOpen(false);

      setPageMessage(
        error.message || "امکان پایان جلسه وجود ندارد."
      );
    } finally {
      setEndingMeeting(false);
    }
  };


  
  useEffect(() => {
    let cancelled = false;

    const connectToRoom = async () => {
      try {
        setLoading(true);
        setError("");

        if (!meetingId) {
          throw new Error(
            "شناسه جلسه در آدرس صفحه وجود ندارد."
          );
        }

        const response = await fetch(
          `${SERVER_URL}/api/meetings/token`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              meetingId,
              participantName: "مدیر جلسه",
            }),
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "خطا در دریافت توکن"
          );
        }

        if (!data.token || !data.serverUrl) {
          throw new Error(
            "اطلاعات اتصال به LiveKit ناقص است."
          );
        }

        if (!cancelled) {
          setConnection({
            token: data.token,
            serverUrl: data.serverUrl,
            roomName: data.roomName,
          });

          setLoading(false);
        }
      } catch (err) {
        console.error("TOKEN REQUEST ERROR:", err);

        if (!cancelled) {
          setError(
            err.message || "اتصال به سرور ناموفق بود"
          );

          setLoading(false);
        }
      }
    };

    connectToRoom();

    return () => {
      cancelled = true;
    };
  }, [meetingId]);



  
  if (loading) {
    return (
      <div className="meeting-loading">
        <Spinner color="primary" />
        <p>در حال آماده‌سازی اتاق جلسه...</p>
      </div>
    );
  }

  
  if (error) {
    return (
      <div className="meeting-error-page" dir="rtl">
        <AlertCircle size={46} />

        <h4>اتصال برقرار نشد</h4>

        <p>{error}</p>

        <button
          className="meeting-primary-button"
          onClick={() => navigate("/MeetingManagement")}
        >
          بازگشت به مدیریت جلسات
        </button>
      </div>
    );
  }

  if (!connection) return null;


  
  return (
    <>
      <LiveKitRoom
        token={connection.token}
        serverUrl={connection.serverUrl}
        connect={true}
        audio={true}
        video={false}
        options={{
          adaptiveStream: true,
          dynacast: true,
        }}
        onConnected={() => {
          setConnectionStatus("connected");
          setRoomError("");
        }}
        onDisconnected={(reason) => {
          console.warn("LIVEKIT DISCONNECTED:", reason);
          setConnectionStatus("disconnected");
        }}
        onError={(err) => {
          console.error("LIVEKIT ERROR:", err);
          setRoomError(
            err?.message || "خطای ناشناخته در اتصال LiveKit"
          );
        }}
      >
        <RoomAudioRenderer />

        <AudioMeetingContent
          meetingId={meetingId}
          connectionStatus={connectionStatus}
          roomError={roomError}
          pageMessage={pageMessage}
          onDismissPageMessage={() => setPageMessage("")}
          onLeave={handleEndMeeting}
          endingMeeting={endingMeeting}
        />
      </LiveKitRoom>



      <Modal
        isOpen={endConfirmOpen}
        toggle={() => {
          if (!endingMeeting) {
            setEndConfirmOpen(false);
          }
        }}
        centered
        className="meeting-end-modal"
        backdrop={endingMeeting ? "static" : true}
        keyboard={!endingMeeting}
      >
        <ModalHeader
          toggle={() => {
            if (!endingMeeting) {
              setEndConfirmOpen(false);
            }
          }}
        >
          پایان جلسه
        </ModalHeader>

        <ModalBody>
          <div className="text-center py-2">
            <div className="mb-3">
              <PhoneOff
                size={42}
                className="text-danger"
              />
            </div>

            <h5 className="mb-2">
              آیا از پایان جلسه مطمئن هستید؟
            </h5>

            <p className="text-muted mb-0">
              با پایان جلسه، تمام شرکت‌کنندگان از اتاق خارج می‌شوند
              و جلسه بسته خواهد شد.
            </p>
          </div>
        </ModalBody>

        <ModalFooter className="justify-content-center gap-1">
          <Button
            color="secondary"
            outline
            disabled={endingMeeting}
            onClick={() => setEndConfirmOpen(false)}
          >
            انصراف
          </Button>

          <Button
            color="danger"
            disabled={endingMeeting}
            onClick={confirmEndMeeting}
          >
            {endingMeeting ? (
              <>
                <Spinner size="sm" className="me-1" />
                در حال پایان جلسه...
              </>
            ) : (
              <>
                <PhoneOff size={15} className="me-1" />
                بله، جلسه پایان یابد
              </>
            )}
          </Button>
        </ModalFooter>
      </Modal>
    </>
  );
};



const AudioMeetingContent = ({
  meetingId,
  connectionStatus,
  roomError,
  pageMessage,
  onDismissPageMessage,
  onLeave,
  endingMeeting,
}) => {
  const participants = useParticipants();

  const {
    localParticipant,
    isMicrophoneEnabled,
    isScreenShareEnabled,
  } = useLocalParticipant();

  const [micLoading, setMicLoading] = useState(false);
  const [screenLoading, setScreenLoading] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [controlMessage, setControlMessage] = useState("");

  const isConnected = connectionStatus === "connected";

  useEffect(() => {
    if (!isConnected) return;

    const timer = setInterval(() => {
      setElapsedSeconds((previous) => previous + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isConnected]);

  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;

    return [hours, minutes, remainingSeconds]
      .map((value) => String(value).padStart(2, "0"))
      .join(":");
  };

  const toggleMicrophone = async () => {
    try {
      setMicLoading(true);
      setControlMessage("");

      await localParticipant.setMicrophoneEnabled(
        !isMicrophoneEnabled
      );
    } catch (error) {
      console.error("MICROPHONE ERROR:", error);

      setControlMessage(
        "تغییر وضعیت میکروفون انجام نشد. دسترسی میکروفون را بررسی کنید."
      );
    } finally {
      setMicLoading(false);
    }
  };

  const toggleScreenShare = async () => {
    try {
      setScreenLoading(true);
      setControlMessage("");

      await localParticipant.setScreenShareEnabled(
        !isScreenShareEnabled
      );
    } catch (error) {
      console.error("SCREEN SHARE ERROR:", error);

      setControlMessage(
        "اشتراک‌گذاری صفحه انجام نشد. اجازه مرورگر را بررسی کنید."
      );
    } finally {
      setScreenLoading(false);
    }
  };

  return (
    <div className="meeting-room" dir="rtl">


      <header className="meeting-header">
        <div className="meeting-brand">
          <div className="meeting-brand-icon">
            <Radio size={22} />
          </div>

          <div className="meeting-brand-info">
            <strong>Nullbyte Meeting</strong>
            <span>اتاق جلسه آنلاین</span>
          </div>
        </div>

        <div className="meeting-header-center">
          <div className="meeting-timer">
            <span className="meeting-live-dot" />
            <Clock size={15} />
            <span>{formatDuration(elapsedSeconds)}</span>
          </div>
        </div>

        <div className="meeting-header-actions">
          <div className="meeting-count">
            <Users size={17} />
            <span>{participants.length}</span>
          </div>

          <button
            type="button"
            className="meeting-exit-button"
            onClick={onLeave}
            disabled={endingMeeting}
          >
            {endingMeeting ? (
              <Spinner size="sm" />
            ) : (
              <PhoneOff size={16} />
            )}

            <span>
              {endingMeeting
                ? "در حال پایان جلسه..."
                : "پایان جلسه"}
            </span>
          </button>
        </div>
      </header>



      {pageMessage && (
        <div className="meeting-alert meeting-alert-danger">
          <AlertCircle size={18} />

          <span>{pageMessage}</span>

          <button
            type="button"
            className="meeting-alert-close"
            onClick={onDismissPageMessage}
            aria-label="بستن پیام"
          >
            ×
          </button>
        </div>
      )}

      {roomError && (
        <div className="meeting-alert meeting-alert-danger">
          <AlertCircle size={18} />
          <span>{roomError}</span>
        </div>
      )}

      {controlMessage && (
        <div className="meeting-alert meeting-alert-danger">
          <AlertCircle size={18} />

          <span>{controlMessage}</span>

          <button
            type="button"
            className="meeting-alert-close"
            onClick={() => setControlMessage("")}
            aria-label="بستن پیام"
          >
            ×
          </button>
        </div>
      )}

      {connectionStatus === "disconnected" && (
        <div className="meeting-alert meeting-alert-warning">
          <AlertCircle size={18} />
          <span>ارتباط با اتاق صوتی قطع شده است.</span>
        </div>
      )}



      <main className="meeting-main-layout">
        <aside className="meeting-chat-column">
          <MeetingChat meetingId={meetingId} />
        </aside>

        <section className="meeting-stage-column">
          <MainStage
            isConnected={isConnected}
            isMicrophoneEnabled={isMicrophoneEnabled}
            isScreenShareEnabled={isScreenShareEnabled}
            micLoading={micLoading}
            screenLoading={screenLoading}
            onToggleMicrophone={toggleMicrophone}
            onToggleScreenShare={toggleScreenShare}
            onLeave={onLeave}
            endingMeeting={endingMeeting}
          />
        </section>
      </main>



      <section className="meeting-participants-section">
        <div className="meeting-participants-heading">
          <div className="meeting-participants-title">
            <Users size={19} />
            <strong>شرکت‌کنندگان</strong>

            <span className="meeting-participants-count">
              {participants.length}
            </span>
          </div>

          <button
            className="meeting-icon-button"
            title="شرکت‌کنندگان"
            type="button"
          >
            <UserPlus size={18} />
          </button>
        </div>

        <div className="meeting-participants-list">
          {participants.map((participant) => (
            <ParticipantItem
              key={participant.identity}
              participant={participant}
            />
          ))}
        </div>
      </section>

      <footer className="meeting-footer">
        <Volume2 size={15} />

        <span>
          {isConnected
            ? "صدای جلسه فعال است"
            : "در انتظار اتصال به جلسه"}
        </span>
      </footer>
    </div>
  );
};



const MainStage = ({
  isConnected,
  isMicrophoneEnabled,
  isScreenShareEnabled,
  micLoading,
  screenLoading,
  onToggleMicrophone,
  onToggleScreenShare,
  onLeave,
  endingMeeting,
}) => {
  const screenTracks = useTracks([
    Track.Source.ScreenShare,
  ]);

  const activeScreens = screenTracks.filter(
    (track) => track.publication?.isSubscribed
  );

  const hasScreenShare = activeScreens.length > 0;

  return (
    <div className="meeting-stage">
      <div className="meeting-stage-topbar">
        <div className="meeting-stage-status">
          <span className="meeting-stage-status-dot" />

          {hasScreenShare
            ? "اشتراک‌گذاری صفحه"
            : "اتاق گفت‌وگوی صوتی"}
        </div>

        {hasScreenShare && (
          <div className="meeting-screen-share-label">
            <Monitor size={15} />
            <span>صفحه در حال اشتراک</span>
          </div>
        )}
      </div>

      <div className="meeting-stage-content">
        {hasScreenShare ? (
          <div className="meeting-screen-share-view">
            {activeScreens.map((track) => (
              <div
                className="meeting-screen-track"
                key={`${track.participant.identity}-${track.publication.trackSid}`}
              >
                <VideoTrack
                  trackRef={track}
                  className="meeting-screen-video"
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="meeting-audio-view">
            <div className="meeting-audio-orb">
              <Radio size={58} />
            </div>

            <h3>اتاق گفت‌وگوی صوتی</h3>

            <p>
              {isConnected
                ? "شما به جلسه متصل هستید. می‌توانید با شرکت‌کنندگان گفتگو کنید."
                : "در حال برقراری اتصال به جلسه..."}
            </p>

            <div className="meeting-audio-status">
              <span className="meeting-live-dot" />

              {isConnected ? "جلسه فعال است" : "در حال اتصال"}
            </div>
          </div>
        )}
      </div>

      <div className="meeting-control-bar">
        <button
          type="button"
          className={`meeting-control-button ${
            isMicrophoneEnabled ? "is-active" : "is-danger"
          }`}
          onClick={onToggleMicrophone}
          disabled={!isConnected || micLoading}
          title={
            isMicrophoneEnabled
              ? "قطع میکروفون"
              : "فعال کردن میکروفون"
          }
        >
          {micLoading ? (
            <Spinner size="sm" />
          ) : isMicrophoneEnabled ? (
            <Mic size={20} />
          ) : (
            <MicOff size={20} />
          )}
        </button>

        <button
          type="button"
          className={`meeting-control-button ${
            isScreenShareEnabled ? "is-primary" : ""
          }`}
          onClick={onToggleScreenShare}
          disabled={!isConnected || screenLoading}
          title={
            isScreenShareEnabled
              ? "توقف اشتراک صفحه"
              : "اشتراک‌گذاری صفحه"
          }
        >
          {screenLoading ? (
            <Spinner size="sm" />
          ) : (
            <Monitor size={20} />
          )}
        </button>

        <button
          type="button"
          className="meeting-control-button"
          title="شرکت‌کنندگان"
          onClick={() => {
            document
              .querySelector(".meeting-participants-section")
              ?.scrollIntoView({
                behavior: "smooth",
                block: "nearest",
              });
          }}
        >
          <Users size={20} />
        </button>

        <button
          type="button"
          className="meeting-control-button"
          title="گفت‌وگوی متنی"
          onClick={() => {
            document
              .querySelector(".meeting-chat-column")
              ?.scrollIntoView({
                behavior: "smooth",
                block: "nearest",
              });
          }}
        >
          <MessageCircle size={20} />
        </button>

        <button
          type="button"
          className="meeting-control-button meeting-control-more"
          title="پایان جلسه"
          onClick={onLeave}
          disabled={endingMeeting}
        >
          {endingMeeting ? (
            <Spinner size="sm" />
          ) : (
            <MoreHorizontal size={20} />
          )}
        </button>
      </div>
    </div>
  );
};



const MeetingChat = ({ meetingId }) => {
  const room = useRoomContext();

  const { localParticipant } = useLocalParticipant();

  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [chatError, setChatError] = useState("");
  const [loadingMessages, setLoadingMessages] = useState(true);

  const messagesEndRef = useRef(null);
  const messageInputRef = useRef(null);


  
  const normalizeMessage = (row) => ({
    id: row.$id,
    text: row.message || "",
    sender: row.senderName || "شرکت‌کننده",
    identity: row.senderId || "",
    role: row.senderRole || "user",
    time: row.createdAt || new Date().toISOString(),
  });


  
  const addMessage = (newMessage) => {
    if (!newMessage?.id) return;

    setMessages((previous) => {
      if (previous.some((item) => item.id === newMessage.id)) {
        return previous;
      }

      return [...previous, newMessage].sort(
        (a, b) =>
          new Date(a.time).getTime() -
          new Date(b.time).getTime()
      );
    });
  };


  
  useEffect(() => {
    if (!meetingId) return;

    let active = true;
    let unsubscribe;

    const initializeChat = async () => {
      setLoadingMessages(true);
      setChatError("");

      try {
        unsubscribe = subscribeMeetingMessages(
          meetingId,
          (row) => {
            if (!active) return;
            addMessage(normalizeMessage(row));
          }
        );

        const history = await getMeetingMessages(meetingId);

        if (!active) return;

        const normalizedHistory = history.map(normalizeMessage);

        setMessages((previous) => {
          const merged = new Map();

          previous.forEach((item) => {
            merged.set(item.id, item);
          });

          normalizedHistory.forEach((item) => {
            merged.set(item.id, item);
          });

          return Array.from(merged.values()).sort(
            (a, b) =>
              new Date(a.time).getTime() -
              new Date(b.time).getTime()
          );
        });
      } catch (error) {
        console.error("LOAD MEETING CHAT ERROR:", error);

        if (active) {
          setChatError(
            "دریافت پیام‌های ذخیره‌شده ناموفق بود."
          );
        }
      } finally {
        if (active) {
          setLoadingMessages(false);
        }
      }
    };

    initializeChat();

    return () => {
      active = false;

      if (typeof unsubscribe === "function") {
        unsubscribe();
      } else if (unsubscribe?.unsubscribe) {
        unsubscribe.unsubscribe();
      }
    };
  }, [meetingId]);


  
  useEffect(() => {
    if (!meetingId) return;

    const handleDataReceived = async (
      payload,
      participant
    ) => {
      try {
        // پیام خود مدیر را دوباره پردازش نکن
        if (
          participant?.identity &&
          participant.identity === localParticipant.identity
        ) {
          return;
        }

        const decoded = new TextDecoder().decode(payload);
        const data = JSON.parse(decoded);

        if (data.type !== "chat-message") return;

        const cleanText = data.text?.trim();

        if (!cleanText) return;

        const savedMessage = await sendMeetingMessage({
          meetingId,
          message: cleanText,
          senderId: participant?.identity || "unknown-user",
          senderName:
            data.sender ||
            participant?.name ||
            "شرکت‌کننده",
          senderRole: "user",
        });

        addMessage(normalizeMessage(savedMessage));
      } catch (error) {
        console.error("ADMIN CHAT RECEIVE ERROR:", error);

        setChatError(
          "پیام دریافت شد، اما ذخیره آن در تاریخچه ناموفق بود."
        );
      }
    };

    room.on(RoomEvent.DataReceived, handleDataReceived);

    return () => {
      room.off(RoomEvent.DataReceived, handleDataReceived);
    };
  }, [room, meetingId, localParticipant.identity]);

  
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);


  
  const handleSendMessage = async (event) => {
    event.preventDefault();

    const text = message.trim();

    if (!text || sending || !meetingId) return;

    try {
      setSending(true);
      setChatError("");

      const savedMessage = await sendMeetingMessage({
        meetingId,
        message: text,
        senderId: localParticipant.identity || "admin",
        senderName:
          localParticipant.name || "مدیر جلسه",
        senderRole: "admin",
      });

      const normalized = normalizeMessage(savedMessage);

      addMessage(normalized);

      const chatMessage = {
        type: "chat-message",
        id: savedMessage.$id,
        text,
        sender: normalized.sender,
        time: normalized.time,
      };

      const payload = new TextEncoder().encode(
        JSON.stringify(chatMessage)
      );

      await localParticipant.publishData(payload, {
        reliable: true,
      });

      setMessage("");
      messageInputRef.current?.focus();
    } catch (error) {
      console.error("ADMIN CHAT SEND ERROR:", error);

      setChatError(
        "ذخیره یا ارسال پیام انجام نشد. اتصال را بررسی کنید."
      );
    } finally {
      setSending(false);
    }
  };

 
  
  return (
    <div
      className="meeting-chat-card"
      style={{
        height: 380,
        minHeight: 380,
        maxHeight: 380,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div className="meeting-chat-header">
        <div className="meeting-chat-heading">
          <MessageCircle size={19} />
          <strong>گفت‌وگوی متنی</strong>
        </div>

        <span className="meeting-chat-online">
          <span className="meeting-live-dot" />
          آنلاین
        </span>
      </div>

      <div
        className="meeting-chat-messages"
        style={{
          flex: 1,
          minHeight: 0,
          overflowY: "auto",
        }}
      >
        {loadingMessages && messages.length === 0 && (
          <div className="meeting-chat-empty">
            <Spinner size="sm" />
            <span>در حال دریافت پیام‌ها...</span>
          </div>
        )}

        {!loadingMessages && messages.length === 0 && (
          <div className="meeting-chat-empty">
            <div className="meeting-chat-empty-icon">
              <MessageCircle size={27} />
            </div>

            <strong>هنوز پیامی وجود ندارد</strong>

            <span>
              اولین پیام را در این جلسه ارسال کنید.
            </span>
          </div>
        )}

        {messages.map((item) => (
          <div className="meeting-message" key={item.id}>
            <div className="meeting-message-meta">
              <strong>{item.sender}</strong>

              <small>
                {new Date(item.time).toLocaleTimeString(
                  "fa-IR",
                  {
                    hour: "2-digit",
                    minute: "2-digit",
                  }
                )}
              </small>
            </div>

            <div className="meeting-message-bubble">
              {item.text}
            </div>
          </div>
        ))}

        <div ref={messagesEndRef} />
      </div>

      {chatError && (
        <div className="meeting-chat-error">
          {chatError}
        </div>
      )}

      <form
        className="meeting-chat-form"
        onSubmit={handleSendMessage}
      >
        <input
          ref={messageInputRef}
          type="text"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="پیام خود را بنویسید..."
          maxLength={1000}
          disabled={sending}
        />

        <button
          type="submit"
          disabled={!message.trim() || sending}
          title="ارسال پیام"
        >
          {sending ? (
            <Spinner size="sm" />
          ) : (
            <Send size={18} />
          )}
        </button>
      </form>
    </div>
  );
};



const ParticipantItem = ({ participant }) => {
  const isSpeaking = useIsSpeaking(participant);

  const getInitials = (name) => {
    if (!name) return "?";

    const words = name.trim().split(/\s+/);

    if (words.length > 1) {
      return `${words[0][0]}${words[1][0]}`;
    }

    return name.slice(0, 2);
  };

  return (
    <div
      className={`meeting-participant ${
        isSpeaking ? "is-speaking" : ""
      }`}
    >
      <div className="meeting-participant-avatar">
        {getInitials(
          participant.name || participant.identity
        )}
      </div>

      <div className="meeting-participant-info">
        <strong>
          {participant.name || participant.identity}
        </strong>

        <span>
          {participant.isLocal ? "شما" : "شرکت‌کننده"}
        </span>
      </div>

      <div className="meeting-participant-status">
        {isSpeaking ? (
          <span className="meeting-speaking-indicator">
            <Radio size={16} />
          </span>
        ) : participant.isMicrophoneEnabled === false ? (
          <MicOff
            size={16}
            className="meeting-muted-icon"
          />
        ) : (
          <Mic size={16} className="meeting-mic-icon" />
        )}
      </div>
    </div>
  );
};

export default MeetingRoom;
