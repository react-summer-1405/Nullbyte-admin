// ** React Imports
import { Fragment, useState } from "react";

// ** Utils
import { isObjEmpty } from "@utils";

// ** Third Party Components
import * as yup from "yup";
import { useForm, Controller } from "react-hook-form";
import { ArrowLeft, ArrowRight, Bold } from "react-feather";
import { yupResolver } from "@hookform/resolvers/yup";
import TextareaDefault from "../../textarea/TextareaDefault";

// ** Reactstrap Imports
import { Form, Label, Input, Row, Col, Button, FormFeedback } from "reactstrap";
import { useDispatch, useSelector } from "react-redux";
import { setCourse } from "../../../../../redux/course-creation/CourseCreationState";
import PickerDefault from "../../datepicker/PickerDefault";
import useCreateCourse from "../../../../../core/hooks/course/UseCreateCourseStep1";
import DateObject from "react-date-object";
import gregorian from "react-date-object/calendars/gregorian";
import gregorian_en from "react-date-object/locales/gregorian_en";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import EditorJs from "../../../editorJs/Editor";
import CreateDescribeAi from "./CreateDescribeAi";
const defaultValues = {
  MiniDescribe: "",
  Title: "",
  Capacity: "",
  Cost: "",
  CurrentCoursePaymentNumber: "",
  Describe: "",
  CourseCount: "",
  StartTime: "",
  EndTime: "",
  SessionNumber: "",
};

const changeDate = (date) => {
  const newDate = new DateObject({
    date: date,
    format: "YYYY/MM/DD  HH:mm",
    calendar: persian,
    locale: persian_fa,
  });
  return newDate
    .convert(gregorian, gregorian_en)
    .format("YYYY-MM-DDTHH:mm:ssZ");
};

const CourseCreationStep1 = ({ stepper, courseId }) => {
  const dispatch = useDispatch();
  if (courseId) {
  }

  const SignupSchema = yup.object().shape({
    Title: yup.string().required("فیلد مورد نظر را تکمیل کنید"),
    MiniDescribe: yup.string().required("فیلد مورد نظر را تکمیل کنید"),
    Cost: yup.string().required("فیلد مورد نظر را تکمیل کنید"),
    Capacity: yup
      .string("معتبر نمی باشد")
      .required("فیلد مورد نظر را تکمیل کنید"),
    SessionNumber: yup
      .string("معتبر نمی باشد")
      .required("فیلد مورد نظر را تکمیل کنید"),
    CurrentCoursePaymentNumber: yup
      .string("معتبر نمی باشد")
      .required("فیلد مورد نظر را تکمیل کنید"),
  });

  const { data } = useCreateCourse();

  // ** Hooks

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues,
    resolver: yupResolver(SignupSchema),
  });
  const [editorKey, setEditorKey] = useState(0);
  const handleAiResult = (content) => {
    setValue("Describe", content);
    setEditorKey((k) => k + 1);
  };
  const onSubmit = (values) => {
    if (isObjEmpty(errors)) {
      console.log(values.StartTime);
      console.log(changeDate(values.StartTime));
      dispatch(
        setCourse({
          Title: values.Title,
          MiniDescribe: values.MiniDescribe,
          Cost: values.Cost,
          Capacity: values.Capacity,
          CurrentCoursePaymentNumber: values.CurrentCoursePaymentNumber,
          StartTime: changeDate(values.StartTime),
          EndTime: changeDate(values.EndTime),
          Describe: JSON.stringify(values.Describe),
          SessionNumber: values.SessionNumber,
        }),
      );

      stepper.next();
    }
  };

  return (
    <Fragment>
      <div className="content-header font-bold text-3xl">
        <h5 className=" font-bold  ">اضافه کردن اطلاعات دوره</h5>
      </div>
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Row>
          <Col md="6" className="mb-1">
            <Label className="form-label font-bold" for="username">
              عنوان دوره
            </Label>
            <Controller
              id="Title"
              name="Title"
              control={control}
              render={({ field }) => (
                <Input
                  placeholder="عنوان دوره را واردکنید"
                  invalid={errors.Title && true}
                  {...field}
                />
              )}
            />
            {errors.Title && (
              <FormFeedback>{errors.Title.message}</FormFeedback>
            )}
          </Col>
          <Col md="6" className="mb-1">
            <Label className="form-label font-bold" for={`email`}>
              توضیحات کوتاه دوره
            </Label>

            <Controller
              control={control}
              id="MiniDescribe"
              name="MiniDescribe"
              render={({ field }) => (
                <Input
                  id="MiniDescribe"
                  name="MiniDescribe"
                  type="text"
                  placeholder="توضیحات کوتاه درباره دوره را وارد کنید"
                  invalid={errors.MiniDescribe && true}
                  {...field}
                />
              )}
            />
            {errors.MiniDescribe && (
              <FormFeedback>{errors.MiniDescribe.message}</FormFeedback>
            )}
          </Col>
        </Row>
        <Row>
          <div className="form-password-toggle col-md-6 mb-1">
            <Label className="form-label font-bold" for="password">
              هزینه دوره
            </Label>
            <Controller
              id="Cost"
              name="Cost"
              control={control}
              render={({ field }) => (
                <Input
                  id="Cost"
                  name="Cost"
                  placeholder="هزینه دوره را وارد کنید"
                  type="text"
                  invalid={errors.Cost && true}
                  {...field}
                />
              )}
            />
            {errors.Cost && <FormFeedback>{errors.Cost.message}</FormFeedback>}
          </div>
          <div className="form-password-toggle col-md-6 mb-1">
            <Label className="form-label font-bold" for="confirmPassword">
              شماره پرداخت فعلی دوره
            </Label>
            <Controller
              control={control}
              id="CurrentCoursePaymentNumber"
              name="CurrentCoursePaymentNumber"
              render={({ field }) => (
                <Input
                  placeholder="شماره پرداخت فعلی دوره را وارد کنید"
                  type="number"
                  id="CurrentCoursePaymentNumber"
                  name="CurrentCoursePaymentNumber"
                  invalid={errors.CurrentCoursePaymentNumber && true}
                  {...field}
                />
              )}
            />
            {errors.CurrentCoursePaymentNumber && (
              <FormFeedback>
                {errors.CurrentCoursePaymentNumber.message}
              </FormFeedback>
            )}
          </div>
          <div className="form-password-toggle col-md-6 mb-1">
            <Label className="form-label font-bold" for="confirmPassword">
              ظرفیت دوره
            </Label>
            <Controller
              control={control}
              id="Capacity"
              name="Capacity"
              render={({ field }) => (
                <Input
                  id="Capacity"
                  name="Capacity"
                  placeholder="ظرفیت دوره را وارد کنید"
                  type="number"
                  invalid={errors.Capacity && true}
                  {...field}
                />
              )}
            />
            {errors.Capacity && (
              <FormFeedback>{errors.Capacity.message}</FormFeedback>
            )}
          </div>
          <div className="form-password-toggle col-md-6 mb-1">
            <Label className="form-label font-bold" for="confirmPassword">
              تعداد جلسات
            </Label>
            <Controller
              control={control}
              name="SessionNumber"
              render={({ field }) => (
                <Input
                  placeholder="تعداد جلسات دوره را وارد کنید"
                  type="number"
                  id="SessionNumber"
                  invalid={errors.SessionNumber && true}
                  {...field}
                />
              )}
            />
            {errors.SessionNumber && (
              <FormFeedback>{errors.SessionNumber.message}</FormFeedback>
            )}
          </div>
          <div className=" mb-2">
            <div className=" d-flex gap-1 align-items-center mb-1 ">
              <Label className="form-label font-bold">توضیحات دوره</Label>
              <CreateDescribeAi onResult={handleAiResult} />
            </div>

            <Controller
              control={control}
              name="Describe"
              render={({ field }) => (
                <EditorJs
                  key={editorKey}
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            />
          </div>

          <div className="form-password-toggle col-md-6 ">
            <Label className="form-label mb-1 font-bold" for="confirmPassword">
              تاریخ شروع دوره
            </Label>

            <Controller
              name="StartTime"
              control={control}
              render={({ field }) => (
                <PickerDefault
                  name={"StartTime"}
                  id={"StartTime"}
                  placeholder={"تاریخ شروع دوره را وارد کنید"}
                  onDateChange={field.onChange}
                />
              )}
            />
          </div>

          <div className="form-password-toggle col-md-6 mb-1 ">
            <Label className="form-label font-bold mb-1" for="confirmPassword">
              تاریخ پایان دوره
            </Label>

            <Controller
              name="EndTime"
              control={control}
              render={({ field }) => (
                <PickerDefault
                  name={"EndTime"}
                  id={"EndTime"}
                  placeholder={"تاریخ پایان دوره را وارد کنید"}
                  onDateChange={field.onChange}
                />
              )}
            />
          </div>
        </Row>
        <div className="d-flex justify-content-between">
          <Button
            color="secondary"
            className="btn-prev d-flex"
            outline
            disabled
          >
            <ArrowLeft
              size={14}
              className="align-middle me-sm-25 me-0"
            ></ArrowLeft>
            <span className="align-middle d-sm-inline-block d-none">قبلی</span>
          </Button>
          <Button
            type="submit"
            color="primary"
            className="btn-next d-flex align-middle  "
          >
            <span className="align-middle   ">بعدی</span>
            <ArrowRight
              size={16}
              className="align-middle ms-sm-25 ms-0"
            ></ArrowRight>
          </Button>
        </div>
      </Form>
    </Fragment>
  );
};

export default CourseCreationStep1;
