// ** React Imports
import { Fragment } from "react";

// ** Third Party Components
import { ArrowLeft } from "react-feather";
import { useForm, Controller } from "react-hook-form";
import { ListGroup, ListGroupItem } from "reactstrap";

// ** Reactstrap Imports
import { Label, Row, Col, Button, Form, Input, FormFeedback } from "reactstrap";
import SelectOptions from "../../select/SelectOptions";
import PreviewCard from "../../../../../pages/view/preview/PreviewCard";
const defaultValues = {
  google: "",
};

const CourseCreationStep5 = ({ stepper }) => {
  // ** Hooks
  const {
    control,
    setError,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues });

  const onSubmit = (data) => {
    if (Object.values(data).every((field) => field.length > 0)) {
      alert("submitted");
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

  return (
    <Fragment>
      <div className="content-header">
        <p className="m-0 font-bold">بررسی و ثبت دوره</p>
        <small className="">
          اطلاعات وارد شده را بررسی کنید و در صورت تائید دوره را ثبت کنید
        </small>
      </div>
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Row>
          <PreviewCard />
        </Row>
        <div className="d-flex justify-content-between">
          <Button
            color="primary"
            className="btn-prev"
            onClick={() => stepper.previous()}
          >
            <ArrowLeft
              size={14}
              className="align-middle me-sm-25 me-0"
            ></ArrowLeft>
            <span className="align-middle d-sm-inline-block d-none">
              Previous
            </span>
          </Button>
          <Button type="submit" color="success" className="btn-submit">
            Submit
          </Button>
        </div>
      </Form>
    </Fragment>
  );
};

export default CourseCreationStep5;
