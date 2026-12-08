import { useEffect, useState } from "react";
import { useSkin } from "@hooks/useSkin";
import {
  MessageSquare,
  CornerUpLeft,
  ThumbsUp,
  ThumbsDown,
  ChevronDown,
  User,
  Send,
  X,
} from "react-feather";

import {
  getNewsComments,
  getNewsReplies,
  createNewsReplyComment,
} from "../../../services/newsDetailsService";

import { AppToast } from "../../../components/AppToast";

// دریافت لیست از پاسخ API
const getList = (response) => {
  return (
    response?.data?.comments ||
    response?.data?.replies ||
    response?.data?.items ||
    response?.data ||
    response?.comments ||
    response?.replies ||
    response?.items ||
    response?.list ||
    response ||
    []
  );
};

// دریافت شناسه کامنت
const getCommentId = (comment) =>
  comment.id || comment.commentId || comment.newsCommentId;

// دریافت نام کاربر
const getUserName = (item) =>
  item.userName ||
  item.userFullName ||
  item.authorName ||
  item.fullName ||
  "کاربر ناشناس";

// دریافت متن کامنت
const getCommentText = (item) =>
  item.describe ||
  item.text ||
  item.comment ||
  item.commentText ||
  item.title ||
  item.description ||
  "";

// نمایش تاریخ
const formatDate = (date) => {
  if (!date) return "";

  const parsedDate = new Date(date);

  return Number.isNaN(parsedDate.getTime())
    ? String(date)
    : parsedDate.toLocaleDateString("fa-IR");
};

// دریافت شناسه کاربر از توکن
const getUserId = () => {
  try {
    const token = localStorage.getItem("accessToken");
    if (!token) return null;

    const payload = JSON.parse(
      atob(
        token
          .split(".")[1]
          .replace(/-/g, "+")
          .replace(/_/g, "/")
      )
    );

    return payload.accounts?.find((account) => account.isUse)?.id ?? null;
  } catch {
    return null;
  }
};

// نمایش یک پاسخ
const ReplyItem = ({ reply, isDark, borderColor, isLast }) => (
  <div
    className="py-2"
    style={{
      borderBottom: isLast ? "none" : `1px solid ${borderColor}`,
    }}
  >
    <div className="d-flex justify-content-between align-items-start">
      <div className="d-flex gap-2">
        <div
          className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
          style={{
            width: 32,
            height: 32,
            backgroundColor: isDark ? "#3b4253" : "#f0efff",
            color: "#7367f0",
          }}
        >
          <User size={16} />
        </div>

        <div>
          <h6 className="mb-1" style={{ color: "#7367f0" }}>
            {getUserName(reply)}
          </h6>

          <p className="mb-0">{getCommentText(reply)}</p>
        </div>
      </div>

      <small className="text-muted ms-1 flex-shrink-0">
        {formatDate(
          reply.inserDate ||
            reply.insertDate ||
            reply.date ||
            reply.creationDate ||
            reply.createdAt ||
            reply.createDate ||
            reply.commentDate
        )}
      </small>
    </div>
  </div>
);

const NewsComments = ({ newsId }) => {
  const { skin } = useSkin();
  const isDark = skin === "dark";

  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [openReplies, setOpenReplies] = useState({});
  const [replies, setReplies] = useState({});
  const [repliesLoading, setRepliesLoading] = useState({});

  const [replyingId, setReplyingId] = useState(null);
  const [replyTexts, setReplyTexts] = useState({});
  const [replyLoading, setReplyLoading] = useState({});

  const textColor = isDark ? "#b4b7bd" : "#6e6b7b";
  const borderColor = isDark ? "#3b4253" : "#ebe9f1";
  const backgroundColor = isDark ? "#283046" : "#fff";

  // دریافت کامنت‌ها
  useEffect(() => {
    if (!newsId) return;

    const fetchComments = async () => {
      try {
        setLoading(true);

        const response = await getNewsComments(newsId);
        const commentsList = getList(response);

        setComments(Array.isArray(commentsList) ? commentsList : []);

        // دریافت پاسخ‌های کامنت‌ها
        const results = await Promise.all(
          commentsList.map(async (comment) => {
            const id = getCommentId(comment);

            if (!id) return;

            try {
              const response = await getNewsReplies(id);

              setReplies((prev) => ({
                ...prev,
                [id]: getList(response),
              }));
            } catch (error) {
              console.error("خطا در دریافت پاسخ‌ها:", error);
            }
          })
        );
      } catch (error) {
        console.error("خطا در دریافت نظرات:", error);
        AppToast.error("دریافت نظرات با خطا مواجه شد.");
      } finally {
        setLoading(false);
      }
    };

    fetchComments();
  }, [newsId]);

  // باز و بسته کردن پاسخ‌ها
  const handleRepliesClick = async (id) => {
    setOpenReplies((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));

    if (replies[id]) return;

    try {
      setRepliesLoading((prev) => ({ ...prev, [id]: true }));

      const response = await getNewsReplies(id);

      setReplies((prev) => ({
        ...prev,
        [id]: getList(response),
      }));
    } catch (error) {
      console.error("خطا در دریافت پاسخ‌ها:", error);
      AppToast.error("دریافت پاسخ‌ها با خطا مواجه شد.");
    } finally {
      setRepliesLoading((prev) => ({ ...prev, [id]: false }));
    }
  };

  // ثبت پاسخ
  const handleSubmitReply = async (event, comment) => {
    event.preventDefault();

    const id = getCommentId(comment);
    const text = replyTexts[id]?.trim();
    const userId = getUserId();

    if (!text) {
      AppToast.error("لطفاً متن پاسخ را وارد کنید.");
      return;
    }

    if (!userId) {
      AppToast.error("شناسه کاربر از توکن قابل دریافت نیست.");
      return;
    }

    try {
      setReplyLoading((prev) => ({ ...prev, [id]: true }));

      const response = await createNewsReplyComment({
        newsId,
        userIpAddress: localStorage.getItem("userIpAddress") || "",
        title: "پاسخ به کامنت",
        describe: text,
        userId: Number(userId),
        parentId: id,
      });

      const newReply = {
        ...(response?.data?.reply || response?.reply || {}),
        describe: text,
        userId: Number(userId),
        userName: "کاربر",
        createdAt: new Date().toISOString(),
      };

      setReplies((prev) => ({
        ...prev,
        [id]: [...(prev[id] || []), newReply],
      }));

      setReplyTexts((prev) => ({ ...prev, [id]: "" }));
      setOpenReplies((prev) => ({ ...prev, [id]: true }));
      setReplyingId(null);

      AppToast.success("پاسخ شما با موفقیت ثبت شد.");
    } catch (error) {
      console.error("خطا در ثبت پاسخ:", error);

      AppToast.error(
        error.response?.data?.message || "ثبت پاسخ با خطا مواجه شد."
      );
    } finally {
      setReplyLoading((prev) => ({ ...prev, [id]: false }));
    }
  };

  if (loading) {
    return (
      <div className="rounded p-2" style={{ backgroundColor, color: textColor }}>
        در حال دریافت نظرات...
      </div>
    );
  }

  if (!comments.length) {
    return (
      <div className="rounded p-2" style={{ backgroundColor, color: textColor }}>
        هنوز نظری برای این خبر ثبت نشده است.
      </div>
    );
  }

  return (
    <div className="rounded" style={{ backgroundColor, color: textColor }}>
      <div
        className="d-flex align-items-center justify-content-between px-2 py-1"
        style={{ borderBottom: `1px solid ${borderColor}` }}
      >
        <h5 className="mb-0">
          نظرات کاربران ({comments.length.toLocaleString("fa-IR")})
        </h5>
      </div>

      {comments.map((comment, index) => {
        const id = getCommentId(comment);
        const isOpen = openReplies[id];
        const isReplying = replyingId === id;
        const commentReplies = replies[id] || [];

        return (
          <div
            key={id || index}
            className="px-2 py-2"
            style={{ borderBottom: `1px solid ${borderColor}` }}
          >
            <div className="d-flex justify-content-between align-items-start">
              <div className="d-flex flex-grow-1 gap-2">
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0 ms-1"
                  style={{
                    width: 42,
                    height: 42,
                    backgroundColor: isDark ? "#3b4253" : "#f0efff",
                    color: "#7367f0",
                  }}
                >
                  <User size={20} />
                </div>

                <div className="flex-grow-1">
                  <h6 className="mb-1" style={{ color: "#7367f0" }}>
                    {getUserName(comment)}
                  </h6>

                  <p className="mb-1">{getCommentText(comment)}</p>

                  <div className="d-flex align-items-center flex-wrap gap-3">
                    <div className="d-flex align-items-center">
                      <button
                        type="button"
                        className="btn btn-sm p-0 me-1"
                        style={{ color: "#ea5455" }}
                      >
                        <ThumbsDown size={14} />
                        <span className="ms-25">
                          {Number(comment.dislikes ?? comment.disLikeCount ?? comment.disLike ?? 0).toLocaleString("fa-IR")}
                        </span>
                      </button>

                      <button
                        type="button"
                        className="btn btn-sm p-0"
                        style={{ color: "#28c76f" }}
                      >
                        <ThumbsUp size={14} />
                        <span className="ms-25">
                          {Number(comment.likes ?? comment.likeCount ?? comment.like ?? 0).toLocaleString("fa-IR")}
                        </span>
                      </button>
                    </div>

                    <button
                      type="button"
                      className="btn btn-sm p-0"
                      style={{ color: "#28c76f" }}
                      onClick={() =>
                        setReplyingId(isReplying ? null : id)
                      }
                    >
                      <CornerUpLeft size={14} />
                      <span className="ms-25">
                        {isReplying ? "بستن فرم پاسخ" : "پاسخ دادن"}
                      </span>
                    </button>

                    {commentReplies.length > 0 && (
                      <button
                        type="button"
                        className="btn btn-sm p-0"
                        style={{ color: "#7367f0" }}
                        onClick={() => handleRepliesClick(id)}
                      >
                        <MessageSquare size={14} />
                        <span className="ms-25">
                          {isOpen ? "بستن پاسخ‌ها" : "نمایش پاسخ‌ها"}
                          {" "}({commentReplies.length.toLocaleString("fa-IR")})
                        </span>
                        <ChevronDown
                          size={14}
                          className="ms-25"
                          style={{
                            transform: isOpen ? "rotate(180deg)" : "rotate(0)",
                            transition: "transform 0.2s",
                          }}
                        />
                      </button>
                    )}
                  </div>

                  {isReplying && (
                    <form
                      className="mt-2"
                      onSubmit={(event) => handleSubmitReply(event, comment)}
                    >
                      <textarea
                        className="form-control mb-1"
                        rows="3"
                        placeholder="پاسخ خود را بنویسید..."
                        value={replyTexts[id] || ""}
                        onChange={(event) =>
                          setReplyTexts((prev) => ({
                            ...prev,
                            [id]: event.target.value,
                          }))
                        }
                        disabled={replyLoading[id]}
                      />

                      <div className="d-flex gap-1">
                        <button
                          type="submit"
                          className="btn btn-sm btn-primary d-flex align-items-center gap-1"
                          disabled={replyLoading[id]}
                        >
                          <Send size={14} />
                          {replyLoading[id] ? "در حال ارسال..." : "ارسال پاسخ"}
                        </button>

                        <button
                          type="button"
                          className="btn btn-sm btn-outline-secondary d-flex align-items-center gap-1"
                          onClick={() => setReplyingId(null)}
                          disabled={replyLoading[id]}
                        >
                          <X size={14} />
                          انصراف
                        </button>
                      </div>
                    </form>
                  )}

                  {isOpen && (
                    <div
                      className="mt-2"
                      style={{
                        borderRight: `2px solid ${borderColor}`,
                        paddingRight: 12,
                      }}
                    >
                      {repliesLoading[id] && (
                        <small>در حال دریافت پاسخ‌ها...</small>
                      )}

                      {!repliesLoading[id] && commentReplies.length === 0 && (
                        <small>پاسخی برای این کامنت وجود ندارد.</small>
                      )}

                      {commentReplies.map((reply, replyIndex) => (
                        <ReplyItem
                          key={getCommentId(reply) || replyIndex}
                          reply={reply}
                          isDark={isDark}
                          borderColor={borderColor}
                          isLast={replyIndex === commentReplies.length - 1}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <small className="text-muted ms-1 flex-shrink-0">
                {formatDate(
                  comment.inserDate ||
                    comment.insertDate ||
                    comment.date ||
                    comment.creationDate ||
                    comment.createdAt ||
                    comment.createDate ||
                    comment.commentDate
                )}
              </small>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default NewsComments;