import { useState } from "react";
import {
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Label,
  Input,
  Form,
  FormFeedback,
} from "reactstrap";
import * as Yup from "yup";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Select from "react-select";
import { getBuilding } from "../../core/Get";
import { addDepartment } from "../../core/Post";

const randomId = () => Math.floor(Math.random() * 1_000_000) + 1;

const schema = Yup.object().shape({
  depName: Yup.string().required("نمی تواند خالی باشد"),
  buildingName: Yup.mixed().required("نمی تواند خالی باشد"),
});

const AddDepartment = () => {
  const [formModal, setFormModal] = useState(false);
  const toggle = () => setFormModal((prev) => !prev);
  const queryClient = useQueryClient();

  const { data: building } = useQuery({
    queryKey: ["building"],
    queryFn: getBuilding,
  });
  const options = (building ?? []).map((b) => ({
    value: b.id,
    label: b.buildingName,
  }));

  const { mutate, isPending } = useMutation({ mutationFn: addDepartment });

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: { depName: "", buildingName: null },
    resolver: yupResolver(schema),
  });

  const handleData = (values) => {
    const loading = toast.loading("درحال افزودن بخش ...");
    mutate(
      {
        id: randomId(),
        depName: values.depName,
        buildingId: values.buildingName,
      },
      {
        onSuccess: (response) => {
          toast.dismiss(loading);
          toast.success(response.data.message);
          queryClient.invalidateQueries({ queryKey: ["departments"] });
          setFormModal(false);
          reset();
        },
        onError: (error) => {
          toast.dismiss(loading);
          toast.error(error?.response?.data?.message || "خطایی رخ داد");
        },
      },
    );
  };

  return (
    <div dir="rtl">
      <Button color="primary" className="cursor-pointer w-100" onClick={toggle}>
        افزودن بخش
      </Button>

      <Modal
        isOpen={formModal}
        toggle={toggle}
        className="modal-dialog-centered"
      >
        <ModalHeader toggle={toggle}>افزودن بخش</ModalHeader>
        <ModalBody>
          <Form id="department-form" onSubmit={handleSubmit(handleData)}>
            <div className="mb-2">
              <Label className="form-label" for="depName">
                نام دپارتمان
              </Label>
              <Controller
                control={control}
                name="depName"
                render={({ field }) => (
                  <Input
                    {...field}
                    type="text"
                    id="depName"
                    invalid={!!errors.depName}
                  />
                )}
              />
              {errors.depName && (
                <FormFeedback>{errors.depName.message}</FormFeedback>
              )}
            </div>

            <div className="mb-2">
              <Label className="form-label" for="buildingName">
                ساختمان:
              </Label>
              <Controller
                control={control}
                name="buildingName"
                render={({ field }) => (
                  <Select
                    inputId="buildingName"
                    isClearable={false}
                    options={options}
                    className="react-select"
                    classNamePrefix="select"
                    placeholder="ساختمان را انتخاب کنید"
                    value={options.find((o) => o.value === field.value) ?? null}
                    onChange={(selected) => field.onChange(selected.value)}
                  />
                )}
              />
              {errors.buildingName && (
                <FormFeedback className="d-block">
                  {errors.buildingName.message}
                </FormFeedback>
              )}
            </div>
          </Form>
        </ModalBody>
        <ModalFooter>
          <Button
            type="submit"
            color="primary"
            form="department-form"
            disabled={isPending}
          >
            افزودن بخش
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
};

export default AddDepartment;
