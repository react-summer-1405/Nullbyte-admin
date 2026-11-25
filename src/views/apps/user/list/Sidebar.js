
import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { useDispatch } from "react-redux";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Label,
  Form,
  Input,
  FormFeedback,
  Row,
  Col,
} from "reactstrap";
import { addUser } from "../store";
import toast from "react-hot-toast";

const defaultValues = {
  firstName: "",
  lastName: "",
  gmail: "",
  password: "",
  phoneNumber: "",
  isStudent: false,
  isTeacher: false,
};

const SidebarNewUsers = ({ open, toggleSidebar }) => {
  const dispatch = useDispatch();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    control,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues });

  const handleClose = () => {
    if (isSubmitting) return;
    toggleSidebar();
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);

    try {
      await dispatch(addUser(data)).unwrap();

      toast.success("کاربر با موفقیت ایجاد شد!");
      toggleSidebar();
    } catch (error) {
      console.error("Create user failed:", error);

      toast.error(
        typeof error === "string"
          ? error
          : "خطا در ایجاد کاربر"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={open}
      toggle={handleClose}
      centered
      size="lg"
      scrollable
      onClosed={() => reset()}
      backdrop={isSubmitting ? "static" : true}
      keyboard={!isSubmitting}
    >
      <ModalHeader toggle={isSubmitting ? undefined : handleClose}>
        افزودن کاربر جدید
      </ModalHeader>

      <Form onSubmit={handleSubmit(onSubmit)} dir="rtl">
        <ModalBody className="px-2 py-2">
          <Row>
            {/* نام */}
            <Col md="6">
              <div className="mb-1">
                <Label className="form-label" for="firstName">
                  نام <span className="text-danger">*</span>
                </Label>

                <Controller
                  name="firstName"
                  control={control}
                  rules={{
                    required: "وارد کردن نام الزامی است",
                  }}
                  render={({ field }) => (
                    <Input
                      id="firstName"
                      placeholder="نام خود را وارد کنید"
                      invalid={!!errors.firstName}
                      {...field}
                    />
                  )}
                />

                {errors.firstName && (
                  <FormFeedback className="d-block">
                    {errors.firstName.message}
                  </FormFeedback>
                )}
              </div>
            </Col>

            {/* نام خانوادگی */}
            <Col md="6">
              <div className="mb-1">
                <Label className="form-label" for="lastName">
                  نام خانوادگی{" "}
                  <span className="text-danger">*</span>
                </Label>

                <Controller
                  name="lastName"
                  control={control}
                  rules={{
                    required: "وارد کردن نام خانوادگی الزامی است",
                  }}
                  render={({ field }) => (
                    <Input
                      id="lastName"
                      placeholder="نام خانوادگی خود را وارد کنید"
                      invalid={!!errors.lastName}
                      {...field}
                    />
                  )}
                />

                {errors.lastName && (
                  <FormFeedback className="d-block">
                    {errors.lastName.message}
                  </FormFeedback>
                )}
              </div>
            </Col>

            {/* ایمیل */}
            <Col md="6">
              <div className="mb-1">
                <Label className="form-label" for="gmail">
                  ایمیل <span className="text-danger">*</span>
                </Label>

                <Controller
                  name="gmail"
                  control={control}
                  rules={{
                    required: "وارد کردن ایمیل الزامی است",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "آدرس ایمیل معتبر نیست",
                    },
                  }}
                  render={({ field }) => (
                    <Input
                      type="email"
                      id="gmail"
                      placeholder="john.doe@example.com"
                      invalid={!!errors.gmail}
                      {...field}
                    />
                  )}
                />

                {errors.gmail && (
                  <FormFeedback className="d-block">
                    {errors.gmail.message}
                  </FormFeedback>
                )}
              </div>
            </Col>

            {/* شماره تلفن */}
            <Col md="6">
              <div className="mb-1">
                <Label className="form-label" for="phoneNumber">
                  شماره تلفن{" "}
                  <span className="text-danger">*</span>
                </Label>

                <Controller
                  name="phoneNumber"
                  control={control}
                  rules={{
                    required: "وارد کردن شماره تلفن الزامی است",
                  }}
                  render={({ field }) => (
                    <Input
                      type="tel"
                      id="phoneNumber"
                      placeholder="09123456789"
                      invalid={!!errors.phoneNumber}
                      {...field}
                    />
                  )}
                />

                {errors.phoneNumber && (
                  <FormFeedback className="d-block">
                    {errors.phoneNumber.message}
                  </FormFeedback>
                )}
              </div>
            </Col>

            {/* رمز عبور */}
            <Col md="12">
              <div className="mb-1">
                <Label className="form-label" for="password">
                  رمز عبور{" "}
                  <span className="text-danger">*</span>
                </Label>

                <Controller
                  name="password"
                  control={control}
                  rules={{
                    required: "وارد کردن رمز عبور الزامی است",
                    minLength: {
                      value: 8,
                      message:
                        "رمز عبور باید حداقل ۸ کاراکتر باشد",
                    },
                  }}
                  render={({ field }) => (
                    <Input
                      type="password"
                      id="password"
                      placeholder="رمز عبور خود را وارد کنید"
                      invalid={!!errors.password}
                      autoComplete="new-password"
                      {...field}
                    />
                  )}
                />

                {errors.password && (
                  <FormFeedback className="d-block">
                    {errors.password.message}
                  </FormFeedback>
                )}
              </div>
            </Col>

            {/* نقش‌ها */}
            <Col md="12">
              <Label className="form-label mb-1">
                نقش کاربر
              </Label>

              <div className="d-flex gap-3 mb-1">
                <Controller
                  name="isStudent"
                  control={control}
                  render={({ field }) => (
                    <div className="form-check">
                      <Input
                        type="checkbox"
                        id="isStudent"
                        checked={field.value}
                        onChange={(e) =>
                          field.onChange(e.target.checked)
                        }
                      />
                      <Label
                        className="form-check-label"
                        for="isStudent"
                      >
                        دانشجو
                      </Label>
                    </div>
                  )}
                />

                <Controller
                  name="isTeacher"
                  control={control}
                  render={({ field }) => (
                    <div className="form-check">
                      <Input
                        type="checkbox"
                        id="isTeacher"
                        checked={field.value}
                        onChange={(e) =>
                          field.onChange(e.target.checked)
                        }
                      />
                      <Label
                        className="form-check-label"
                        for="isTeacher"
                      >
                        مدرس
                      </Label>
                    </div>
                  )}
                />
              </div>
            </Col>
          </Row>
        </ModalBody>

        <ModalFooter className="justify-content-between">
          <Button
            type="button"
            color="secondary"
            outline
            disabled={isSubmitting}
            onClick={handleClose}
          >
            انصراف
          </Button>

          <Button
            type="submit"
            color="primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? "در حال ثبت..." : "ثبت کاربر"}
          </Button>
        </ModalFooter>
      </Form>
    </Modal>
  );
};

export default SidebarNewUsers;
