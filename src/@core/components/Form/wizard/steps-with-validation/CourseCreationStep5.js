// ** React Imports
import { Fragment, useEffect, useState } from "react";

// ** Third Party Components
import { ArrowLeft } from "react-feather";
import { useForm, Controller } from "react-hook-form";
import { ListGroup, ListGroupItem } from "reactstrap";

// ** Reactstrap Imports
import { Label, Row, Col, Button, Form, Input, FormFeedback } from "reactstrap";
import SelectOptions from "../../select/SelectOptions";
import PreviewCard from "../../../../../pages/view/preview/PreviewCard";
import { useSelector } from "react-redux";
import useCreateCourse from "../../../../../core/hooks/course/UseCreateCourseStep1";
import { useMutation } from "@tanstack/react-query";
import { courseCreation, postTech } from "../../../../../core/Post";
import { setCourse } from "../../../../../redux/course-creation/CourseCreationState";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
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
  const selector = useSelector(setCourse);
  const information = selector.payload.CourseCreation;

  const chooseSelection = (field, id, label) => {
    const { data } = useCreateCourse();
    const response = data?.[field] ?? [];
    const result = response.find((value) => String(value.id) === String(id));
    return result?.[label];
  };
  const navigate = useNavigate();
  const techSelected = information.Tech?.map((value) => {
    return { techId: value.value };
  });
  const { mutate, isPending } = useMutation({
    mutationKey: ["courseCreation"],
    mutationFn: courseCreation,
  });
  const [courseId, setCourseId] = useState("");
  const { mutate: mutateTech } = useMutation({
    mutationKey: ["tech", courseId],
    mutationFn: () => postTech(courseId),
  });

  const handleData = () => {
    const loading = toast.loading("درحال ساخت دوره...");
    mutate(information, {
      onSuccess: (response) => {
        setCourseId(response.data.id);
        toast.dismiss(loading);
        toast.success(response.data.message);
        navigate(`/courses/detail/preview/${response.data.id}`);
        mutateTech(information.Tech);
      },
      onError: (error) => {
        toast.dismiss(loading);
        toast.error(error.response.data.message);
      },
    });
  };
  console.log("information:", information);
  const onSubmit = (data) => {
    if (Object.values(data).every((field) => field.length > 0)) {
      handleData();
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
      <Form onSubmit={handleSubmit(handleData)}>
        <Row>
          <PreviewCard />
        </Row>
        <div className="d-flex justify-content-between">
          <Button
            color="primary"
            disabled={isPending}
            className="btn-prev d-flex"
            type="submit"
          >
            <ArrowLeft
              size={14}
              className="align-middle me-sm-25 me-0"
            ></ArrowLeft>
            <span className="align-middle d-sm-inline-block d-none">قبلی</span>
          </Button>
          <Button
            type="submit"
            disabled={isPending}
            color="success"
            className="btn-submit"
          >
            ثبت نهایی
          </Button>
        </div>
      </Form>
    </Fragment>
  );
};

export default CourseCreationStep5;
