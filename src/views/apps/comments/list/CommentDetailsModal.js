
import { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Badge,
  Spinner,
} from "reactstrap";
import apiClient from "../../../../services/apiClient";

const formatDate = (date) => {
  if (!date) return "-";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "-";

  return parsed.toLocaleString("fa-IR");
};

const getNewsReplies = (comments, parentId) => {
  const visited = new Set();

  const findReplies = (id, depth = 0) => {
    if (!id || visited.has(id)) return [];

    visited.add(id);

    return comments
      .filter((item) => item.parentId === id)
      .flatMap((item) => [
        { ...item, depth },
        ...findReplies(item.id, depth + 1),
      ]);
  };

  return findReplies(parentId);
};

const CommentDetailsModal = ({ comment, onClose }) => {
  const [newsTitle, setNewsTitle] = useState("");
  const [newsLoading, setNewsLoading] = useState(false);

  const [courseReplies, setCourseReplies] = useState([]);
  const [repliesLoading, setRepliesLoading] = useState(false);
  const [repliesError, setRepliesError] = useState("");

  const [replyUsers, setReplyUsers] = useState({});
  const [usersLoading, setUsersLoading] = useState(false);

  const newsComments = useSelector(
    (state) => state.comments.newsComments
  );

  const isNews = comment?.type === "news";

  const newsReplies = useMemo(() => {
    if (!isNews || !comment?.id) return [];

    return getNewsReplies(newsComments, comment.id);
  }, [newsComments, comment?.id, isNews]);

  const replies = isNews ? newsReplies : courseReplies;

  useEffect(() => {
    if (!isNews || !comment?.newsId) {
      setNewsTitle("");
      setNewsLoading(false);
      return;
    }

    let cancelled = false;

    const fetchNews = async () => {
      setNewsLoading(true);
      setNewsTitle("");

      try {
        const response = await apiClient.get(
          `/News/${comment.newsId}`
        );

        if (!cancelled) {
          const news = response.data;

          setNewsTitle(
            news?.title ||
              news?.detailsNewsDto?.title ||
              "عنوان خبر مشخص نیست"
          );
        }
      } catch {
        if (!cancelled) {
          setNewsTitle("عنوان خبر دریافت نشد");
        }
      } finally {
        if (!cancelled) {
          setNewsLoading(false);
        }
      }
    };

    fetchNews();

    return () => {
      cancelled = true;
    };
  }, [isNews, comment?.newsId]);

  useEffect(() => {
    setCourseReplies([]);
    setRepliesError("");
    setRepliesLoading(false);

    if (
      !comment ||
      comment.type !== "course" ||
      !comment.courseId ||
      !comment.id
    ) {
      return;
    }

    let cancelled = false;

    const fetchReplies = async () => {
      setRepliesLoading(true);

      try {
        const response = await apiClient.get(
          `/Course/GetCourseReplyCommnets/${comment.courseId}/${comment.id}`
        );

        const result = response.data;

        const fetchedReplies = Array.isArray(result)
          ? result
          : result?.comments ??
            result?.replies ??
            result?.data ??
            result?.replyComments ??
            null;

        if (!Array.isArray(fetchedReplies)) {
          throw new Error("ساختار پاسخ‌های دوره نامعتبر است");
        }

        if (!cancelled) {
          setCourseReplies(fetchedReplies);
        }
      } catch (error) {
        if (!cancelled) {
          setRepliesError(
            error.response?.data?.message ||
              error.message ||
              "خطا در دریافت پاسخ‌های دوره"
          );
        }
      } finally {
        if (!cancelled) {
          setRepliesLoading(false);
        }
      }
    };

    fetchReplies();

    return () => {
      cancelled = true;
    };
  }, [comment?.type, comment?.courseId, comment?.id]);

  useEffect(() => {
    setReplyUsers({});

    if (!isNews || newsReplies.length === 0) {
      setUsersLoading(false);
      return;
    }

    let cancelled = false;

    const userIds = [
      ...new Set(
        newsReplies
          .map((reply) => Number(reply.userId))
          .filter((id) => Number.isInteger(id) && id > 0)
      ),
    ];

    if (userIds.length === 0) {
      setUsersLoading(false);
      return;
    }

    const fetchUsers = async () => {
      setUsersLoading(true);

      try {
        const results = await Promise.allSettled(
          userIds.map((id) =>
            apiClient.get(`/User/UserDetails/${id}`)
          )
        );

        const users = {};

        results.forEach((result, index) => {
          if (result.status === "fulfilled") {
            const user = result.value.data;

            users[userIds[index]] = {
              name:
                [user?.fName, user?.lName]
                  .filter(Boolean)
                  .join(" ")
                  .trim() ||
                user?.userName ||
                `کاربر ${userIds[index]}`,
              picture: user?.currentPictureAddress || null,
            };
          }
        });

        if (!cancelled) {
          setReplyUsers(users);
        }
      } finally {
        if (!cancelled) {
          setUsersLoading(false);
        }
      }
    };

    fetchUsers();

    return () => {
      cancelled = true;
    };
  }, [isNews, newsReplies]);

  if (!comment) return null;

  return (
    <Modal
      isOpen={Boolean(comment)}
      toggle={onClose}
      centered
      size="lg"
    >
      <ModalHeader toggle={onClose}>
        جزئیات دیدگاه
      </ModalHeader>

      <ModalBody
        style={{
          maxHeight: "70vh",
          overflowY: "auto",
          padding: "1.5rem",
        }}
      >
        <div className="border rounded p-1 mb-2">
          <div className="d-flex align-items-center justify-content-between mb-1">
            <div className="d-flex align-items-center gap-1">
              {comment.pictureAddress ? (
                <img
                  src={comment.pictureAddress}
                  alt=""
                  className="rounded-circle"
                  style={{
                    width: 38,
                    height: 38,
                    objectFit: "cover",
                  }}
                />
              ) : (
                <div
                  className="rounded-circle bg-light-primary text-primary d-flex align-items-center justify-content-center"
                  style={{
                    width: 38,
                    height: 38,
                    fontWeight: 600,
                  }}
                >
                  {(comment.authorName || "?").charAt(0)}
                </div>
              )}

              <div>
                <div className="fw-bolder">
                  {comment.authorName || "نویسنده نامشخص"}
                </div>
                <small className="text-muted">
                  {formatDate(comment.date)}
                </small>
              </div>
            </div>

            <Badge color="light-primary">
              {isNews ? "خبر" : "دوره"}
            </Badge>
          </div>

          <div className="mb-1">
            <small className="text-muted">عنوان دیدگاه</small>
            <div className="fw-bolder mt-25">
              {comment.title || "بدون عنوان"}
            </div>
          </div>

          <div className="mb-1">
            <small className="text-muted">مربوط به</small>

            <div
              className="mt-25"
              style={{ overflowWrap: "anywhere" }}
            >
              {isNews ? (
                newsLoading ? (
                  <span className="d-flex align-items-center gap-50">
                    <Spinner size="sm" color="primary" />
                    در حال دریافت عنوان خبر...
                  </span>
                ) : (
                  newsTitle || "عنوان خبر مشخص نیست"
                )
              ) : (
                comment.sourceTitle || "نام دوره مشخص نیست"
              )}
            </div>
          </div>

          <div className="mb-1">
            <small className="text-muted">
              متن کامل دیدگاه
            </small>

            <p
              className="mt-50 mb-0"
              style={{
                whiteSpace: "pre-wrap",
                overflowWrap: "anywhere",
                lineHeight: "1.9",
              }}
            >
              {comment.describe || "متنی ثبت نشده"}
            </p>
          </div>

          <div className="mt-1">
            <small className="text-muted me-50">
              وضعیت:
            </small>

            {comment.accept == null ? (
              <Badge color="light-secondary">نامشخص</Badge>
            ) : (
              <Badge
                color={
                  comment.accept
                    ? "light-success"
                    : "light-warning"
                }
              >
                {comment.accept
                  ? "تأیید شده"
                  : "در انتظار تأیید"}
              </Badge>
            )}
          </div>
        </div>

        <div>
          <h5 className="fw-bolder mb-1">
            پاسخ‌های قبلی
            {!repliesLoading && !repliesError && (
              <span className="ms-50">
                ({replies.length})
              </span>
            )}
          </h5>

          {repliesLoading ? (
            <div className="d-flex align-items-center gap-1 py-2">
              <Spinner size="sm" color="primary" />
              در حال دریافت پاسخ‌ها...
            </div>
          ) : repliesError ? (
            <p className="text-danger">
              {repliesError}
            </p>
          ) : replies.length === 0 ? (
            <p className="text-muted mb-0">
              پاسخی برای این دیدگاه ثبت نشده است.
            </p>
          ) : (
            <div className="d-flex flex-column gap-1">
              {replies.map((reply, index) => {
                const user = isNews
                  ? replyUsers[Number(reply.userId)]
                  : null;

                const author =
                  user?.name ||
                  reply.userFullName ||
                  reply.authorName ||
                  reply.author ||
                  (reply.userId
                    ? `کاربر ${reply.userId}`
                    : "نویسنده نامشخص");

                const picture =
                  user?.picture ||
                  reply.pictureAddress ||
                  null;

                const replyDate =
                  reply.date ||
                  reply.insertDate ||
                  reply.inserDate;

                return (
                  <div
                    key={reply.id || reply.commentId || index}
                    className="border rounded p-1"
                    style={{
                      marginRight: isNews
                        ? Math.min(reply.depth || 0, 4) * 12
                        : 0,
                      overflowWrap: "anywhere",
                    }}
                  >
                    <div className="d-flex align-items-center justify-content-between mb-1">
                      <div className="d-flex align-items-center gap-50">
                        {picture ? (
                          <img
                            src={picture}
                            alt=""
                            className="rounded-circle"
                            style={{
                              width: 30,
                              height: 30,
                              objectFit: "cover",
                            }}
                          />
                        ) : (
                          <div
                            className="rounded-circle bg-light-primary text-primary d-flex align-items-center justify-content-center"
                            style={{
                              width: 30,
                              height: 30,
                              fontSize: "12px",
                              fontWeight: 600,
                            }}
                          >
                            {author.charAt(0)}
                          </div>
                        )}

                        <span className="fw-bolder">
                          {author}
                        </span>
                      </div>

                      <small className="text-muted">
                        {formatDate(replyDate)}
                      </small>
                    </div>

                    {(reply.title || reply.commentTitle) && (
                      <div className="fw-medium mb-50">
                        {reply.title || reply.commentTitle}
                      </div>
                    )}

                    <p
                      className="mb-0 text-muted"
                      style={{
                        whiteSpace: "pre-wrap",
                        overflowWrap: "anywhere",
                        lineHeight: "1.8",
                      }}
                    >
                      {reply.describe || "بدون متن"}
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          {usersLoading && isNews && (
            <small className="text-muted d-flex align-items-center gap-50 mt-1">
              <Spinner size="sm" />
              در حال دریافت اطلاعات نویسنده‌ها...
            </small>
          )}
        </div>
      </ModalBody>

      <ModalFooter>
        <Button color="secondary" outline onClick={onClose}>
          بستن
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default CommentDetailsModal;
