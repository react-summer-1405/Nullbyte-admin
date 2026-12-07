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

import FileUploaderMultiple from "../courseTechnology/FileUploaderMultiple";
import { AppToast } from "../../../components/AppToast";

const EditStatusModal = ({
  isOpen,
  toggle,
  status,
  onSave,
  loading = false,
}) => {
  const [statusName, setStatusName] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (status) {
      setStatusName(status.statusName || "");
      setSelectedImage(null);
    }
  }, [status]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await onSave({
        id: status.id,
        statusName: statusName.trim(),
        selectedImage,
        iconAddress: status.iconAddress || "",
      });

      AppToast.success("وضعیت با موفقیت ویرایش شد.");

      setStatusName("");
      setSelectedImage(null);
      toggle();
    } catch (error) {
      AppToast.error("ویرایش وضعیت با خطا مواجه شد.");
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      toggle={toggle}
      centered
      size="lg"
      dir="rtl"
    >
      <ModalHeader toggle={toggle}>
        ویرایش وضعیت دوره
      </ModalHeader>

      <Form onSubmit={handleSubmit}>
        <ModalBody className="text-end">
          <Row>
            <Col xs="12" className="mb-2">
              <Label for="edit-status-name">
                نام وضعیت
              </Label>

              <Input
                id="edit-status-name"
                type="text"
                value={statusName}
                onChange={(e) => setStatusName(e.target.value)}
                placeholder="نام وضعیت را وارد کنید"
                required
              />
            </Col>

            <Col xs="12">
              <FileUploaderMultiple
                initialImage={status?.iconAddress}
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

export default EditStatusModal;
