import { useState } from "react";
import { Edit, Send } from "react-feather";
import {
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Label,
  UncontrolledTooltip,
  Form,
  FormFeedback,
  Input,
} from "reactstrap";
import * as Yup from "yup";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { getAllAssistants, getCourseGroupe } from "../../../core/Get";
import {
  changeAssistance,
  updateCourseGroupe,
  updateWork,
} from "../../../core/Put";
import Select from "react-select";
import PickerDefault from "../../../@core/components/Form/datepicker/PickerDefault";
import convertDate2 from "../../../@core/components/convertDate/ConvertDate2";

const EditWork = ({ row }) => {
  console.log("row:", row);
  const defaultValues = {
    assistanceId: row?.assistanceId ?? "",
    workTitle: row?.worktitle ?? "",
    workDescribe: row?.workDescribe ?? "",
    workDate: row?.workDate ?? "",
  };

  const ReplySchema = Yup.object().shape({
    assistanceId: Yup.mixed().required("نمی تواند خالی باشد"),
    workTitle: Yup.string().required("نمی تواند خالی باشد"),
    workDescribe: Yup.string().required("نمی تواند خالی باشد"),
    workDate: Yup.mixed().required("نمی تواند خالی باشد"),
  });
  const queryClient = useQueryClient();
  const { data: allAssistance } = useQuery({
    queryKey: ["allAssistance"],
    queryFn: getAllAssistants,
  });
  const assistanceResponse = allAssistance ?? [];
  const assistanceOption = assistanceResponse.map((values) => {
    return {
      value: { id: values.id, userId: values.userId },
      label: values.assistanceName,
    };
  });
  const { mutate, isPending, isSuccess } = useMutation({
    mutationFn: updateWork,
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues,
    resolver: yupResolver(ReplySchema),
  });
  const handleReply = (values) => {
    console.log("values:", values);
    const loading = toast.loading("درحال ذخیره تغییرات...");
    mutate(
      {
        id: row.id,
        worktitle: values.workTitle,
        workDescribe: values.workDescribe,
        assistanceId: values.userId ?? row.assistanceId,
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
  const convertDate = (date) => {
    if (!date) return "";
    const newDate = new Date(date);
    if (Number.isNaN(newDate.getTime())) return "";

    return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      timeZone: "Asia/Tehran",
    }).format(newDate);
  };

  const [formModal, setFormModal] = useState(false);
  const toggle = () => setFormModal((prev) => !prev);
  return (
    <div dir="rtl" className="">
      <div>
        <Edit
          id={`send-tooltip-${row.id}`}
          className="cursor-pointer"
          size={17}
          onClick={toggle}
        />
        <UncontrolledTooltip placement="top" target={`send-tooltip-${row.id}`}>
          ویرایش دستیار
        </UncontrolledTooltip>
        <Modal
          isOpen={formModal}
          toggle={() => setFormModal(!formModal)}
          className="modal-dialog-centered"
        >
          <ModalHeader toggle={() => setFormModal(!formModal)}>
            ویرایش دستیار
          </ModalHeader>
          <ModalBody>
            <Form
              id={`reply-form-${row.id}`}
              onSubmit={handleSubmit(handleReply)}
            >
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
                        value={row.assistanceId}
                        {...field}
                        isClearable={false}
                        name={`userId`}
                        options={assistanceOption}
                        className="react-select"
                        classNamePrefix="select"
                        onChange={(value) => field.onChange(value.value)}
                        placeholder={
                          row.assistance.user.fName + row.assistance.user.lName
                        }
                      />
                    );
                  }}
                />
                {errors.groupeName && (
                  <FormFeedback>{errors.groupeName.message}</FormFeedback>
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
                  توضیحات وظیفه :
                </Label>
                <Controller
                  control={control}
                  name="workDescribe"
                  render={({ field }) => {
                    return (
                      <Input
                        {...field}
                        type="textarea"
                        id="workDEscribe"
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
                      placeholder={
                        row.workDate ? convertDate(row.workDate) : ""
                      }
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
              onClick={() => {
                isPending ? setFormModal(formModal) : setFormModal(!formModal);
              }}
              disabled={isPending}
              form={`reply-form-${row.id}`}
            >
              ذخیره تغییرات
            </Button>{" "}
          </ModalFooter>
        </Modal>
      </div>
    </div>
  );
};
export default EditWork;
