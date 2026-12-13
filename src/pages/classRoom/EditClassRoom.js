import { useState } from "react";
import { Edit } from "react-feather";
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
  Row,
  Col,
} from "reactstrap";
import Select from "react-select";
import * as Yup from "yup";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { updateClassRoom, updateTerm } from "../../core/Put";
import { getBuilding } from "../../core/Get";

const ReplySchema = Yup.object().shape({
  classRoomName: Yup.string().required("نمی تواند خالی باشد"),
  capacity: Yup.number().required("نمی تواند خالی باشد").min(0),
  building: Yup.mixed().required("نمی تواند خالی باشد"),
});

const EditClassRoom = ({ row }) => {
  const defaultValues = {
    classRoomName: row?.classRoomName ?? "",
    capacity: row?.capacity ?? "",
    building: row?.building.buildingName ?? null,
  };
  const { mutate, isPending } = useMutation({
    mutationFn: updateClassRoom,
  });

  const { data: buildings } = useQuery({
    queryKey: ["buiding"],
    queryFn: getBuilding,
  });

  const response = buildings ?? [];
  const buildingOption = response.map((value) => {
    return { value: value.id, label: value.buildingName };
  });
  const queryClient = useQueryClient();
  const [formModal, setFormModal] = useState(false);
  const toggle = () => setFormModal((prev) => !prev);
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
        id: row.id,
        classRoomName: values.classRoomName,
        capacity: values.capacity,
        buildingId: values.building,
      },
      {
        onSuccess: (response) => {
          toast.dismiss(loading);
          toast.success(response.data.message);
          queryClient.invalidateQueries({ queryKey: ["classRoom"] });
          setFormModal(false);
        },
        onError: (error) => {
          toast.dismiss(loading);
          toast.error(error.message);
        },
      },
    );
  };

  return (
    <div dir="rtl">
      <Edit
        id={`send-tooltip-${row.id}`}
        className="cursor-pointer"
        size={17}
        onClick={toggle}
      />
      <UncontrolledTooltip placement="top" target={`send-tooltip-${row.id}`}>
        ویرایش کلاس
      </UncontrolledTooltip>

      <Modal
        isOpen={formModal}
        toggle={toggle}
        className="modal-dialog-centered"
      >
        <ModalHeader toggle={toggle}>ویرایش کلاس</ModalHeader>
        <ModalBody>
          <Form
            id={`reply-form-${row.id}`}
            onSubmit={handleSubmit(handleReply)}
          >
            <div className="mb-2">
              <Label className="form-label" for="termName">
                نام کلاس
              </Label>
              <Controller
                control={control}
                name="classRoomName"
                render={({ field }) => (
                  <Input
                    {...field}
                    type="text"
                    id="classRoomName"
                    invalid={!!errors.classRoomName}
                  />
                )}
              />
              {errors.classRoomName && (
                <FormFeedback>{errors.classRoomName.message}</FormFeedback>
              )}
            </div>
            <div className="mb-2">
              <Label className="form-label" for="termStatus">
                ساختمان
              </Label>
              <Controller
                control={control}
                name="building"
                render={({ field }) => (
                  <Select
                    inputId="building"
                    isClearable={false}
                    options={buildingOption}
                    placeholder={field.value}
                    onChange={(value) => field.onChange(value.value)}
                    className="react-select"
                    classNamePrefix="select"
                  />
                )}
              />
              {errors.building && (
                <div className="text-danger small">
                  {errors.building.message}
                </div>
              )}
            </div>
            <div className="mb-2">
              <Label className="form-label" for="termName">
                ظرفیت
              </Label>
              <Controller
                control={control}
                name="capacity"
                render={({ field }) => (
                  <Input
                    {...field}
                    type="number"
                    id="capacity"
                    invalid={!!errors.classRoomName}
                  />
                )}
              />
              {errors.capacity && (
                <FormFeedback>{errors.capacity.message}</FormFeedback>
              )}
            </div>
          </Form>
        </ModalBody>
        <ModalFooter>
          <Button
            type="submit"
            color="primary"
            disabled={isPending}
            form={`reply-form-${row.id}`}
          >
            ذخیره تغییرات
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
};

export default EditClassRoom;
