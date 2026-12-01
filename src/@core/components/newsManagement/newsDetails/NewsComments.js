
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


const getList = (response) => {
  if (Array.isArray(response)) return response;
  if (Array.isArray(response?.data)) return response.data;
  if (Array.isArray(response?.comments)) return response.comments;
  if (Array.isArray(response?.replies)) return response.replies;
  if (Array.isArray(response?.items)) return response.items;
  if (Array.isArray(response?.list)) return response.list;
  if (Array.isArray(response?.data?.comments)) return response.data.comments;
  if (Array.isArray(response?.data?.replies)) return response.data.replies;
  if (Array.isArray(response?.data?.items)) return response.data.items;

  return [];
};


const formatDate = (date) => {
  if (!date) return "";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return String(date);
  }

  return parsedDate.toLocaleDateString("fa-IR");
};


const getCommentId = (comment) => {
  return comment.id || comment.commentId || comment.newsCommentId;
};


const getUserId = () => {
  const token = localStorage.getItem("accessToken");

  if (!token) return null;

  try {
    const tokenParts = token.split(".");

    if (!tokenParts[1]) return null;

    const base64 = tokenParts[1]
      .replace(/-/g, "+")
      .replace(/_/g, "/");

    const payload = JSON.parse(atob(base64));

    const activeAccount = payload.accounts?.find(
      (account) => account.isUse
    );

    return activeAccount?.id ?? null;
  } catch (error) {
    console.error("خطا در خواندن شناسه از توکن:", error);
    return null;
  }
};

const NewsComments = ({ newsId }) => {
  const { skin } = useSkin();
  const isDark = skin === "dark";

  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [openReplies, setOpenReplies] = useState({});
  const [repliesByComment, setRepliesByComment] = useState({});
  const [repliesLoading, setRepliesLoading] = useState({});
  const [repliesError, setRepliesError] = useState({});
  const [commentsWithReplies, setCommentsWithReplies] = useState({});


  const [replyingCommentId, setReplyingCommentId] = useState(null);
  const [replyTexts, setReplyTexts] = useState({});
  const [replyLoading, setReplyLoading] = useState({});
  const [replyError, setReplyError] = useState({});

  const textColor = isDark ? "#b4b7bd" : "#6e6b7b";
  const borderColor = isDark ? "#3b4253" : "#ebe9f1";
  const backgroundColor = isDark ? "#283046" : "#fff";


  useEffect(() => {
    if (!newsId) return;

    const fetchComments = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getNewsComments(newsId);
        const commentsList = getList(response);

        setComments(commentsList);

        const repliesResults = await Promise.all(
          commentsList.map(async (comment) => {
            const commentId = getCommentId(comment);

            if (!commentId) {
              return [commentId, false];
            }

            try {
              const repliesResponse = await getNewsReplies(commentId);
              const replies = getList(repliesResponse);

              setRepliesByComment((prev) => ({
                ...prev,
                [commentId]: replies,
              }));

              return [commentId, replies.length > 0];
            } catch (error) {
              console.error(
                `خطا در بررسی پاسخ‌های کامنت ${commentId}:`,
                error
              );

              return [commentId, false];
            }
          })
        );

        setCommentsWithReplies(Object.fromEntries(repliesResults));
      } catch (error) {
        console.error("خطا در دریافت کامنت‌ها:", error);
        setError("دریافت نظرات با خطا مواجه شد.");
      } finally {
        setLoading(false);
      }
    };

    fetchComments();
  }, [newsId]);


  const handleRepliesClick = async (commentId) => {
    if (!commentId) return;

    if (openReplies[commentId]) {
      setOpenReplies((prev) => ({
        ...prev,
        [commentId]: false,
      }));

      return;
    }

    setOpenReplies((prev) => ({
      ...prev,
      [commentId]: true,
    }));

    if (repliesByComment[commentId]) {
      return;
    }

    try {
      setRepliesLoading((prev) => ({
        ...prev,
        [commentId]: true,
      }));

      setRepliesError((prev) => ({
        ...prev,
        [commentId]: "",
      }));

      const response = await getNewsReplies(commentId);
      const replies = getList(response);

      setRepliesByComment((prev) => ({
        ...prev,
        [commentId]: replies,
      }));

      setCommentsWithReplies((prev) => ({
        ...prev,
        [commentId]: replies.length > 0,
      }));
    } catch (error) {
      console.error("خطا در دریافت پاسخ‌ها:", error);

      setRepliesError((prev) => ({
        ...prev,
        [commentId]: "دریافت پاسخ‌ها با خطا مواجه شد.",
      }));
    } finally {
      setRepliesLoading((prev) => ({
        ...prev,
        [commentId]: false,
      }));
    }
  };


  const handleReplyClick = (commentId) => {
    setReplyError((prev) => ({
      ...prev,
      [commentId]: "",
    }));

    setReplyingCommentId((prev) =>
      prev === commentId ? null : commentId
    );
  };


  const handleReplyTextChange = (commentId, value) => {
    setReplyTexts((prev) => ({
      ...prev,
      [commentId]: value,
    }));
  };


  const handleSubmitReply = async (event, comment) => {
    event.preventDefault();

    const commentId = getCommentId(comment);
    const replyText = replyTexts[commentId]?.trim();

    if (!replyText) {
      setReplyError((prev) => ({
        ...prev,
        [commentId]: "لطفاً متن پاسخ را وارد کنید.",
      }));

      return;
    }

    const userId = getUserId();

    if (!userId) {
      setReplyError((prev) => ({
        ...prev,
        [commentId]: "شناسه کاربر از توکن قابل دریافت نیست.",
      }));

      return;
    }

    const userIpAddress =
      localStorage.getItem("userIpAddress") || "";

    try {
      setReplyLoading((prev) => ({
        ...prev,
        [commentId]: true,
      }));

      setReplyError((prev) => ({
        ...prev,
        [commentId]: "",
      }));

      const response = await createNewsReplyComment({
        newsId: newsId,
        userIpAddress: userIpAddress,
        title: "پاسخ به کامنت",
        describe: replyText,
        userId: Number(userId),
        parentId: commentId,
      });

      const newReply = {
        ...(response?.data?.reply || response?.reply || {}),
        describe: replyText,
        userId: Number(userId),
        userName: "کاربر",
        createdAt: new Date().toISOString(),
      };

      setRepliesByComment((prev) => ({
        ...prev,
        [commentId]: [
          ...(prev[commentId] || []),
          newReply,
        ],
      }));

      setCommentsWithReplies((prev) => ({
        ...prev,
        [commentId]: true,
      }));

      setOpenReplies((prev) => ({
        ...prev,
        [commentId]: true,
      }));

      setReplyTexts((prev) => ({
        ...prev,
        [commentId]: "",
      }));

      setReplyingCommentId(null);
    } catch (error) {
      console.error("خطا در ثبت پاسخ:", error);

      setReplyError((prev) => ({
        ...prev,
        [commentId]:
          error.response?.data?.message ||
          "ثبت پاسخ با خطا مواجه شد.",
      }));
    } finally {
      setReplyLoading((prev) => ({
        ...prev,
        [commentId]: false,
      }));
    }
  };


  if (loading) {
    return (
      <div
        className="rounded p-2"
        style={{
          backgroundColor,
          color: textColor,
        }}
      >
        در حال دریافت نظرات...
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="rounded p-2"
        style={{
          backgroundColor,
          color: "#ea5455",
        }}
      >
        {error}
      </div>
    );
  }


  if (comments.length === 0) {
    return (
      <div
        className="rounded p-2"
        style={{
          backgroundColor,
          color: textColor,
        }}
      >
        هنوز نظری برای این خبر ثبت نشده است.
      </div>
    );
  }

  return (
    <div
      className="rounded"
      style={{
        backgroundColor,
        color: textColor,
      }}
    >
      <div
        className="d-flex align-items-center justify-content-between px-2 py-1"
        style={{
          borderBottom: `1px solid ${borderColor}`,
        }}
      >
        <h5 className="mb-0">
          نظرات کاربران
          <span className="ms-1">
            ({comments.length.toLocaleString("fa-IR")})
          </span>
        </h5>
      </div>

      {comments.map((comment, index) => {
        const commentId = getCommentId(comment);

        const userName =
          comment.userName ||
          comment.userFullName ||
          comment.authorName ||
          comment.fullName ||
          "کاربر ناشناس";

        const commentText =
          comment.describe ||
          comment.text ||
          comment.comment ||
          comment.title ||
          comment.commentText ||
          comment.description ||
          "";

        const commentDate = formatDate(
          comment.inserDate ||
            comment.insertDate ||
            comment.date ||
            comment.creationDate ||
            comment.createdAt ||
            comment.createDate ||
            comment.commentDate
        );

        const likes =
          comment.likes ??
          comment.likeCount ??
          comment.like ??
          0;

        const dislikes =
          comment.dislikes ??
          comment.disLikeCount ??
          comment.disLike ??
          0;

        const isOpen = openReplies[commentId];
        const replies = repliesByComment[commentId] || [];
        const isReplyFormOpen = replyingCommentId === commentId;

        return (
          <div
            key={commentId || index}
            className="px-2 py-2"
            style={{
              borderBottom: `1px solid ${borderColor}`,
            }}
          >
            <div className="d-flex justify-content-between align-items-start">
              <div className="d-flex flex-grow-1 gap-2">
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0 ms-1"
                  style={{
                    width: "42px",
                    height: "42px",
                    backgroundColor: isDark ? "#3b4253" : "#f0efff",
                    color: "#7367f0",
                  }}
                >
                  <User size={20} />
                </div>

                <div className="flex-grow-1">
                  <h6
                    className="mb-1"
                    style={{
                      color: "#7367f0",
                    }}
                  >
                    {userName}
                  </h6>

                  <p className="mb-1">{commentText}</p>

                  <div className="d-flex align-items-center flex-wrap gap-3">
                    <div className="d-flex align-items-center">
                      <button
                        type="button"
                        className="btn btn-sm p-0 me-1"
                        style={{ color: "#ea5455" }}
                      >
                        <ThumbsDown size={14} />
                        <span className="ms-25">
                          {Number(dislikes).toLocaleString("fa-IR")}
                        </span>
                      </button>

                      <button
                        type="button"
                        className="btn btn-sm p-0"
                        style={{ color: "#28c76f" }}
                      >
                        <ThumbsUp size={14} />
                        <span className="ms-25">
                          {Number(likes).toLocaleString("fa-IR")}
                        </span>
                      </button>
                    </div>


                    <button
                      type="button"
                      className="btn btn-sm p-0 me-1"
                      style={{ color: "#28c76f" }}
                      onClick={() => handleReplyClick(commentId)}
                    >
                      <CornerUpLeft size={14} />
                      <span className="ms-25">
                        {isReplyFormOpen
                          ? "بستن فرم پاسخ"
                          : "پاسخ دادن"}
                      </span>
                    </button>


                    {commentsWithReplies[commentId] && (
                      <button
                        type="button"
                        className="btn btn-sm p-0 me-1"
                        style={{ color: "#7367f0" }}
                        onClick={() => handleRepliesClick(commentId)}
                      >
                        <MessageSquare size={14} />

                        <span className="ms-25">
                          {isOpen
                            ? "بستن پاسخ‌ها"
                            : "نمایش پاسخ‌ها"}
                        </span>

                        <span className="ms-25">
                          ({replies.length.toLocaleString("fa-IR")})
                        </span>

                        <ChevronDown
                          size={14}
                          className="ms-25"
                          style={{
                            transform: isOpen
                              ? "rotate(180deg)"
                              : "rotate(0deg)",
                            transition: "transform 0.2s",
                          }}
                        />
                      </button>
                    )}
                  </div>


                  {isReplyFormOpen && (
                    <form
                      className="mt-2"
                      onSubmit={(event) =>
                        handleSubmitReply(event, comment)
                      }
                    >
                      <textarea
                        className="form-control mb-1"
                        rows="3"
                        placeholder="پاسخ خود را بنویسید..."
                        value={replyTexts[commentId] || ""}
                        onChange={(event) =>
                          handleReplyTextChange(
                            commentId,
                            event.target.value
                          )
                        }
                        disabled={replyLoading[commentId]}
                      />

                      {replyError[commentId] && (
                        <small
                          className="d-block mb-1"
                          style={{ color: "#ea5455" }}
                        >
                          {replyError[commentId]}
                        </small>
                      )}

                      <div className="d-flex gap-1">
                        <button
                          type="submit"
                          className="btn btn-sm btn-primary d-flex align-items-center gap-1"
                          disabled={replyLoading[commentId]}
                        >
                          <Send size={14} />

                          {replyLoading[commentId]
                            ? "در حال ارسال..."
                            : "ارسال پاسخ"}
                        </button>

                        <button
                          type="button"
                          className="btn btn-sm btn-outline-secondary d-flex align-items-center gap-1"
                          onClick={() => setReplyingCommentId(null)}
                          disabled={replyLoading[commentId]}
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
                        paddingRight: "12px",
                      }}
                    >
                      {repliesLoading[commentId] && (
                        <small className="d-block py-1">
                          در حال دریافت پاسخ‌ها...
                        </small>
                      )}

                      {repliesError[commentId] && (
                        <small
                          className="d-block py-1"
                          style={{ color: "#ea5455" }}
                        >
                          {repliesError[commentId]}
                        </small>
                      )}

                      {!repliesLoading[commentId] &&
                        !repliesError[commentId] &&
                        replies.length === 0 && (
                          <small className="d-block py-1">
                            پاسخی برای این کامنت وجود ندارد.
                          </small>
                        )}

                      {replies.map((reply, replyIndex) => {
                        const replyId =
                          reply.id ||
                          reply.commentId ||
                          reply.newsCommentId;

                        const replyUserName =
                          reply.userName ||
                          reply.userFullName ||
                          reply.authorName ||
                          reply.fullName ||
                          "کاربر ناشناس";

                        const replyText =
                          reply.describe ||
                          reply.text ||
                          reply.comment ||
                          reply.commentText ||
                          reply.title ||
                          reply.description ||
                          "";

                        const replyDate = formatDate(
                          reply.inserDate ||
                            reply.insertDate ||
                            reply.date ||
                            reply.creationDate ||
                            reply.createdAt ||
                            reply.createDate ||
                            reply.commentDate
                        );

                        return (
                          <div
                            key={replyId || replyIndex}
                            className="py-2"
                            style={{
                              borderBottom:
                                replyIndex !== replies.length - 1
                                  ? `1px solid ${borderColor}`
                                  : "none",
                            }}
                          >
                            <div className="d-flex justify-content-between align-items-start">
                              <div className="d-flex gap-2">
                                <div
                                  className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                                  style={{
                                    width: "32px",
                                    height: "32px",
                                    backgroundColor: isDark
                                      ? "#3b4253"
                                      : "#f0efff",
                                    color: "#7367f0",
                                  }}
                                >
                                  <User size={16} />
                                </div>

                                <div>
                                  <h6
                                    className="mb-1"
                                    style={{ color: "#7367f0" }}
                                  >
                                    {replyUserName}
                                  </h6>

                                  <p className="mb-0">{replyText}</p>
                                </div>
                              </div>

                              <small
                                className="text-muted ms-1 flex-shrink-0"
                                style={{ fontSize: "11px" }}
                              >
                                {replyDate}
                              </small>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              <small
                className="text-muted ms-1 flex-shrink-0"
                style={{ fontSize: "11px" }}
              >
                {commentDate}
              </small>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default NewsComments;
