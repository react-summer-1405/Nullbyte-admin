
import {
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  Row,
  Col,
  Button,
  Alert,
  Spinner,
} from "reactstrap";
import { ChevronRight, Save } from "react-feather";

const renderInlineText = (text = "") => (
  <span dangerouslySetInnerHTML={{ __html: text }} />
);

const renderListItems = (items = []) => {
  return items.map((item, index) => {
    const text =
      typeof item === "string"
        ? item
        : item?.content || "";

    return (
      <li key={index}>
        {renderInlineText(text)}
      </li>
    );
  });
};

const renderBlock = (block, index) => {
  const data = block.data || {};

  switch (block.type) {
    case "paragraph":
      return (
        <p key={index} className="mb-1">
          {renderInlineText(data.text)}
        </p>
      );

    case "header": {
      const level = Math.min(
        Math.max(Number(data.level) || 2, 1),
        6
      );

      const Heading = `h${level}`;

      return (
        <Heading key={index} className="mt-2 mb-1">
          {renderInlineText(data.text)}
        </Heading>
      );
    }

    case "list": {
      const ListTag =
        data.style === "ordered" ? "ol" : "ul";

      return (
        <ListTag key={index} className="mb-1 ps-2">
          {renderListItems(data.items)}
        </ListTag>
      );
    }

    case "quote":
      return (
        <blockquote
          key={index}
          className="border-start border-primary border-3 ps-2 my-2"
        >
          <p className="mb-50">
            {renderInlineText(data.text)}
          </p>

          {data.caption && (
            <footer className="text-muted small">
              {renderInlineText(data.caption)}
            </footer>
          )}
        </blockquote>
      );

    case "image":
      return (
        <figure key={index} className="my-2">
          {data.file?.url && (
            <img
              src={data.file.url}
              alt={data.caption || "تصویر خبر"}
              className="img-fluid rounded"
              style={{
                maxHeight: "450px",
                objectFit: "contain",
              }}
            />
          )}

          {data.caption && (
            <figcaption className="text-muted small mt-50">
              {renderInlineText(data.caption)}
            </figcaption>
          )}
        </figure>
      );

    case "code":
      return (
        <pre
          key={index}
          className="bg-light p-1 rounded text-start"
          dir="ltr"
        >
          <code>{data.code}</code>
        </pre>
      );

    case "delimiter":
      return <hr key={index} className="my-2" />;

    default:
      return null;
  }
};

const EditNewsPreview = ({
  stepper,
  formData,
  content,
  imagePreview,
  onSubmit,
  saving,
  message,
  error,
}) => {
  const blocks = Array.isArray(content?.blocks)
    ? content.blocks
    : [];

  const hasContent = blocks.length > 0;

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

  return (
    <Card>
      <CardHeader>
        <CardTitle tag="h4">
          پیش‌نمایش نهایی خبر
        </CardTitle>
      </CardHeader>

      <CardBody>
        <div className="mb-2 text-start">
          <p className="text-muted">
            اطلاعات و تغییرات خبر را قبل از ذخیره بررسی کنید.
          </p>
        </div>

        {message && (
          <Alert color="success" fade={false}>
            {message}
          </Alert>
        )}

        {error && (
          <Alert color="danger" fade={false}>
            {error}
          </Alert>
        )}

        <PreviewSection title="اطلاعات پایه خبر">
          <Row>
            <PreviewItem
              label="عنوان خبر"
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
              label="توضیحات گوگل"
              value={formData.googleDescribe}
            />

            <PreviewItem
              label="توضیح کوتاه"
              value={formData.miniDescribe}
            />

            <PreviewItem
              label="وضعیت اسلایدر"
              value={formData.isShow ? "فعال" : "غیرفعال"}
            />
          </Row>
        </PreviewSection>

        <PreviewSection title="محتوای خبر">
          <div
            className="p-1 text-body"
            dir="rtl"
            style={{
              minHeight: "150px",
              direction: "rtl",
              textAlign: "right",
              lineHeight: "2",
              overflowWrap: "anywhere",
            }}
          >
            {hasContent ? (
              blocks.map((block, index) =>
                renderBlock(block, index)
              )
            ) : (
              <p className="text-muted mb-0">
                محتوایی وارد نشده است.
              </p>
            )}
          </div>
        </PreviewSection>

        <PreviewSection title="تصویر کاور خبر">
          {imagePreview ? (
            <div className="d-flex justify-content-start">
              <img
                src={imagePreview}
                alt="کاور خبر"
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
              تصویری برای خبر انتخاب نشده است.
            </p>
          )}
        </PreviewSection>

        <div className="d-flex justify-content-between mt-2">
          <Button
            type="button"
            color="secondary"
            outline
            onClick={() => stepper?.previous()}
            disabled={saving}
          >
            <ChevronRight size={16} className="me-50" />
            مرحله قبل
          </Button>

          <Button
            type="button"
            color="success"
            onClick={onSubmit}
            disabled={saving}
          >
            {saving ? (
              <>
                <Spinner size="sm" className="me-50" />
                در حال ذخیره...
              </>
            ) : (
              <>
                <Save size={16} className="me-50" />
                ذخیره تغییرات
              </>
            )}
          </Button>
        </div>
      </CardBody>
    </Card>
  );
};

export default EditNewsPreview;
