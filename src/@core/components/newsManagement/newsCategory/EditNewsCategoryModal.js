
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Form,
  FormGroup,
  Label,
  Input,
  Button,
  Spinner,
} from "reactstrap";

const initialFormData = {
  id: "",
  categoryName: "",
  googleTitle: "",
  googleDescribe: "",
};

const EditNewsCategoryModal = ({
  isOpen,
  toggle,
  category,
  onSave,
  loading = false,
}) => {
  const [formData, setFormData] = useState(initialFormData);

  useEffect(() => {
    if (category) {
      setFormData({
        id: category.id || "",
        categoryName: category.categoryName || "",
        googleTitle: category.googleTitle || "",
        googleDescribe: category.GoogleDescribe || "",
      });
    } else {
      setFormData(initialFormData);
    }
  }, [category]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.categoryName.trim()) {
      toast.error("لطفاً نام دسته‌بندی را وارد کنید.");
      return;
    }

    const dataToSend = new FormData();

    dataToSend.append("Id", formData.id);
    dataToSend.append("CategoryName", formData.categoryName);
    dataToSend.append("GoogleTitle", formData.googleTitle || "");
    dataToSend.append("GoogleDescribe", formData.googleDescribe || "");

    try {
      await onSave(dataToSend);

      toast.success("دسته‌بندی اخبار با موفقیت ویرایش شد.");
      toggle();
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "خطا در ویرایش دسته‌بندی اخبار."
      );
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
        ویرایش دسته‌بندی اخبار
      </ModalHeader>

      <Form onSubmit={handleSubmit}>
        <ModalBody>
          <FormGroup>
            <Label for="edit-categoryName">
              نام دسته‌بندی
            </Label>

            <Input
              id="edit-categoryName"
              name="categoryName"
              value={formData.categoryName}
              onChange={handleChange}
              placeholder="نام دسته‌بندی"
              required
            />
          </FormGroup>

          <FormGroup>
            <Label for="edit-googleTitle">
              عنوان گوگل
            </Label>

            <Input
              id="edit-googleTitle"
              name="googleTitle"
              value={formData.googleTitle}
              onChange={handleChange}
              placeholder="عنوان گوگل"
            />
          </FormGroup>

          <FormGroup>
            <Label for="edit-googleDescribe">
              توضیحات گوگل
            </Label>

            <Input
              id="edit-googleDescribe"
              name="googleDescribe"
              type="textarea"
              rows="4"
              value={formData.googleDescribe}
              onChange={handleChange}
              placeholder="توضیحات گوگل"
            />
          </FormGroup>
        </ModalBody>

        <ModalFooter>
          <Button
            color="primary"
            type="submit"
            disabled={loading}
          >
            {loading ? (
              <>
                <Spinner size="sm" />
                <span className="ms-50">
                  در حال ذخیره...
                </span>
              </>
            ) : (
              "ذخیره تغییرات"
            )}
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

export default EditNewsCategoryModal;
