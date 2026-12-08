
import { useState } from "react";
import { toast } from "react-toastify";

import {
  Offcanvas,
  OffcanvasHeader,
  OffcanvasBody,
  Form,
  FormGroup,
  Label,
  Input,
  Button,
  Spinner,
} from "reactstrap";

const initialFormData = {
  categoryName: "",
  googleTitle: "",
  googleDescribe: "",
};

const AddNewsCategoryModal = ({
  isOpen,
  toggle,
  onSave,
  loading = false,
}) => {
  const [formData, setFormData] = useState(initialFormData);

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

    try {
      await onSave(formData);

      toast.success("دسته‌بندی اخبار با موفقیت ثبت شد.");

      setFormData(initialFormData);
      toggle();
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "خطا در ثبت دسته‌بندی اخبار."
      );
    }
  };

  const handleClose = () => {
    if (loading) return;

    setFormData(initialFormData);
    toggle();
  };

  return (
    <Offcanvas
      direction="end"
      isOpen={isOpen}
      toggle={handleClose}
    >
      <OffcanvasHeader toggle={handleClose}>
        افزودن دسته‌بندی اخبار
      </OffcanvasHeader>

      <OffcanvasBody>
        <Form onSubmit={handleSubmit}>
          <FormGroup>
            <Label for="categoryName">
              نام دسته‌بندی
            </Label>

            <Input
              id="categoryName"
              name="categoryName"
              value={formData.categoryName}
              onChange={handleChange}
              placeholder="نام دسته‌بندی را وارد کنید"
              required
            />
          </FormGroup>

          <FormGroup>
            <Label for="googleTitle">
              عنوان گوگل
            </Label>

            <Input
              id="googleTitle"
              name="googleTitle"
              value={formData.googleTitle}
              onChange={handleChange}
              placeholder="عنوان مناسب برای گوگل"
            />
          </FormGroup>

          <FormGroup>
            <Label for="googleDescribe">
              توضیحات گوگل
            </Label>

            <Input
              id="googleDescribe"
              name="googleDescribe"
              type="textarea"
              rows="4"
              value={formData.googleDescribe}
              onChange={handleChange}
              placeholder="توضیحات دسته‌بندی"
            />
          </FormGroup>

          <div className="d-flex gap-1 mt-2">
            <Button
              color="primary"
              type="submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Spinner size="sm" />
                  <span className="ms-50">
                    در حال ثبت...
                  </span>
                </>
              ) : (
                "ثبت دسته‌بندی"
              )}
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

export default AddNewsCategoryModal;
