import SelectOptions from "../../select/SelectOptions";
import { Fragment } from "react";

// ** Third Party Components
import { ArrowLeft, ArrowRight } from "react-feather";
import { useForm, Controller } from "react-hook-form";

// ** Reactstrap Imports
import { Label, Row, Col, Button, Form, Input, FormFeedback } from "reactstrap";
import useCreateCourse from "../../../../../core/hooks/course/UseCreateCourseStep1";
import { useDispatch, useSelector } from "react-redux";
import { setCourse } from "../../../../../redux/course-creation/CourseCreationState";
import { useMutation } from "@tanstack/react-query";
import { postTech } from "../../../../../core/Post";

const defaultValues = {
  CourseTypeId: "",
};
const CourseCreationStep4 = ({ stepper }) => {
  const {
    control,
    setError,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues });
  const dispatch = useDispatch();
  const selector = useSelector(setCourse);
  console.log(selector);
  const { data } = useCreateCourse();
  const CourseTech = data?.technologyDtos ?? [];
  const CourseTechList = CourseTech.map((value) => {
    return { value: value.id, label: value.techName };
  });

  const onSubmit = (data) => {
    if (Object.values(data).every((field) => field.length !== 0)) {
      console.log(data.CourseTypeId[0]);
      dispatch(setCourse({ Tech: data.CourseTypeId }));
      stepper.next();
    } else {
      for (const key in data) {
        if (data[key].length === 0) {
          setError(key, {
            type: "manual",
            message: `Please enter a valid ${key} url`,
          });
        }
      }
    }
  };

  const techMutation = () => {
    const { mutate } = useMutation({
      mutationFn: postTech,
    });
  };

  return (
    <Fragment>
      <div className="content-header">
        <h5 className="mb-0">تکنولوژی و دسته بندی</h5>
        <small></small>
      </div>
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Row>
          <Col className="mb-1">
            <Label className="form-label">تکنولوژی دوره</Label>
            <Controller
              id="CourseTypeId"
              name="CourseTypeId"
              control={control}
              render={({ field }) => (
                <SelectOptions
                  id={"CourseTech"}
                  placeHolder={"تکنولوژی دوره را انتخاب کنید"}
                  option={CourseTechList}
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            />
            {errors.google && (
              <FormFeedback>{errors.google.message}</FormFeedback>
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
              size={14}
              className="align-middle ms-sm-25 ms-0"
            ></ArrowRight>
          </Button>
        </div>
      </Form>
    </Fragment>
  );
};

export default CourseCreationStep4;
