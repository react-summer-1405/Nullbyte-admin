import { useState } from "react";
import { Check, Send } from "react-feather";
import {
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Label,
  Form,
  FormFeedback,
  UncontrolledTooltip,
} from "reactstrap";
import Select from "react-select";

import * as Yup from "yup";
import { useMutation, useQuery } from "@tanstack/react-query";
import { replyCommnet } from "../../../core/Post";
import toast from "react-hot-toast";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { getCourseGroupe } from "../../../core/Get";

const defaultValues = { courseGroupId: "" };

const AcceptReserve = ({ row }) => {
  const useGroupe = (teacherId, courseId) => {
    return useQuery({
      queryKey: ["courseGroupe", courseId, teacherId],
      queryFn: () => getCourseGroupe(teacherId, courseId),
    });
  };
  const { data } = useGroupe("1", "91ff86d2-2830-4c4c-883a-c70ed0ffb329");
  const response = data ?? [];
  const courseGroupe = response.map((data) => {
    return {
      value: data.id,
      label: `${data.groupName}(ظرفیت : ${data.groupCapacity} نفر)`,
    };
  });
  const { mutate, isPending } = useMutation({
    mutationFn: replyCommnet,
  });
  const ReplySchema = Yup.object({
    courseGroupId: Yup.string().required("نمی تواند خالی باشد"),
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
    const loading = toast.loading("درحال ارسال دیدگاه...");
    mutate(
      {
        courseId: row.courseId,
        courseGroupId: "",
        studentId: row.id,
      },
      {
        onSuccess: (response) => {
          toast.dismiss(loading);
          toast.success(response.data.message);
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
    <div dir="rtl" className="demo-inline-spacing">
      <div>
        <Check
          id={`send-tooltip-${row.id}`}
          className="cursor-pointer"
          size={17}
          onClick={toggle}
        />
        <UncontrolledTooltip placement="top" target={`send-tooltip-${row.id}`}>
          افزودن به گروه
        </UncontrolledTooltip>
        <Modal
          isOpen={formModal}
          toggle={() => setFormModal(!formModal)}
          className="modal-dialog-centered"
        >
          <ModalHeader toggle={() => setFormModal(!formModal)}>
            گروه های دوره
          </ModalHeader>
          <ModalBody>
            <Form
              id={`reply-form-${row.id}`}
              onSubmit={handleSubmit(handleReply)}
            >
              <div className="mb-2">
                <Label className="form-label" for="email">
                  انتخاب گروه
                </Label>
                <Controller
                  control={control}
                  name="title"
                  render={({ field }) => {
                    return (
                      <Select
                        isClearable={false}
                        name={`courseGroupe`}
                        options={courseGroupe}
                        className="react-select"
                        classNamePrefix="select"
                        placeholder={"گروه دوره را  انتخاب کنید"}
                        onChange={(value) => field.onChange(value.value)}
                      />
                    );
                  }}
                />
                {errors.title && (
                  <FormFeedback>{errors.title.message}</FormFeedback>
                )}
              </div>
            </Form>
          </ModalBody>
          <ModalFooter>
            <Button
              type="submit"
              color="primary"
              onClick={() => setFormModal(!formModal)}
              disabled={isPending}
              form={`reply-form-${row.id}`}
            >
              اعمال وضعیت
            </Button>{" "}
          </ModalFooter>
        </Modal>
      </div>
    </div>
  );
};
export default AcceptReserve;
