// ** React Imports
import { Fragment } from "react";

// ** Third Party Components
import Select from "react-select";
import { useForm, Controller } from "react-hook-form";
import { ArrowLeft, ArrowRight } from "react-feather";

// ** Utils
import { selectThemeColors } from "@utils";

// ** Reactstrap Imports
import { Label, Row, Col, Button, Form, Input, FormFeedback } from "reactstrap";

// ** Styles
import "@styles/react/libs/react-select/_react-select.scss";
import useCourseLvl from "../../../../../core/hooks/course/UseCourseLvl";
import useCourseType from "../../../../../core/hooks/course/UseCourseType";
import useCourseStatus from "../../../../../core/hooks/course/UseCourseStatus";
import useCreateCourse from "../../../../../core/hooks/course/UseCreateCourseStep1";
import { useDispatch, useSelector } from "react-redux";
import { setCourse } from "../../../../../redux/course-creation/CourseCreationState";

const defaultValues = {
  courseAddress: "",
  courseLink: "",
  CourseTypeId: "",
  TremId: "",
  CourseStatusId: "",
  CourseLvlId: "",
  courseClassRoom: "",
  teachers: "",
};

const CourseCreationStep2 = ({ stepper }) => {
  // ** Hooks
  const {
    control,
    setError,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues });

  const dispatch = useDispatch();

  const { data } = useCreateCourse();

  const courseLvl = data?.courseLevelDtos ?? [];
  const courseType = data?.courseTypeDtos ?? [];
  const courseStatus = data?.statusDtos ?? [];
  const courseClassRoom = data?.classRoomDtos ?? [];
  const teachers = data?.teachers ?? [];
  const terms = data?.termDtos ?? [];
  const onSubmit = (data) => {
    if (Object.values(data).every((field) => field !== "")) {
      dispatch(
        setCourse({
          CourseTypeId: data.CourseTypeId,
          CourseStatusId: data.CourseStatusId,
          CourseLvlId: data.CourseLvlId,
          ClassId: data.courseClassRoom,
          TeacherId: data.teachers,
          TremId: data.TremId,
          ShortLink: data.courseLink,
          UniqeUrlString: data.courseAddress,
        }),
      );

      stepper.next();
    } else {
      for (const key in data) {
        if (data[key] === "") {
          setError(key, {
            type: "manual",
            message: `بخش مورد نظر نمی تواند خالی باشد ${key}`,
          });
        }
      }
    }
  };

  const courseStatusList = courseStatus.map((value) => {
    return { value: value.id, label: value.statusName };
  });
  const courseTypeList = courseType.map((value) => {
    return { value: value.id, label: value.typeName };
  });
  const countryOptions = courseLvl.map((value) => {
    return { value: value.id, label: value.levelName };
  });
  const courseClassroomList = courseClassRoom.map((value) => {
    return { value: value.id, label: value.classRoomName };
  });
  const teachersList = teachers.map((value) => {
    return { value: value.teacherId, label: value.fullName };
  });
  const termsList = terms.map((value) => {
    return { value: value.id, label: value.termName };
  });

  return (
    <Fragment>
      <div className="content-header">
        <h5 className="mb-0">اضافه کردن جزئیات دوره</h5>
        <small></small>
      </div>
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Row>
          <Col md="6" className="mb-1">
            <Label className="form-label" for="country">
              نوع دوره
            </Label>
            <Controller
              name="CourseTypeId"
              control={control}
              render={({ field }) => (
                <Select
                  name="CourseTypeId"
                  theme={selectThemeColors}
                  isClearable={false}
                  id={`CourseTypeId`}
                  className="react-select"
                  classNamePrefix="select"
                  options={courseTypeList}
                  placeholder={"نوع دوره را انتخاب کنید"}
                  onChange={(value) => field.onChange(value.value)}
                />
              )}
            />
          </Col>
          <Col md="6" className="mb-1">
            <Label className="form-label" for="country">
              وضعیت دوره
            </Label>
            <Controller
              control={control}
              name="CourseStatusId"
              render={({ field }) => (
                <Select
                  theme={selectThemeColors}
                  isClearable={false}
                  name={`CourseStatusId`}
                  className="react-select"
                  classNamePrefix="select"
                  options={courseStatusList}
                  placeholder={"وضعیت دوره را انتخاب کنید"}
                  onChange={(value) => field.onChange(value.value)}
                />
              )}
            />
          </Col>
          <Col md="6" className="mb-1">
            <Label className="form-label" for="country">
              سطح دوره
            </Label>
            <Controller
              control={control}
              name={`CourseLvlId`}
              render={({ field }) => (
                <Select
                  theme={selectThemeColors}
                  isClearable={false}
                  name={`CourseLvlId`}
                  className="react-select"
                  classNamePrefix="select"
                  options={countryOptions}
                  placeholder={"سطح دوره را انتخاب کنید"}
                  onChange={(value) => field.onChange(value.value)}
                />
              )}
            />
          </Col>
          <Col md="6" className="mb-1">
            <Label className="form-label" for="language">
              شناسه کلاس
            </Label>
            <Controller
              control={control}
              name={`courseClassRoom`}
              render={({ field }) => (
                <Select
                  isClearable={false}
                  theme={selectThemeColors}
                  name={`courseClassRoom`}
                  options={courseClassroomList}
                  className="react-select"
                  classNamePrefix="select"
                  placeholder={"شناسه کلاس را انتخاب کنید"}
                  onChange={(value) => field.onChange(value.value)}
                />
              )}
            />
          </Col>
          <Col md="6" className="mb-1">
            <Label className="form-label" for="language">
              شناسه استاد
            </Label>
            <Controller
              control={control}
              name={`teachers`}
              render={({ field }) => (
                <Select
                  isClearable={false}
                  theme={selectThemeColors}
                  name={`teachers`}
                  options={teachersList}
                  className="react-select"
                  classNamePrefix="select"
                  placeholder={"استاد دوره را انتخاب کنید"}
                  onChange={(value) => field.onChange(value.value)}
                />
              )}
            />
          </Col>
          <Col md="6" className="mb-1">
            <Label className="form-label" for="language">
              شناسه ترم
            </Label>
            <Controller
              control={control}
              name={`TremId`}
              render={({ field }) => (
                <Select
                  isClearable={false}
                  theme={selectThemeColors}
                  name={`TremId`}
                  options={termsList}
                  className="react-select"
                  classNamePrefix="select"
                  placeholder={"نوع ترم را انتخاب کنید"}
                  onChange={(value) => field.onChange(value.value)}
                />
              )}
            />
          </Col>
        </Row>
        <Row>
          <Col md="6" className="mb-1">
            <Label className="form-label" for="firstName">
              لینک کوتاه دوره
            </Label>
            <Controller
              id="courseLink"
              name="courseLink"
              control={control}
              render={({ field }) => (
                <Input
                  placeholder="لینک کوتاه دوره را وارد کنید"
                  invalid={errors.firstName && true}
                  {...field}
                />
              )}
            />
            {errors.firstName && (
              <FormFeedback>{errors.firstName.message}</FormFeedback>
            )}
          </Col>
          <Col md="6" className="mb-1">
            <Label className="form-label" for="lastName">
              آدرس یکتای دوره{" "}
            </Label>
            <Controller
              id="courseAddress"
              name="courseAddress"
              control={control}
              render={({ field }) => (
                <Input
                  placeholder="رشته منحصر به فرد وارد کنید"
                  invalid={errors.lastName && true}
                  {...field}
                />
              )}
            />
            {errors.lastName && (
              <FormFeedback>{errors.lastName.message}</FormFeedback>
            )}
          </Col>
        </Row>
        <div className="d-flex justify-content-between">
          <Button color="primary" className="btn-prev d-flex" type="submit">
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

export default CourseCreationStep2;
