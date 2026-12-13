// ** React Imports
import { Fragment } from "react";

// ** Third Party Components
import { useForm, Controller } from "react-hook-form";
import { ArrowLeft, ArrowRight } from "react-feather";
import FileUploaderMultiple from "../../file-uploader/FileUploaderMultiple";
// ** Reactstrap Imports
import { Label, Row, Col, Button, Form, Input, FormFeedback } from "reactstrap";
import { useDispatch, useSelector } from "react-redux";
import { setCourse } from "../../../../../redux/course-creation/CourseCreationState";

const defaultValues = {
  GoogleTitle: "",
  GoogleSchema: "",
  CoursePrerequisiteId: "",
  Image: "",
};

const CourseCreationStep3 = ({ stepper }) => {
  // ** Hooks
  const {
    control,
    setError,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues });

  const dispatch = useDispatch();
  const selector = useSelector(setCourse);
  console.log(selector);

  const onSubmit = (data) => {
    if (Object.values(data).every((field) => field !== "")) {
      dispatch(
        setCourse({
          GoogleTitle: data.GoogleTitle,
          GoogleSchema: data.GoogleSchema,
          CoursePrerequisiteId: data.CoursePrerequisiteId,
          Image: data.Image,
          TumbImageAddress: data.Image,
          ImageAddress: data.Image,
        }),
      );
      stepper.next();
    } else {
      for (const key in data) {
        if (data[key] === "") {
          setError(key, {
            type: "manual",
            message: `Please enter a valid ${key}`,
          });
        }
      }
    }
  };

  return (
    <Fragment>
      <div className="content-header">
        <h5 className="mb-0">اطلاعات سئو دوره</h5>
        <small>اطلاعات سئو دوره را وارد کنید.</small>
      </div>
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Row>
          <Col md="6" className="mb-1">
            <Label className="form-label" for="address">
              عنوان گوگل دوره
            </Label>
            <Controller
              id="GoogleTitle"
              name="GoogleTitle"
              control={control}
              render={({ field }) => (
                <Input
                  placeholder="عنوان گوگل را وارد کنید"
                  invalid={errors.address && true}
                  {...field}
                />
              )}
            />
            {errors.address && (
              <FormFeedback>{errors.address.message}</FormFeedback>
            )}
          </Col>
          <Col md="6" className="mb-1">
            <Label className="form-label">گوگل اسکیما</Label>
            <Controller
              id="GoogleSchema"
              name="GoogleSchema"
              control={control}
              render={({ field }) => (
                <Input
                  placeholder="گوگل اسکیما را وارد کنید"
                  invalid={errors.landmark && true}
                  {...field}
                />
              )}
            />
            {errors.landmark && (
              <FormFeedback>{errors.landmark.message}</FormFeedback>
            )}
          </Col>
        </Row>
        <Row>
          <Col md="6" className="mb-1">
            <Label className="form-label">پیش نیاز دوره</Label>
            <Controller
              id="CoursePrerequisiteId"
              name="CoursePrerequisiteId"
              control={control}
              render={({ field }) => (
                <Input
                  placeholder="پیش نیاز دوره را وارد کنید"
                  invalid={errors.pincode && true}
                  {...field}
                />
              )}
            />
            {errors.pincode && (
              <FormFeedback>{errors.pincode.message}</FormFeedback>
            )}
          </Col>
        </Row>
        <Col>
          <Controller
            control={control}
            name="Image"
            render={({ field }) => (
              <FileUploaderMultiple onChange={field.onChange} />
            )}
          />
        </Col>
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

export default CourseCreationStep3;
