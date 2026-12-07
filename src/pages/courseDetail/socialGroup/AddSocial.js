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
import { useMutation, useQuery } from "@tanstack/react-query";
import { addGroup, addSocial, replyCommnet } from "../../../core/Post";
import toast from "react-hot-toast";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { getCourseGroupe } from "../../../core/Get";
import { updateCourseGroupe } from "../../../core/Put";

const AddSocial = ({ courseId }) => {
  const defaultValues = {
    groupName: "",
    groupLink: "",
  };

  const { mutate, isPending, isSuccess } = useMutation({
    mutationFn: addSocial,
  });
  const ReplySchema = Yup.object().shape({
    groupName: Yup.string().required("نمی تواند خالی باشد"),
    groupLink: Yup.string().required("نمی تواند خالی باشد"),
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
    const loading = toast.loading("درحال  افزودن گروه...");
    mutate(
      {
        courseId: courseId,
        groupName: values.groupName,
        groupLink: values.groupLink,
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
        <Button
          color="primary"
          className="cursor-pointer"
          style={{ width: "110px" }}
          onClick={toggle}
          placement="top"
        >
          افزودن گروه
        </Button>
        <Modal
          isOpen={formModal}
          toggle={() => setFormModal(!formModal)}
          className="modal-dialog-centered"
        >
          <ModalHeader toggle={() => setFormModal(!formModal)}>
            افزودن گروه
          </ModalHeader>
          <ModalBody>
            <Form id={`reply-form-${1}`} onSubmit={handleSubmit(handleReply)}>
              <div className="mb-2">
                <Label className="form-label" for="email">
                  نام گروه
                </Label>
                <Controller
                  control={control}
                  name="groupName"
                  render={({ field }) => {
                    return (
                      <Input
                        invalid={errors.groupName}
                        type="text"
                        id="groupName"
                        onChange={field.onChange}
                      />
                    );
                  }}
                />
                {errors.groupName && (
                  <FormFeedback>{errors.groupName.message}</FormFeedback>
                )}
              </div>
              <div className="mb-2">
                <Label className="form-label" for="password">
                  لینک گروه
                </Label>
                <Controller
                  control={control}
                  name="groupLink"
                  render={({ field }) => {
                    return (
                      <Input
                        invalid={errors.capacity}
                        type="text"
                        id="groupLink"
                        onChange={field.onChange}
                      />
                    );
                  }}
                />{" "}
                {errors.capacity && (
                  <FormFeedback>{errors.capacity.message}</FormFeedback>
                )}{" "}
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
              افزودن گروه
            </Button>{" "}
          </ModalFooter>
        </Modal>
      </div>
    </div>
  );
};
export default AddSocial;
