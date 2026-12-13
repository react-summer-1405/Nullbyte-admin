import { useEffect, useState } from "react";
import {
  Row,
  Col,
  Form,
  FormGroup,
  Label,
  Input,
  Button,
  FormFeedback,
} from "reactstrap";
import Select from "react-select";
import { selectThemeColors } from "@utils";
import { ChevronRight, ChevronLeft } from "react-feather";
import { getNewsCategories } from "../../../../services/newsService";
import { generateGoogleDescribe } from "../../../Form/wizard/steps-with-validation/Ai";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
const BasicInfo = ({ stepper, formData, setFormData }) => {
  const [errors, setErrors] = useState({});
  const [categoryOptions, setCategoryOptions] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(false);
  const [categoryError, setCategoryError] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoadingCategories(true);
        setCategoryError("");

        const response = await getNewsCategories();

        const options = response.data.map((category) => ({
          value: category.id,
          label: category.categoryName,
        }));

        setCategoryOptions(options);
      } catch (error) {
        console.error("خطا در دریافت دسته‌بندی‌ها:", error);
        setCategoryError("دریافت دسته‌بندی‌ها با خطا مواجه شد.");
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (type !== "checkbox" && value.trim()) {
      setErrors((prev) => ({
        ...prev,
        [name]: false,
      }));
    }
  };

  const handleCategoryChange = (selectedOption) => {
    setFormData((prev) => ({
      ...prev,
      category: selectedOption,
    }));

    if (selectedOption) {
      setErrors((prev) => ({
        ...prev,
        category: false,
      }));
    }
  };

  const handleNext = () => {
    const newErrors = {
      title: !formData.title.trim(),
      googleTitle: !formData.googleTitle.trim(),
      googleDescribe: !formData.googleDescribe.trim(),
      keywords: !formData.keywords.trim(),
      miniDescribe: !formData.miniDescribe.trim(),
      category: !formData.category,
    };

    setErrors(newErrors);

    if (!Object.values(newErrors).some(Boolean)) {
      stepper?.next();
    }
  };
  const googleAi = useMutation({
    mutationFn: generateGoogleDescribe,
    onSuccess: (text) => {
      setFormData((prev) => ({ ...prev, googleDescribe: text }));
      setErrors((prev) => ({ ...prev, googleDescribe: false }));
    },
    onError: (error) => {
      console.error(error);
      toast.error("ساخت توضیح گوگل انجام نشد");
    },
  });

  return (
    <Form onSubmit={(e) => e.preventDefault()}>
      <Row>
        <Col md="6">
          <FormGroup>
            <Label for="title">عنوان مقاله</Label>
            <Input
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="عنوان مقاله را وارد کنید"
              invalid={!!errors.title}
            />
            <FormFeedback>عنوان مقاله را وارد کنید</FormFeedback>
          </FormGroup>
        </Col>

        <Col md="6">
          <FormGroup>
            <Label for="googleTitle">عنوان گوگل (SEO)</Label>
            <Input
              id="googleTitle"
              name="googleTitle"
              value={formData.googleTitle}
              onChange={handleChange}
              placeholder="عنوان سئو را وارد کنید"
              invalid={!!errors.googleTitle}
            />
            <FormFeedback>عنوان گوگل را وارد کنید</FormFeedback>
          </FormGroup>
        </Col>

        <Col md="6">
          <FormGroup>
            <Label for="keywords">کلمات کلیدی</Label>
            <Input
              id="keywords"
              name="keywords"
              value={formData.keywords}
              onChange={handleChange}
              placeholder="کلمات کلیدی را وارد کنید"
              invalid={!!errors.keywords}
            />
            <FormFeedback>کلمات کلیدی را وارد کنید</FormFeedback>
          </FormGroup>
        </Col>

        <Col md="6">
          <FormGroup>
            <Label for="category">دسته‌بندی مقاله</Label>
            <Select
              inputId="category"
              isClearable
              isLoading={loadingCategories}
              options={categoryOptions}
              value={formData.category}
              onChange={handleCategoryChange}
              theme={selectThemeColors}
              placeholder={
                loadingCategories
                  ? "در حال دریافت دسته‌بندی‌ها..."
                  : "دسته‌بندی مقاله را انتخاب کنید"
              }
              noOptionsMessage={() => categoryError || "دسته‌بندی‌ای پیدا نشد"}
              className="react-select"
              classNamePrefix="select"
              styles={{
                control: (base) => ({
                  ...base,
                  borderColor: errors.category ? "#ea5455" : base.borderColor,
                  "&:hover": {
                    borderColor: errors.category ? "#ea5455" : base.borderColor,
                  },
                }),
              }}
            />
            {errors.category && (
              <div className="invalid-feedback d-block">
                دسته‌بندی مقاله را انتخاب کنید
              </div>
            )}
            {categoryError && (
              <div className="text-danger mt-50">{categoryError}</div>
            )}
          </FormGroup>
        </Col>

        <Col md="12">
          <FormGroup>
            <div className="d-flex gap-1 align-items-center mb-1">
              <Label for="googleDescribe">توضیح کوتاه</Label>
              <Button
                type="button"
                color="primary"
                size="sm"
                disabled={googleAi.isPending}
                onClick={() => {
                  const title = formData.title.trim();
                  if (!title)
                    return toast.error("اول عنوان مقاله را وارد کنید");
                  googleAi.mutate(title);
                }}
              >
                {googleAi.isPending ? "در حال ساخت..." : "ساخت با Ai"}
              </Button>
            </div>
            <Input
              type="textarea"
              id="googleDescribe"
              name="googleDescribe"
              value={formData.googleDescribe}
              onChange={handleChange}
              placeholder="توضیحات گوگل را وارد کنید"
              rows="3"
              invalid={!!errors.googleDescribe}
            />
            <FormFeedback>توضیح کوتاه را وارد کنید</FormFeedback>
          </FormGroup>
        </Col>

        <Col md="12">
          <FormGroup>
            <Label for="miniDescribe">توضیح کوتاه در کارت</Label>
            <Input
              type="textarea"
              id="miniDescribe"
              name="miniDescribe"
              value={formData.miniDescribe}
              onChange={handleChange}
              placeholder="توضیح کوتاه نمایش داده شده در کارت مقاله را وارد کنید"
              rows="3"
              invalid={!!errors.miniDescribe}
            />
            <FormFeedback>توضیح کوتاه در کارت را وارد کنید</FormFeedback>
          </FormGroup>
        </Col>

        <Col md="12">
          <FormGroup>
            <div className="form-check form-switch">
              <Input
                type="switch"
                id="isShow"
                name="isShow"
                checked={formData.isShow}
                onChange={handleChange}
              />
              <Label for="isShow" className="form-check-label">
                نمایش در اسلایدر اصلی
              </Label>
            </div>
          </FormGroup>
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
    </Form>
  );
};

export default BasicInfo;
