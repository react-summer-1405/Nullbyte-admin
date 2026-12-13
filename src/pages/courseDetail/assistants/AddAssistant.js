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
import { addAssistant, addGroup, replyCommnet } from "../../../core/Post";
import toast from "react-hot-toast";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { getAllAssistants, getCourseGroupe } from "../../../core/Get";
import { updateCourseGroupe } from "../../../core/Put";
import Select from "react-select";

const AddAssistant = ({ courseId }) => {
  const defaultValues = {
    userId: null,
    courseId: null,
  };

  const queryClient = useQueryClient();
  const { mutate, isPending, isSuccess } = useMutation({
    mutationFn: addAssistant,
  });
  const ReplySchema = Yup.object().shape({
    userId: Yup.string().required("نمی تواند خالی باشد"),
  });
  const { data } = useQuery({
    queryKey: ["assistant"],
    queryFn: getAllAssistants,
  });
  const response = data ?? [];
  const option = response.map((value) => {
    return { value: value.userId, label: value.assistanceName };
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
    const loading = toast.loading("درحال  افزودن دستیار...");
    mutate(
      {
        courseId: courseId,
        userId: Number(values.userId),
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
        <Button
          color="primary"
          className="cursor-pointer"
          style={{ width: "125px" }}
          onClick={toggle}
          placement="top"
        >
          افزودن دستیار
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
            </Form>
          </ModalBody>
          <ModalFooter>
            <Button
              type="submit"
              color="primary"
              onClick={() =>
                isSuccess ? setFormModal(formModal) : setFormModal(!formModal)
              }
              disabled={isPending}
              form={`reply-form-${1}`}
            >
              افزودن گروه
            </Button>{" "}
          </ModalFooter>
        </Modal>
      </div>
    </div>
  );
};
export default AddAssistant;
