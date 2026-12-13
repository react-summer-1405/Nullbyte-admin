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
} from "reactstrap";
import * as Yup from "yup";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { getAllAssistants, getCourseGroupe } from "../../../core/Get";
import { changeAssistance, updateCourseGroupe } from "../../../core/Put";
import Select from "react-select";

const EditAssistant = ({ row }) => {
  const defaultValues = {
    assistant: row.userId ? { id: row.id, userId: row.userId } : null,
  };

  const ReplySchema = Yup.object({
    assistant: Yup.object({
      id: Yup.mixed().required("دستیار را انتخاب کنید"),
      userId: Yup.mixed().required("دستیار را انتخاب کنید"),
    }).required("دستیار را انتخاب کنید"),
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
    mutationFn: changeAssistance,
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
        courseId: row.courseId,
        id: values.assistant.id,
        userId: values.userId.userId,
      },
      {
        onSuccess: (response) => {
          toast.dismiss(loading);
          toast.success(response.data.message);
          queryClient.invalidateQueries({ queryKey: ["assistans"] });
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
                        isClearable={false}
                        name={`userId`}
                        options={assistanceOption}
                        className="react-select"
                        classNamePrefix="select"
                        onChange={(value) => field.onChange(value.value)}
                      />
                    );
                  }}
                />
                {errors.groupeName && (
                  <FormFeedback>{errors.groupeName.message}</FormFeedback>
                )}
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
export default EditAssistant;
