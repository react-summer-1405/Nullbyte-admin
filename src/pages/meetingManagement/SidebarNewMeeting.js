
import { useState } from "react";
import { useForm, Controller } from "react-hook-form";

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

import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";

import toast from "react-hot-toast";
import { createMeeting } from "@src/services/meetingService";

const defaultValues = {
  title: "",
  courseId: "",
  startDate: null,
  startTime: "09:00",
  endDate: null,
  endTime: "10:00",
  createdBy: "admin",
};

const datePickerStyle = {
  width: "100%",
  height: "42px",
  padding: "8px 12px",
  borderRadius: "5px",
  fontSize: "14px",
  cursor: "pointer",
};

const combineDateAndTime = (dateObject, time) => {
  const date = dateObject.toDate();
  const [hours, minutes] = time.split(":").map(Number);

  date.setHours(hours, minutes, 0, 0);

  return date;
};

const SidebarNewMeeting = ({ open, toggleSidebar, onSuccess }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    control,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues,
  });

  const handleClose = () => {
    if (isSubmitting) return;
    toggleSidebar();
  };

  const onSubmit = async (data) => {
    if (!data.startDate || !data.endDate) {
      toast.error("تاریخ شروع و پایان را انتخاب کنید");
      return;
    }

    if (!data.startTime || !data.endTime) {
      toast.error("ساعت شروع و پایان را انتخاب کنید");
      return;
    }

    const startDate = combineDateAndTime(
      data.startDate,
      data.startTime
    );

    const endDate = combineDateAndTime(
      data.endDate,
      data.endTime
    );

    if (endDate <= startDate) {
      toast.error("زمان پایان باید بعد از زمان آغاز باشد");
      return;
    }

    setIsSubmitting(true);

    try {
      const meeting = await createMeeting({
        title: data.title.trim(),
        courseId: data.courseId.trim(),
        startAt: startDate.toISOString(),
        endAt: endDate.toISOString(),
        createdBy: data.createdBy,
      });

      console.log("CREATED MEETING:", meeting);

      toast.success("جلسه با موفقیت ایجاد شد!");

      reset(defaultValues);
      toggleSidebar();

      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error("Create meeting failed:", error);
      toast.error("خطا در ایجاد جلسه");
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderDatePicker = (field, placeholder) => (
    <DatePicker
      value={field.value}
      onChange={field.onChange}
      calendar={persian}
      locale={persian_fa}
      calendarPosition="bottom-right"
      format="YYYY/MM/DD"
      placeholder={placeholder}
      editable={false}
      zIndex={2000}
      portal
      style={datePickerStyle}
      containerStyle={{ width: "100%" }}
      inputClass="form-control"
    />
  );

  return (
    <Modal
      isOpen={open}
      toggle={handleClose}
      centered
      size="lg"
      scrollable
      onClosed={() => reset(defaultValues)}
      backdrop={isSubmitting ? "static" : true}
      keyboard={!isSubmitting}
    >
      <ModalHeader toggle={isSubmitting ? undefined : handleClose}>
        افزودن جلسه آنلاین جدید
      </ModalHeader>

      <Form onSubmit={handleSubmit(onSubmit)} dir="rtl">
        <ModalBody className="px-2 py-3">
          <Row>

            <Col md="6">
              <div className="mb-3">
                <Label for="title">عنوان جلسه</Label>

                <Controller
                  name="title"
                  control={control}
                  rules={{
                    required: "عنوان جلسه الزامی است",
                  }}
                  render={({ field }) => (
                    <Input
                      id="title"
                      placeholder="عنوان جلسه را وارد کنید"
                      invalid={!!errors.title}
                      {...field}
                    />
                  )}
                />

                {errors.title && (
                  <FormFeedback className="d-block">
                    {errors.title.message}
                  </FormFeedback>
                )}
              </div>
            </Col>


            <Col md="6">
              <div className="mb-3">
                <Label for="courseId">شناسه دوره</Label>

                <Controller
                  name="courseId"
                  control={control}
                  rules={{
                    required: "شناسه دوره الزامی است",
                  }}
                  render={({ field }) => (
                    <Input
                      id="courseId"
                      placeholder="شناسه دوره را وارد کنید"
                      invalid={!!errors.courseId}
                      {...field}
                    />
                  )}
                />

                {errors.courseId && (
                  <FormFeedback className="d-block">
                    {errors.courseId.message}
                  </FormFeedback>
                )}
              </div>
            </Col>


            <Col md="6">
              <div className="mb-2">
                <Label>تاریخ شروع جلسه</Label>

                <Controller
                  name="startDate"
                  control={control}
                  rules={{
                    required: "تاریخ شروع الزامی است",
                  }}
                  render={({ field }) =>
                    renderDatePicker(
                      field,
                      "انتخاب تاریخ شروع"
                    )
                  }
                />

                {errors.startDate && (
                  <small className="text-danger">
                    {errors.startDate.message}
                  </small>
                )}
              </div>
            </Col>


            <Col md="6">
              <div className="mb-2">
                <Label for="startTime">ساعت شروع جلسه</Label>

                <Controller
                  name="startTime"
                  control={control}
                  rules={{
                    required: "ساعت شروع الزامی است",
                  }}
                  render={({ field }) => (
                    <Input
                      id="startTime"
                      type="time"
                      dir="ltr"
                      invalid={!!errors.startTime}
                      {...field}
                    />
                  )}
                />

                {errors.startTime && (
                  <FormFeedback>
                    {errors.startTime.message}
                  </FormFeedback>
                )}
              </div>
            </Col>


            <Col md="6">
              <div className="mb-2">
                <Label>تاریخ پایان جلسه</Label>

                <Controller
                  name="endDate"
                  control={control}
                  rules={{
                    required: "تاریخ پایان الزامی است",
                  }}
                  render={({ field }) =>
                    renderDatePicker(
                      field,
                      "انتخاب تاریخ پایان"
                    )
                  }
                />

                {errors.endDate && (
                  <small className="text-danger">
                    {errors.endDate.message}
                  </small>
                )}
              </div>
            </Col>


            <Col md="6">
              <div className="mb-2">
                <Label for="endTime">ساعت پایان جلسه</Label>

                <Controller
                  name="endTime"
                  control={control}
                  rules={{
                    required: "ساعت پایان الزامی است",
                  }}
                  render={({ field }) => (
                    <Input
                      id="endTime"
                      type="time"
                      dir="ltr"
                      invalid={!!errors.endTime}
                      {...field}
                    />
                  )}
                />

                {errors.endTime && (
                  <FormFeedback>
                    {errors.endTime.message}
                  </FormFeedback>
                )}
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
            {isSubmitting ? "در حال ثبت..." : "ثبت جلسه"}
          </Button>
        </ModalFooter>
      </Form>
    </Modal>
  );
};

export default SidebarNewMeeting;
