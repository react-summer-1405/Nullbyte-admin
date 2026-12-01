
import { useEffect, useRef, useState } from "react";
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
  Alert,
} from "reactstrap";
import { ChevronRight, ChevronLeft } from "react-feather";

const AddNewsContent = ({ stepper, content, setContent }) => {
  const { skin } = useSkin();
  const isDark = skin === "dark";

  const holderRef = useRef(null);
  const editorRef = useRef(null);

  const [error, setError] = useState("");

  const background = isDark ? "#283046" : "#ffffff";
  const textColor = isDark ? "#ffffff" : "#5e5873";
  const borderColor = isDark ? "#404656" : "#ebe9f1";

  useEffect(() => {
    if (!holderRef.current) return;

    const editor = new EditorJS({
      holder: holderRef.current,
      data: content?.blocks ? content : { blocks: [] },
      placeholder: "متن خبر را اینجا بنویسید...",
      minHeight: 300,
      inlineToolbar: true,
      onReady: () => {
        editorRef.current = editor;
      },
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
      setError("");

      const data = await editorRef.current.save();

      setContent(data);
      stepper?.next();
    } catch {
      setError("ذخیره محتوای خبر با خطا مواجه شد.");
    }
  };

  return (
    <div className="add-news-content-editor">
      <style>
        {`
          .add-news-content-editor .codex-editor {
            background: ${background};
            color: ${textColor};
            border: 1px solid ${borderColor};
            border-radius: 0.375rem;
            padding: 1rem;
          }

          .add-news-content-editor .codex-editor__redactor {
            min-height: 300px;
            padding-bottom: 2rem !important;
          }

          .add-news-content-editor .ce-block,
          .add-news-content-editor .ce-paragraph {
            color: ${textColor};
          }

          .add-news-content-editor .ce-paragraph {
            line-height: 2;
          }

          .add-news-content-editor .ce-toolbar__plus,
          .add-news-content-editor .ce-toolbar__settings-btn {
            color: ${textColor};
          }

          .add-news-content-editor .ce-toolbar__plus:hover,
          .add-news-content-editor .ce-toolbar__settings-btn:hover {
            background: ${isDark ? "#3b4253" : "#f3f2f7"};
          }

          .add-news-content-editor .ce-inline-toolbar,
          .add-news-content-editor .ce-popover,
          .add-news-content-editor .ce-conversion-toolbar {
            background: ${background};
            border-color: ${borderColor};
            color: ${textColor};
          }

          .add-news-content-editor .ce-popover__item,
          .add-news-content-editor .ce-inline-tool {
            color: ${textColor};
          }

          .add-news-content-editor .ce-popover__item:hover,
          .add-news-content-editor .ce-inline-tool:hover {
            background: ${isDark ? "#3b4253" : "#f3f2f7"};
          }

          .add-news-content-editor .ce-paragraph[data-placeholder]:empty::before {
            color: ${isDark ? "#9ca3af" : "#b9b9c3"};
          }

          .add-news-content-editor [contenteditable="true"] {
            caret-color: ${textColor};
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
            افزودن محتوای خبر
          </CardTitle>
        </CardHeader>

        <CardBody>
          {error && (
            <Alert color="danger" fade={false}>
              {error}
            </Alert>
          )}

          <Row>
            <Col md="12">
              <div
                ref={holderRef}
                dir="rtl"
                className="w-100"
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
                  <ChevronRight size={16} className="me-50" />
                  مرحله قبل
                </Button>

                <Button
                  type="button"
                  color="primary"
                  onClick={handleNext}
                  disabled={!stepper}
                >
                  مرحله بعد
                  <ChevronLeft size={16} className="ms-50" />
                </Button>
              </div>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </div>
  );
};

export default AddNewsContent;
