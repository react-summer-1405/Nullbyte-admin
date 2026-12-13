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
import {
  QueryClient,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { addStudentToGroup, replyCommnet } from "../../../core/Post";
import toast from "react-hot-toast";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { getCourseGroupe } from "../../../core/Get";

const defaultValues = { courseGroupId: "" };

const AcceptReserve = ({ row }) => {
  const useGroupe = (teacherId, courseId) => {
    return useQuery({
      queryKey: ["courseGroup", courseId, teacherId],
      queryFn: () => getCourseGroupe(teacherId, courseId),
    });
  };
  console.log("userOfGroup", row);
  const { data, refetch } = useGroupe("1", row.courseId);
  const response = data ?? [];
  const courseGroupe = response.map((data) => {
    return {
      value: data.id,
      label: `${data.groupName}(ظرفیت : ${data.groupCapacity} نفر)`,
    };
  });
  const { mutate, isPending } = useMutation({
    mutationFn: addStudentToGroup,
  });
  const ReplySchema = Yup.object().shape({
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
  const queryClient = useQueryClient();
  const handleReply = (values) => {
    const loading = toast.loading("درحال ارسال دیدگاه...");
    mutate(
      {
        courseId: row.courseId,
        courseGroupId: values.courseGroupId,
        studentId: row.studentId,
      },
      {
        onSuccess: (response) => {
          queryClient.invalidateQueries({ queryKey: ["courseReserve"] });
          queryClient.invalidateQueries({ queryKey: ["courseGroup"] });
          toast.dismiss(loading);
          toast.success(response.data.message);
        },
        onError: (error) => {
          toast.dismiss(loading);
          toast.error(error.response.data.message);
        },
      },
    );
  };

  const [formModal, setFormModal] = useState(false);
  const toggle = () => setFormModal((prev) => !prev);
  return (
    <div dir="rtl" className="">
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
                  name="courseGroupId"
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
              onClick={() => {
                !isPending && setFormModal(!formModal);
              }}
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
