import { useState } from "react";
import {
  Offcanvas,
  OffcanvasHeader,
  OffcanvasBody,
  Form,
  Row,
  Col,
  Label,
  Input,
  Button,
} from "reactstrap";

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

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave({
      levelName: levelName.trim(),
    });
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
          <Row>
            <Col xs="12" className="mb-2">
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
            </Col>
          </Row>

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