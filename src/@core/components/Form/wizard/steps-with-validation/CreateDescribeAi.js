import { useState } from "react";
import {
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Label,
  Input,
  FormFeedback,
} from "reactstrap";
import * as Yup from "yup";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { generateCourse } from "./Ai";

const schema = Yup.object().shape({
  describe: Yup.string().trim().required("نمی تواند خالی باشد"),
});

const CreateDescribeAi = ({ onResult }) => {
  const [formModal, setFormModal] = useState(false);
  const toggle = () => setFormModal((prev) => !prev);

  const { mutate, isPending } = useMutation({ mutationFn: generateCourse });

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { describe: "" },
    resolver: yupResolver(schema),
  });

  const handleAi = (values) => {
    const loading = toast.loading("در حال ساخت توضیحات...");
    mutate(values.describe, {
      onSuccess: (content) => {
        toast.success("توضیحات ساخته شد", { id: loading });
        onResult(content); 
        setFormModal(false);
      },
      onError: (error) => {
        console.error(error);
        toast.error("ساخت توضیحات انجام نشد", { id: loading });
      },
    });
  };

  return (
    <div dir="rtl">
      <Button className="p-0.5" type="button" color="primary" onClick={toggle}>
        ساخت با Ai
      </Button>

      <Modal
        isOpen={formModal}
        toggle={toggle}
        className="modal-dialog-centered"
      >
        <ModalHeader toggle={toggle}>توضیحات دوره به کمک Ai</ModalHeader>
        <ModalBody>
          <Label className="form-label" for="describe">
            توضیحات
          </Label>
          <Controller
            control={control}
            name="describe"
            render={({ field }) => (
              <Input
                {...field}
                id="describe"
                type="textarea"
                rows={4}
                invalid={!!errors.describe}
              />
            )}
          />
          {errors.describe && (
            <FormFeedback>{errors.describe.message}</FormFeedback>
          )}
        </ModalBody>
        <ModalFooter>
          <Button
            type="button"
            color="primary"
            disabled={isPending}
            onClick={handleSubmit(handleAi)}
          >
            ساخت توضیحات دوره
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
};

export default CreateDescribeAi;
