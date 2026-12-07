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

import FileUploaderMultiple from "../courseTechnology/FileUploaderMultiple";
import { AppToast } from "../../../components/AppToast";

const AddStatusModal = ({
  isOpen,
  toggle,
  onSave,
  loading = false,
}) => {
  const [statusName, setStatusName] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);

  const handleClose = () => {
    if (loading) return;

    setStatusName("");
    setSelectedImage(null);
    toggle();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await onSave({
        statusName: statusName.trim(),
        selectedImage,
      });

      AppToast.success("وضعیت با موفقیت ثبت شد.");

      setStatusName("");
      setSelectedImage(null);
      toggle();
    } catch (error) {
      AppToast.error("ثبت وضعیت با خطا مواجه شد.");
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
        افزودن وضعیت جدید
      </OffcanvasHeader>

      <OffcanvasBody dir="rtl" className="text-end">
        <Form onSubmit={handleSubmit}>
          <Row>
            <Col xs="12" className="mb-2">
              <Label for="add-status-name">
                نام وضعیت
              </Label>

              <Input
                id="add-status-name"
                type="text"
                value={statusName}
                onChange={(e) => setStatusName(e.target.value)}
                placeholder="نام وضعیت را وارد کنید"
                required
              />
            </Col>

            <Col xs="12" className="mb-2">
              <FileUploaderMultiple
                onFilesChange={setSelectedImage}
              />
            </Col>
          </Row>

          <div className="d-flex justify-content-between mt-2">
            <Button
              color="primary"
              type="submit"
              disabled={loading}
            >
              {loading ? "در حال ثبت..." : "ثبت وضعیت"}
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

export default AddStatusModal;
