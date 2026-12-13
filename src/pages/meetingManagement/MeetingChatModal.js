
import { useEffect, useRef, useState } from "react";

import {
  Modal,
  ModalHeader,
  ModalBody,
  Input,
  Button,
  Spinner,
} from "reactstrap";

import {
  Send,
  MessageCircle,
  Shield,
} from "react-feather";

import toast from "react-hot-toast";

import {
  getMeetingMessages,
  sendMeetingMessage,
  subscribeMeetingMessages,
} from "@src/services/meetingMessageService";

const MeetingChatModal = ({
  open,
  toggle,
  onClosed,
  meeting,
}) => {
  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState("");
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);

  const messagesContainerRef = useRef(null);
  const meetingId = meeting?.$id;


  useEffect(() => {
    if (!open || !meetingId) return;

    let isActive = true;
    let unsubscribe = null;

    const loadMessages = async () => {
      setLoading(true);

      try {
        const data = await getMeetingMessages(meetingId);

        if (!isActive) return;

        setMessages(data);

        unsubscribe = subscribeMeetingMessages(
          meetingId,
          (newMessage) => {
            if (!isActive) return;

            setMessages((previous) => {
              const exists = previous.some(
                (item) => item.$id === newMessage.$id
              );

              if (exists) return previous;

              return [...previous, newMessage];
            });
          }
        );
      } catch (error) {
        console.error("LOAD CHAT ERROR:", error);

        if (isActive) {
          toast.error("دریافت پیام‌های جلسه با خطا مواجه شد");
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    loadMessages();

    return () => {
      isActive = false;

      if (typeof unsubscribe === "function") {
        unsubscribe();
      } else if (unsubscribe?.unsubscribe) {
        unsubscribe.unsubscribe();
      }
    };
  }, [open, meetingId]);


  useEffect(() => {
    if (!open || loading) return;

    const container = messagesContainerRef.current;

    if (container) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, open, loading]);


  const handleSendMessage = async (event) => {
    event.preventDefault();

    const cleanMessage = messageText.trim();

    if (!cleanMessage || !meetingId || sending) return;

    setSending(true);

    try {
      const newMessage = await sendMeetingMessage({
        meetingId,
        message: cleanMessage,
      });

      setMessages((previous) => {
        const exists = previous.some(
          (item) => item.$id === newMessage.$id
        );

        if (exists) return previous;

        return [...previous, newMessage];
      });

      setMessageText("");
    } catch (error) {
      console.error("SEND MESSAGE ERROR:", error);
      toast.error("ارسال پیام با خطا مواجه شد");
    } finally {
      setSending(false);
    }
  };


  const formatMessageTime = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleTimeString("fa-IR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <Modal
      isOpen={open}
      toggle={toggle}
      centered
      size="lg"
      className="meeting-chat-modal"
      onClosed={onClosed}
      unmountOnClose={false}
    >
      <ModalHeader toggle={toggle}>
        <div className="d-flex align-items-center">
          <MessageCircle size={20} className="me-1" />
          <span>گفتگوی جلسه</span>
        </div>
      </ModalHeader>

      <ModalBody dir="rtl">

        <div className="d-flex align-items-center justify-content-between border-bottom pb-2 mb-3">
          <div>
            <h5 className="mb-1">
              {meeting?.title || "جلسه آنلاین"}
            </h5>

            <small className="text-muted">
              شناسه جلسه: {meetingId}
            </small>
          </div>

          <div className="d-flex align-items-center text-success">
            <Shield size={16} className="me-1" />
            <small>گفتگوی جلسه</small>
          </div>
        </div>


        <div
          ref={messagesContainerRef}
          className="meeting-chat-messages border rounded p-2 mb-3"
          style={{
            height: "380px",
            overflowY: "auto",
            background: "#f8f8f8",
            overscrollBehavior: "contain",
          }}
        >
          {loading ? (
            <div className="h-100 d-flex align-items-center justify-content-center">
              <Spinner color="primary" />
            </div>
          ) : messages.length === 0 ? (
            <div className="h-100 d-flex flex-column align-items-center justify-content-center text-muted">
              <MessageCircle size={35} className="mb-2" />

              <p className="mb-0">
                هنوز پیامی در این جلسه ارسال نشده است.
              </p>
            </div>
          ) : (
            messages.map((item) => (
              <div
                key={item.$id}
                className="d-flex justify-content-start mb-3"
              >
                <div
                  className="rounded p-2"
                  style={{
                    maxWidth: "80%",
                    background: "#e7f1ff",
                  }}
                >
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <strong className="text-primary">
                      {item.senderName}
                    </strong>

                    <small className="text-muted ms-2">
                      {formatMessageTime(item.createdAt)}
                    </small>
                  </div>

                  <div
                    style={{
                      whiteSpace: "pre-wrap",
                      overflowWrap: "anywhere",
                    }}
                  >
                    {item.message}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>


        <form onSubmit={handleSendMessage}>
          <div className="d-flex align-items-center gap-1">
            <Input
              value={messageText}
              onChange={(event) =>
                setMessageText(event.target.value)
              }
              placeholder="پیام خود را بنویسید..."
              disabled={sending || loading}
              maxLength={5000}
            />

            <Button
              color="primary"
              type="submit"
              disabled={
                sending ||
                !messageText.trim() ||
                loading
              }
            >
              {sending ? (
                <Spinner size="sm" />
              ) : (
                <Send size={16} />
              )}
            </Button>
          </div>
        </form>

        <small className="text-muted d-block mt-2">
          پیام‌های این جلسه ذخیره می‌شوند و بعداً نیز قابل مشاهده‌اند.
        </small>
      </ModalBody>
    </Modal>
  );
};

export default MeetingChatModal;
