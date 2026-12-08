import { useEffect, useState } from "react";

import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Form,
  Row,
  Col,
  Label,
  Input,
  Button,
} from "reactstrap";

import FileUploaderMultiple from "./FileUploaderMultiple";
import { AppToast } from "../../../components/AppToast";

const EditTechnologyModal = ({
  isOpen,
  toggle,
  technology,
  onSave,
  loading = false,
}) => {
  const [formData, setFormData] = useState({
    id: "",
    techName: "",
    parentId: 0,
    describe: "",
    iconAddress: "",
  });

  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (technology) {
      setFormData({
        id: technology.id,
        techName: technology.techName || "",
        parentId: technology.parentId ?? 0,
        describe: technology.describe || "",
        iconAddress: technology.iconAddress || "",
      });

      setSelectedImage(null);
    }
  }, [technology]);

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
        iconAddress: formData.iconAddress,
        selectedImage,
      });

      AppToast.success("تکنولوژی با موفقیت ویرایش شد.");

      toggle();
    } catch (error) {
      AppToast.error("ویرایش تکنولوژی با خطا مواجه شد.");
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      toggle={toggle}
      centered
      size="lg"
    >
      <ModalHeader toggle={toggle}>
        ویرایش تکنولوژی
      </ModalHeader>

      <Form onSubmit={handleSubmit}>
        <ModalBody>
          <Row>
            <Col md="12" className="mb-2">
              <Label for="techName">
                نام تکنولوژی
              </Label>

              <Input
                id="techName"
                name="techName"
                value={formData.techName}
                onChange={handleChange}
                placeholder="نام تکنولوژی را وارد کنید"
                required
              />
            </Col>

            <Col md="12" className="mb-2">
              <Label for="describe">
                توضیحات
              </Label>

              <Input
                id="describe"
                name="describe"
                type="textarea"
                rows="1"
                value={formData.describe}
                onChange={handleChange}
                placeholder="توضیحات تکنولوژی را وارد کنید"
              />
            </Col>

            <Col md="12">
              <FileUploaderMultiple
                initialImage={formData.iconAddress}
                onFilesChange={setSelectedImage}
              />
            </Col>
          </Row>
        </ModalBody>

        <ModalFooter className="justify-content-between">
          <Button
            color="primary"
            type="submit"
            disabled={loading}
          >
            {loading ? "در حال ذخیره..." : "ذخیره تغییرات"}
          </Button>

          <Button
            color="secondary"
            outline
            type="button"
            onClick={toggle}
            disabled={loading}
          >
            انصراف
          </Button>
        </ModalFooter>
      </Form>
    </Modal>
  );
};

export default EditTechnologyModal;
