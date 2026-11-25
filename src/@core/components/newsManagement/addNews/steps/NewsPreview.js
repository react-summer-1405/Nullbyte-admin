
import { useEffect, useState } from "react";
import { convertToRaw } from "draft-js";
import { Editor } from "react-draft-wysiwyg";
import {
  CardBody,
  Row,
  Col,
  Button,
  Alert,
} from "reactstrap";
import { ChevronRight } from "react-feather";
import { createNews } from "../../../../services/newsService";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";

const NewsPreview = ({ stepper, formData, content, selectedImage }) => {
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  useEffect(() => {
    if (!selectedImage) {
      setImageUrl("");
      return;
    }

    if (typeof selectedImage === "string") {
      setImageUrl(selectedImage);
      return;
    }

    const url = URL.createObjectURL(selectedImage);
    setImageUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [selectedImage]);

  const handleSubmit = async () => {
    if (loading) return;

    try {
      setLoading(true);
      setMessage("");

      if (!formData.category?.value) {
        throw new Error("لطفاً دسته‌بندی مقاله را انتخاب کنید.");
      }

      if (!selectedImage) {
        throw new Error("لطفاً تصویر کاور مقاله را انتخاب کنید.");
      }

      if (!content?.getCurrentContent?.().hasText()) {
        throw new Error("لطفاً محتوای مقاله را وارد کنید.");
      }

      const data = new FormData();

      data.append("Title", formData.title);
      data.append("GoogleTitle", formData.googleTitle);
      data.append("GoogleDescribe", formData.googleDescribe);
      data.append("MiniDescribe", formData.miniDescribe);

      const articleContent = JSON.stringify(
        convertToRaw(content.getCurrentContent())
      );

      data.append("Describe", articleContent);
      data.append("Keyword", formData.keywords);
      data.append("IsSlider", String(formData.isShow));
      data.append("NewsCatregoryId", formData.category.value);

      let imageFile = selectedImage;

      if (typeof selectedImage === "string") {
        if (!selectedImage.startsWith("data:")) {
          throw new Error(
            "تصویر قابل ارسال نیست. لطفاً تصویر کاور را دوباره انتخاب کنید."
          );
        }

        const response = await fetch(selectedImage);
        const blob = await response.blob();

        imageFile = new File(
          [blob],
          "news-cover.jpg",
          { type: blob.type || "image/jpeg" }
        );
      }

      if (!(imageFile instanceof File)) {
        throw new Error("فایل تصویر معتبر نیست.");
      }

      data.append("Image", imageFile);

      const response = await createNews(data);

      if (response.data?.success) {
        setMessage(
          response.data.message || "مقاله با موفقیت ثبت شد."
        );
        setMessageType("success");
      } else {
        throw new Error(
          response.data?.message || "ثبت مقاله انجام نشد."
        );
      }
    } catch (error) {
      console.error("خطا در ثبت مقاله:", error);

      setMessage(
        error.response?.data?.message ||
        error.message ||
        "خطا در ثبت مقاله. دوباره تلاش کنید."
      );

      setMessageType("danger");
    } finally {
      setLoading(false);
    }
  };

  const PreviewItem = ({ label, value }) => (
    <Col md="6" className="mb-1">
      <div
        className="d-flex align-items-start gap-1 py-50"
        dir="rtl"
      >
        <span className="text-muted">{label}:</span>
        <span className="text-body text-start fw-semibold">
          {value || "—"}
        </span>
      </div>
    </Col>
  );

  const PreviewSection = ({ title, children }) => (
    <div className="mb-2">
      <h6 className="text-primary mb-1 text-start">
        {title}
      </h6>

      <div className="border-bottom mb-1" />

      {children}
    </div>
  );

  const hasArticleContent =
    content?.getCurrentContent?.().hasText();

  return (
    <div className="p-1">
      <div className="mb-2 text-start">
        <h4 className="mb-50 text-primary">
          پیش‌نمایش نهایی مقاله
        </h4>

        <p className="text-muted">
          اطلاعات وارد شده را قبل از ثبت مقاله بررسی کنید.
        </p>
      </div>

      <Row>
        <CardBody>
          {message && (
            <Alert color={messageType}>
              {message}
            </Alert>
          )}

          <PreviewSection title="اطلاعات پایه مقاله">
            <Row>
              <PreviewItem
                label="عنوان مقاله"
                value={formData.title}
              />

              <PreviewItem
                label="عنوان گوگل"
                value={formData.googleTitle}
              />

              <PreviewItem
                label="کلمات کلیدی"
                value={formData.keywords}
              />

              <PreviewItem
                label="دسته‌بندی"
                value={formData.category?.label}
              />

              <PreviewItem
                label="توضیح کوتاه"
                value={formData.googleDescribe}
              />

              <PreviewItem
                label="توضیح کوتاه در کارت"
                value={formData.miniDescribe}
              />

              <PreviewItem
                label="وضعیت نمایش در اسلایدر"
                value={formData.isShow ? "فعال" : "غیرفعال"}
              />
            </Row>
          </PreviewSection>

          <PreviewSection title="محتوای مقاله">
            <div
              className="p-1 text-body"
              dir="rtl"
              style={{
                minHeight: "150px",
                direction: "rtl",
                textAlign: "right",
                lineHeight: "2",
              }}
            >
              {hasArticleContent ? (
                <Editor
                  editorState={content}
                  readOnly
                  toolbarHidden
                  textAlignment="left"
                  wrapperClassName="w-100"
                  editorClassName="news-preview-editor"
                  editorStyle={{
                    direction: "rtl",
                    textAlign: "right",
                    minHeight: "150px",
                  }}
                />
              ) : (
                <p className="text-muted mb-0">
                  محتوایی وارد نشده است.
                </p>
              )}
            </div>
          </PreviewSection>

          <PreviewSection title="تصویر کاور مقاله">
            {imageUrl ? (
              <div className="d-flex justify-content-start">
                <img
                  src={imageUrl}
                  alt="کاور مقاله"
                  className="rounded"
                  style={{
                    width: "220px",
                    height: "140px",
                    objectFit: "cover",
                  }}
                />
              </div>
            ) : (
              <p className="text-muted mb-0">
                تصویری انتخاب نشده است.
              </p>
            )}
          </PreviewSection>

          <div className="d-flex justify-content-between mt-2">
            <Button
              type="button"
              color="secondary"
              outline
              onClick={() => stepper?.previous()}
              disabled={loading}
            >
              <ChevronRight size={16} className="me-50" />
              مرحله قبل
            </Button>

            <Button
              type="button"
              color="success"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? "در حال ثبت مقاله..." : "ثبت مقاله"}
            </Button>
          </div>
        </CardBody>
      </Row>
    </div>
  );
};

export default NewsPreview;
