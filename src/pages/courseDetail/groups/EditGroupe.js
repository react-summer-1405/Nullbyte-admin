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
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { replyCommnet } from "../../../core/Post";
import toast from "react-hot-toast";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { getCourseGroupe } from "../../../core/Get";
import { updateCourseGroupe } from "../../../core/Put";

const EditGroupe = ({ row }) => {
  const queryClient = useQueryClient();
  const defaultValues = {
    groupName: row ? row.groupName : "",
    capacity: row ? row.groupCapacity : "",
  };

  const { mutate, isPending, isSuccess } = useMutation({
    mutationFn: updateCourseGroupe,
  });
  const ReplySchema = Yup.object({
    groupName: Yup.string().required("نمی تواند خالی باشد"),
    capacity: Yup.string().required("نمی تواند خالی باشد"),
  });
  ("a4055af8-f4f7-44c0-a9ff-d950025de55b");
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues,
    resolver: yupResolver(ReplySchema),
  });
  const handleReply = (values) => {
    const loading = toast.loading("درحال ذخیره تغییرات...");
    mutate(
      {
        CourseId: row.CourseId,
        Id: row.groupId,
        GroupName: values.groupName,
        GroupCapacity: Number(values.capacity),
      },
      {
        onSuccess: (response) => {
          toast.dismiss(loading);
          toast.success(response.data.message);
          queryClient.invalidateQueries({ queryKey: ["groups"] });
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
        <Edit
          id={`send-tooltip-${row.id}`}
          className="cursor-pointer"
          size={17}
          onClick={toggle}
        />
        <UncontrolledTooltip placement="top" target={`send-tooltip-${row.id}`}>
          ویرایش گروه
        </UncontrolledTooltip>
        <Modal
          isOpen={formModal}
          toggle={() => setFormModal(!formModal)}
          className="modal-dialog-centered"
        >
          <ModalHeader toggle={() => setFormModal(!formModal)}>
            ویرایش گروه
          </ModalHeader>
          <ModalBody>
            <Form
              id={`reply-form-${row.id}`}
              onSubmit={handleSubmit(handleReply)}
            >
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
                        type="text"
                        id="groupName"
                        onChange={field.onChange}
                        {...field}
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
                  ظرفیت گروه
                </Label>
                <Controller
                  control={control}
                  name="capacity"
                  render={({ field }) => {
                    return (
                      <Input
                        type="text"
                        id="capacity"
                        onChange={field.onChange}
                        {...field}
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
export default EditGroupe;
