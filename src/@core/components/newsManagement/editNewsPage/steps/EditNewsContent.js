
import { useEffect, useRef } from "react";
import EditorJS from "@editorjs/editorjs";
import { useSkin } from "@hooks/useSkin";
import {
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  Row,
  Col,
  Button,
} from "reactstrap";
import { ChevronRight, ChevronLeft } from "react-feather";

const convertContent = (value) => {
  if (!value) {
    return {
      blocks: [],
    };
  }

  if (typeof value.getCurrentContent === "function") {
    const text = value
      .getCurrentContent()
      .getPlainText();

    return {
      blocks: text
        ? [
            {
              type: "paragraph",
              data: {
                text,
              },
            },
          ]
        : [],
    };
  }

  try {
    const parsed =
      typeof value === "string"
        ? JSON.parse(value)
        : value;

    if (parsed?.blocks && Array.isArray(parsed.blocks)) {
      const isDraftContent = parsed.blocks.some(
        (block) => block.type === "unstyled"
      );

      if (isDraftContent) {
        return {
          blocks: parsed.blocks
            .filter((block) => block.text)
            .map((block) => ({
              type: "paragraph",
              data: {
                text: block.text,
              },
            })),
        };
      }

      return parsed;
    }

    if (typeof parsed === "string") {
      return {
        blocks: parsed
          ? [
              {
                type: "paragraph",
                data: {
                  text: parsed,
                },
              },
            ]
          : [],
      };
    }

    return {
      blocks: [],
    };
  } catch {
    return {
      blocks: value
        ? [
            {
              type: "paragraph",
              data: {
                text: value,
              },
            },
          ]
        : [],
    };
  }
};

const EditNewsContent = ({
  stepper,
  content,
  setContent,
}) => {
  const { skin } = useSkin();
  const isDark = skin === "dark";

  const editorRef = useRef(null);
  const holderRef = useRef(null);
  const initialContentRef = useRef(
    convertContent(content)
  );

  useEffect(() => {
    if (!holderRef.current) return;

    const editor = new EditorJS({
      holder: holderRef.current,
      placeholder: "متن مقاله را ویرایش کنید...",
      data: initialContentRef.current,
      minHeight: 300,
      autofocus: false,
    });

    editorRef.current = editor;

    return () => {
      if (editorRef.current) {
        editorRef.current.destroy();
        editorRef.current = null;
      }
    };
  }, []);

  const handleNext = async () => {
    if (!editorRef.current) return;

    try {
      const data = await editorRef.current.save();

      setContent(data);
      stepper?.next();
    } catch (error) {
      console.error("خطا در ذخیره محتوای مقاله:", error);
    }
  };

  const background = isDark
    ? "#283046"
    : "#ffffff";

  const textColor = isDark
    ? "#ffffff"
    : "#5e5873";

  const borderColor = isDark
    ? "#404656"
    : "#ebe9f1";

  return (
    <div className="edit-news-content-editor">
      <style>
        {`
          .edit-news-content-editor .editorjs-holder {
            background: ${background};
            color: ${textColor};
            border: 1px solid ${borderColor};
            border-radius: 6px;
            min-height: 300px;
            padding: 16px 0;
          }

          .edit-news-content-editor .codex-editor {
            color: ${textColor};
          }

          .edit-news-content-editor .ce-block__content,
          .edit-news-content-editor .ce-toolbar__content {
            max-width: 100%;
          }

          .edit-news-content-editor .ce-paragraph {
            color: ${textColor};
            caret-color: ${textColor};
          }

          .edit-news-content-editor .ce-paragraph[data-placeholder]:empty::before {
            color: ${isDark ? "#9ca3af" : "#b9b9c3"};
          }

          .edit-news-content-editor .ce-toolbar__plus,
          .edit-news-content-editor .ce-toolbar__settings-btn {
            color: ${textColor};
          }

          .edit-news-content-editor .ce-toolbar__plus:hover,
          .edit-news-content-editor .ce-toolbar__settings-btn:hover {
            background: ${isDark ? "#3b4253" : "#f3f2f7"};
          }

          .edit-news-content-editor .codex-editor__redactor {
            padding-bottom: 30px;
          }
        `}
      </style>

      <Card
        style={{
          backgroundColor: background,
          color: textColor,
        }}
      >
        <CardHeader>
          <CardTitle tag="h4">
            ویرایش محتوای مقاله
          </CardTitle>
        </CardHeader>

        <CardBody>
          <Row>
            <Col md="12">
              <div
                ref={holderRef}
                className="editorjs-holder"
              />
            </Col>

            <Col md="12">
              <div className="d-flex justify-content-between mt-2">
                <Button
                  type="button"
                  color="secondary"
                  outline
                  onClick={() => stepper?.previous()}
                >
                  <ChevronRight
                    size={16}
                    className="me-50"
                  />
                  مرحله قبل
                </Button>

                <Button
                  type="button"
                  color="primary"
                  onClick={handleNext}
                  disabled={!stepper}
                >
                  مرحله بعد
                  <ChevronLeft
                    size={16}
                    className="ms-50"
                  />
                </Button>
              </div>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </div>
  );
};

export default EditNewsContent;
