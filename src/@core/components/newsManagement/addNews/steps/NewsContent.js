
import { useState } from "react";
import { EditorState } from "draft-js";
import { Editor } from "react-draft-wysiwyg";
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
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";

const EditNewsContent = ({ stepper, content, setContent }) => {
  const { skin } = useSkin();
  const isDark = skin === "dark";

  const [value, setValue] = useState(
    () => content || EditorState.createEmpty()
  );

  const handleNext = () => {
    setContent(value);
    stepper?.next();
  };

  const background = isDark ? "#283046" : "#ffffff";
  const textColor = isDark ? "#ffffff" : "#5e5873";
  const borderColor = isDark ? "#404656" : "#ebe9f1";

  return (
    <div className="edit-news-content-editor">
      <style>
        {`
          .edit-news-content-editor .rdw-editor-toolbar {
            background: ${background} !important;
            border: 1px solid ${borderColor} !important;
          }

          .edit-news-content-editor .rdw-option-wrapper,
          .edit-news-content-editor .rdw-dropdown-wrapper {
            background: ${background} !important;
            border-color: ${borderColor} !important;
            color: ${textColor} !important;
            box-shadow: none !important;
          }

          .edit-news-content-editor .rdw-option-wrapper img {
            filter: ${isDark ? "invert(1)" : "none"};
          }

          .edit-news-content-editor .rdw-dropdown-wrapper:hover,
          .edit-news-content-editor .rdw-option-wrapper:hover {
            background: ${isDark ? "#3b4253" : "#f3f2f7"} !important;
          }

          .edit-news-content-editor .rdw-dropdown-optionwrapper {
            background: ${background} !important;
            border-color: ${borderColor} !important;
          }

          .edit-news-content-editor .rdw-dropdownoption-default {
            color: ${textColor} !important;
          }

          .edit-news-content-editor .rdw-dropdownoption-highlighted {
            background: ${isDark ? "#3b4253" : "#f3f2f7"} !important;
          }

          .edit-news-content-editor .DraftEditor-root,
          .edit-news-content-editor .DraftEditor-editorContainer,
          .edit-news-content-editor .public-DraftEditor-content {
            background: ${background} !important;
            color: ${textColor} !important;
          }

          .edit-news-content-editor .public-DraftEditor-content {
            min-height: 300px;
            caret-color: ${textColor};
          }

          .edit-news-content-editor .public-DraftEditor-content div,
          .edit-news-content-editor .public-DraftEditor-content span {
            color: ${textColor};
          }

          .edit-news-content-editor .public-DraftEditorPlaceholder-root {
            color: ${isDark ? "#9ca3af" : "#b9b9c3"} !important;
          }

          .edit-news-content-editor .rdw-link-modal,
          .edit-news-content-editor .rdw-image-modal,
          .edit-news-content-editor .rdw-embedded-modal,
          .edit-news-content-editor .rdw-colorpicker-modal {
            background: ${background} !important;
            color: ${textColor} !important;
            border-color: ${borderColor} !important;
          }

          .edit-news-content-editor .rdw-link-modal input,
          .edit-news-content-editor .rdw-image-modal input,
          .edit-news-content-editor .rdw-embedded-modal input {
            background: ${isDark ? "#161d31" : "#ffffff"} !important;
            color: ${textColor} !important;
            border-color: ${borderColor} !important;
          }

          .edit-news-content-editor .rdw-link-modal label,
          .edit-news-content-editor .rdw-image-modal label {
            color: ${textColor} !important;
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
          <CardTitle tag="h4">ویرایش محتوای خبر</CardTitle>
        </CardHeader>

        <CardBody>
          <Row>
            <Col md="12">
              <Editor
                editorState={value}
                onEditorStateChange={setValue}
                wrapperClassName="w-100"
                editorClassName="border rounded p-1"
                toolbarClassName="border rounded"
                placeholder="متن خبر را اینجا ویرایش کنید..."
                textAlignment="left"
                toolbarStyle={{
                  backgroundColor: background,
                  borderColor: borderColor,
                }}
                editorStyle={{
                  backgroundColor: background,
                  color: textColor,
                  minHeight: "300px",
                  caretColor: textColor,
                }}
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

export default EditNewsContent;
