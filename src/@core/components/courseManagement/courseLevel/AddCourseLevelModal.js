
import { useState } from "react";

import {
  Offcanvas,
  OffcanvasHeader,
  OffcanvasBody,
  Form,
  Label,
  Input,
  Button,
} from "reactstrap";

import { AppToast } from "../../../components/AppToast";

const AddCourseLevelModal = ({
  isOpen,
  toggle,
  onSave,
  loading = false,
}) => {
  const [levelName, setLevelName] = useState("");

  const handleClose = () => {
    if (loading) return;

    setLevelName("");
    toggle();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await onSave({
        levelName: levelName.trim(),
      });

      AppToast.success("سطح دوره با موفقیت ثبت شد.");

      setLevelName("");
      toggle();
    } catch (error) {
      AppToast.error("ثبت سطح دوره با خطا مواجه شد.");
    }
  };

  return (
    <Offcanvas
      direction="end"
      isOpen={isOpen}
      toggle={handleClose}
      style={{
        width: "450px",
        maxWidth: "100%",
      }}
    >
      <OffcanvasHeader toggle={handleClose}>
        افزودن سطح دوره جدید
      </OffcanvasHeader>

      <OffcanvasBody dir="rtl" className="text-end">
        <Form onSubmit={handleSubmit}>
          <div className="mb-2">
            <Label for="add-course-level-name">
              نام سطح دوره
            </Label>

            <Input
              id="add-course-level-name"
              type="text"
              value={levelName}
              onChange={(e) => setLevelName(e.target.value)}
              placeholder="نام سطح دوره را وارد کنید"
              required
            />
          </div>

          <div className="d-flex justify-content-between mt-2">
            <Button
              color="primary"
              type="submit"
              disabled={loading}
            >
              {loading ? "در حال ثبت..." : "ثبت سطح دوره"}
            </Button>

            <Button
              color="secondary"
              outline
              type="button"
              onClick={handleClose}
              disabled={loading}
            >
              انصراف
            </Button>
          </div>
        </Form>
      </OffcanvasBody>
    </Offcanvas>
  );
};

export default AddCourseLevelModal;
