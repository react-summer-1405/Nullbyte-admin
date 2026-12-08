
import { useEffect, useState } from "react";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Form,
  FormGroup,
  Label,
  Input,
  Spinner,
} from "reactstrap";
import toast from "react-hot-toast";
import apiClient from "../../../../services/apiClient";

const CommentReplyModal = ({
  comment,
  onClose,
  onSent,
  currentUserId,
  userIpAddress,
}) => {
  const [title, setTitle] = useState("");
  const [describe, setDescribe] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setTitle("");
    setDescribe("");
  }, [comment?.id]);

const handleSubmit = async (event) => {
  event.preventDefault();

  if (!comment || loading) return;

  if (!title.trim() || !describe.trim()) {
    toast.error("عنوان و متن پاسخ را وارد کنید");
    return;
  }

  try {
    setLoading(true);

    let response;

    if (comment.type === "course") {
      if (!comment.id || !comment.courseId) {
        throw new Error("شناسه دیدگاه یا دوره مشخص نیست");
      }

      const formData = new FormData();

      formData.append("CommentId", comment.id);
      formData.append("CourseId", comment.courseId);
      formData.append("Title", title.trim());
      formData.append("Describe", describe.trim());

      response = await apiClient.post(
        "/Course/AddReplyCourseComment",
        formData
      );
    } else if (comment.type === "news") {
      if (!comment.id || !comment.newsId) {
        throw new Error("شناسه دیدگاه یا خبر مشخص نیست");
      }

      const userId = Number(currentUserId);

      if (!Number.isInteger(userId) || userId <= 0) {
        throw new Error("شناسه ادمین مشخص نیست");
      }

      if (!userIpAddress?.trim()) {
        throw new Error("IP فرستنده مشخص نیست");
      }

      response = await apiClient.post(
        "/News/CreateNewsReplyComment",
        {
          newsId: comment.newsId,
          userIpAddress: userIpAddress.trim(),
          title: title.trim(),
          describe: describe.trim(),
          userId,
          parentId: comment.id,
        }
      );
    } else {
      throw new Error("نوع دیدگاه نامعتبر است");
    }

    if (response.data?.success === false) {
      throw new Error(
        response.data.message || "ثبت پاسخ ناموفق بود"
      );
    }

    toast.success("پاسخ با موفقیت ثبت شد");
    onSent?.();
    onClose();
  } catch (error) {
    toast.error(
      error.response?.data?.message ||
        error.message ||
        "خطا در ارسال پاسخ"
    );
  } finally {
    setLoading(false);
  }
};


  return (
    <Modal isOpen={Boolean(comment)} toggle={onClose} centered size="lg">
      <ModalHeader toggle={onClose}>
        ارسال پاسخ به دیدگاه
      </ModalHeader>

      <Form onSubmit={handleSubmit}>
        <ModalBody>
          <div className="mb-2">
            <Label className="fw-bolder">دیدگاه اصلی</Label>
            <div className="border rounded p-1">
              <div className="fw-bolder mb-50">
                {comment?.authorName || "نویسنده نامشخص"}
              </div>
              <p className="mb-0" style={{ overflowWrap: "anywhere" }}>
                {comment?.describe || "بدون متن"}
              </p>
            </div>
          </div>

          <FormGroup>
            <Label for="reply-title">عنوان پاسخ</Label>
            <Input
              id="reply-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="عنوان پاسخ را وارد کنید"
              disabled={loading}
              required
            />
          </FormGroup>

          <FormGroup>
            <Label for="reply-describe">متن پاسخ</Label>
            <Input
              id="reply-describe"
              type="textarea"
              rows="5"
              value={describe}
              onChange={(e) => setDescribe(e.target.value)}
              placeholder="متن پاسخ را بنویسید..."
              disabled={loading}
              required
            />
          </FormGroup>
        </ModalBody>

        <ModalFooter>
          <Button
            color="secondary"
            outline
            type="button"
            onClick={onClose}
            disabled={loading}
          >
            انصراف
          </Button>

          <Button
            color="primary"
            type="submit"
            disabled={loading}
          >
            {loading ? (
              <>
                <Spinner size="sm" className="me-50" />
                در حال ارسال
              </>
            ) : (
              "ارسال پاسخ"
            )}
          </Button>
        </ModalFooter>
      </Form>
    </Modal>
  );
};

export default CommentReplyModal;
