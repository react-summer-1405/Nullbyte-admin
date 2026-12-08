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

import FileUploaderMultiple from "./FileUploaderMultiple";
import { AppToast } from "../../../components/AppToast";

const AddTechnologyModal = ({
  isOpen,
  toggle,
  onSave,
  loading = false,
}) => {
  const [formData, setFormData] = useState({
    techName: "",
    parentId: 0,
    describe: "",
  });

  const [selectedImage, setSelectedImage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await onSave({
        ...formData,
        parentId: Number(formData.parentId),
        selectedImage,
      });

      AppToast.success("تکنولوژی با موفقیت ثبت شد.");

      setFormData({
        techName: "",
        parentId: 0,
        describe: "",
      });

      setSelectedImage(null);
      toggle();
    } catch (error) {
      AppToast.error("ثبت تکنولوژی با خطا مواجه شد.");
    }
  };

  const handleClose = () => {
    if (loading) return;

    setFormData({
      techName: "",
      parentId: 0,
      describe: "",
    });

    setSelectedImage(null);
    toggle();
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
        افزودن تکنولوژی جدید
      </OffcanvasHeader>

      <OffcanvasBody>
        <Form onSubmit={handleSubmit}>
          <Row>
            <Col xs="12" className="mb-2">
              <Label for="add-tech-name">
                نام تکنولوژی
              </Label>

              <Input
                id="add-tech-name"
                name="techName"
                value={formData.techName}
                onChange={handleChange}
                placeholder="نام تکنولوژی را وارد کنید"
                required
              />
            </Col>

            <Col xs="12" className="mb-2">
              <Label for="add-tech-description">
                توضیحات تکنولوژی
              </Label>

              <Input
                id="add-tech-description"
                name="describe"
                type="textarea"
                rows="3"
                value={formData.describe}
                onChange={handleChange}
                placeholder="توضیحات تکنولوژی را وارد کنید"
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
              {loading ? "در حال ثبت..." : "ثبت تکنولوژی"}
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

export default AddTechnologyModal;
