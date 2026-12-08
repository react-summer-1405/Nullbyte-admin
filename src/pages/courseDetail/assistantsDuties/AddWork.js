import { useState } from "react";
import { Edit, Send } from "react-feather";
import {
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Label,
  Input,
  UncontrolledTooltip,
  Form,
  FormFeedback,
} from "reactstrap";
import * as Yup from "yup";
import {
  QueryClient,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  addAssistant,
  addGroup,
  createWork,
  replyCommnet,
} from "../../../core/Post";
import toast from "react-hot-toast";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  getAllAssistants,
  getAssistants,
  getCourseGroupe,
} from "../../../core/Get";
import { updateCourseGroupe } from "../../../core/Put";
import Select from "react-select";
import PickerDefault from "../../../@core/components/Form/datepicker/PickerDefault";
import gregorian from "react-date-object/calendars/gregorian";
import gregorian_en from "react-date-object/locales/gregorian_en";
import DateObject from "react-date-object";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";

const AddWork = ({ courseId }) => {
  const defaultValues = {
    workTitle: "",
    workDescribe: "",
    workDate: "",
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
  const queryClient = useQueryClient();
  const { mutate, isPending, isSuccess } = useMutation({
    mutationFn: createWork,
  });
  const ReplySchema = Yup.object().shape({
    workTitle: Yup.string().required("نمی تواند خالی باشد"),
    workDescribe: Yup.string().required("نمی تواند خالی باشد"),
    workDate: Yup.mixed().required("نمی تواند خالی باشد"),
  });
  const { data } = useQuery({
    queryKey: ["courseAssistance"],
    queryFn: () => getAssistants(courseId),
  });
  const response = data ?? [];
  console.log("response:", response);
  const option = response.map((value) => {
    return { value: value.id, label: value.assistanceName };
  });
  console.log("option:", option);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues,
    resolver: yupResolver(ReplySchema),
  });
  const handleReply = (values) => {
    const loading = toast.loading("درحال  افزودن دستیار...");
    mutate(
      {
        worktitle: values.workTitle,
        workDescribe: values.workDescribe,
        workDate: changeDate(values.workDate),
        assistanceId: String(values.userId),
      },
      {
        onSuccess: (response) => {
          toast.dismiss(loading);
          toast.success(response.data.message);
          queryClient.invalidateQueries({ queryKey: ["duties"] });
        },
        onError: (error) => {
          toast.dismiss(loading);
          toast.error(error.message);
        },
      },
    );
  };

  const [formModal, setFormModal] = useState(false);
  const toggle = () => setFormModal((prev) => !prev);
  return (
    <div dir="rtl" className="">
      <div>
        <Button
          color="primary"
          className="cursor-pointer"
          style={{ width: "125px" }}
          onClick={toggle}
          placement="top"
        >
          افزودن وظیفه
        </Button>
        <Modal
          isOpen={formModal}
          toggle={() => setFormModal(!formModal)}
          className="modal-dialog-centered"
        >
          <ModalHeader toggle={() => setFormModal(!formModal)}>
            افزودن دستیار
          </ModalHeader>
          <ModalBody>
            <Form id={`reply-form-${1}`} onSubmit={handleSubmit(handleReply)}>
              <div className="mb-2">
                <Label className="form-label" for="email">
                  نام دستیار
                </Label>
                <Controller
                  control={control}
                  name="userId"
                  render={({ field }) => {
                    return (
                      <Select
                        isClearable={false}
                        name={`userId`}
                        options={option}
                        className="react-select"
                        classNamePrefix="select"
                        placeholder={"دستیار دوره را  انتخاب کنید"}
                        onChange={(value) => field.onChange(value.value)}
                      />
                    );
                  }}
                />
                {errors.userId && (
                  <FormFeedback>{errors.userId.message}</FormFeedback>
                )}
              </div>
              <div className="mb-2">
                <Label className="form-label" for="password">
                  عنوان وظیفه:
                </Label>
                <Controller
                  control={control}
                  name="workTitle"
                  render={({ field }) => {
                    return (
                      <Input
                        {...field}
                        type="text"
                        id="workTitle"
                        onChange={field.onChange}
                      />
                    );
                  }}
                />{" "}
                {errors.describe && (
                  <FormFeedback>{errors.describe.message}</FormFeedback>
                )}{" "}
              </div>
              <div className="mb-2">
                <Label className="form-label" for="password">
                  توضیحات وظیفه:
                </Label>
                <Controller
                  control={control}
                  name="workDescribe"
                  render={({ field }) => {
                    return (
                      <Input
                        {...field}
                        type="textarea"
                        id="workTitle"
                        onChange={field.onChange}
                      />
                    );
                  }}
                />{" "}
                {errors.describe && (
                  <FormFeedback>{errors.describe.message}</FormFeedback>
                )}{" "}
              </div>
              <div className="mb-2 ">
                <Label className="form-label" for="confirmPassword">
                  تاریخ وظیفه
                </Label>

                <Controller
                  name="workDate"
                  control={control}
                  render={({ field }) => (
                    <PickerDefault
                      name={"workDate"}
                      id={"workDate"}
                      onDateChange={field.onChange}
                      placeholder={"yyyy/mm/dd"}
                    />
                  )}
                />
              </div>
            </Form>
          </ModalBody>
          <ModalFooter>
            <Button
              type="submit"
              color="primary"
              onClick={() => (isSuccess ? setFormModal(!formModal) : null)}
              disabled={isPending}
              form={`reply-form-${1}`}
            >
              افزودن وظیفه
            </Button>{" "}
          </ModalFooter>
        </Modal>
      </div>
    </div>
  );
};
export default AddWork;
