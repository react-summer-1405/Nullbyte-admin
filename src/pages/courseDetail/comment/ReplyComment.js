import { useState } from "react";
import { Send } from "react-feather";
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
} from "reactstrap";
import * as Yup from "yup";
import { useMutation } from "@tanstack/react-query";
import { replyCommnet } from "../../../core/Post";
import toast from "react-hot-toast";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

const defaultValues = { title: "", describe: "" };

const ReplyComment = ({ row }) => {
  const { mutate, isPending } = useMutation({
    mutationFn: replyCommnet,
  });
  const ReplySchema = Yup.object({
    title: Yup.string().required("نمی تواند خالی باشد"),
    describe: Yup.string().required("نمی تواند خالی باشد"),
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
        CourseId: row.courseId,
        CommentId: row.id,
        Title: values.title,
        Describe: values.describe,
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
        <Send
          id={`send-tooltip-${row.id}`}
          className="cursor-pointer"
          size={17}
          onClick={toggle}
        />
        <UncontrolledTooltip placement="top" target={`send-tooltip-${row.id}`}>
          پاسخ به دیدگاه
        </UncontrolledTooltip>
        <Modal
          isOpen={formModal}
          toggle={() => setFormModal(!formModal)}
          className="modal-dialog-centered"
        >
          <ModalHeader toggle={() => setFormModal(!formModal)}>
            دیدگاه ها
          </ModalHeader>
          <ModalBody>
            <Form
              id={`reply-form-${row.id}`}
              onSubmit={handleSubmit(handleReply)}
            >
              <div className="mb-2">
                <Label className="form-label" for="email">
                  عنوان دیدگاه:
                </Label>
                <Controller
                  control={control}
                  name="title"
                  render={({ field }) => {
                    return (
                      <Input
                        type="text"
                        id="title"
                        placeholder="عنوان دیدگاه "
                        onChange={field.onChange}
                      />
                    );
                  }}
                />
                {errors.title && (
                  <FormFeedback>{errors.title.message}</FormFeedback>
                )}
              </div>
              <div className="mb-2">
                <Label className="form-label" for="password">
                  متن دیدگاه:
                </Label>
                <Controller
                  control={control}
                  name="describe"
                  render={({ field }) => {
                    return (
                      <Input
                        type="textarea"
                        id="describe"
                        placeholder="متن دیدگاه "
                        onChange={field.onChange}
                      />
                    );
                  }}
                />{" "}
                {errors.describe && (
                  <FormFeedback>{errors.describe.message}</FormFeedback>
                )}{" "}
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
              ارسال دیدگاه
            </Button>{" "}
          </ModalFooter>
        </Modal>
      </div>
    </div>
  );
};
export default ReplyComment;
