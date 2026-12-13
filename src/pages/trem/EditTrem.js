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
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import PickerDefault from "../../@core/components/Form/datepicker/PickerDefault";
import convertDate2 from "../../@core/components/convertDate/ConvertDate2";
import { updateTerm } from "../../core/Put";

const option = [
  { value: false, label: "منقضی نشده" },
  { value: true, label: "منقضی شده" },
];

const ReplySchema = Yup.object().shape({
  termName: Yup.string().required("نمی تواند خالی باشد"),
  startDate: Yup.string().required("نمی تواند خالی باشد"),
  endDate: Yup.string().required("نمی تواند خالی باشد"),
  termStatus: Yup.boolean().required("نمی تواند خالی باشد"),
});

const EditTrem = ({ row }) => {
  const defaultValues = {
    termName: row?.termName ?? "",
    startDate: row?.startDate ?? "",
    endDate: row?.endDate ?? "",
    termStatus: row?.expire ?? false,
  };
  const { mutate, isPending } = useMutation({
    mutationFn: updateTerm,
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
  const convertDate = (date) => {
    if (!date) return "";
    const newDate = new Date(date);
    if (Number.isNaN(newDate.getTime())) return "";

    return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      timeZone: "Asia/Tehran",
    }).format(newDate);
  };
  console.log("row:", row);
  const handleReply = (values) => {
    const loading = toast.loading("درحال ذخیره تغییرات...");
    mutate(
      {
        id: row.id,
        termName: values.termName,
        startDate: values.startDate,
        endDate: values.endDate,

        expire: values.termStatus,
      },
      {
        onSuccess: (response) => {
          toast.dismiss(loading);
          toast.success(response.data.message);
          queryClient.invalidateQueries({ queryKey: ["term"] });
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
        ویرایش ترم
      </UncontrolledTooltip>

      <Modal
        isOpen={formModal}
        toggle={toggle}
        className="modal-dialog-centered"
      >
        <ModalHeader toggle={toggle}>ویرایش ترم</ModalHeader>
        <ModalBody>
          <Form
            id={`reply-form-${row.id}`}
            onSubmit={handleSubmit(handleReply)}
          >
            <div className="mb-2">
              <Label className="form-label" for="termName">
                نام ترم
              </Label>
              <Controller
                control={control}
                name="termName"
                render={({ field }) => (
                  <Input
                    {...field}
                    type="text"
                    id="termName"
                    invalid={!!errors.termName}
                  />
                )}
              />
              {errors.termName && (
                <FormFeedback>{errors.termName.message}</FormFeedback>
              )}
            </div>

            <div className="mb-2">
              <Row>
                <Col md={6}>
                  <Label className="form-label" for="startDate">
                    تاریخ شروع
                  </Label>
                  <Controller
                    name="startDate"
                    control={control}
                    render={({ field }) => (
                      <PickerDefault
                        name="startDate"
                        id="startDate"
                        value={convertDate2(row.startDate ?? "")}
                        onDateChange={field.onChange}
                      />
                    )}
                  />
                  {errors.startDate && (
                    <div className="text-danger small">
                      {errors.startDate.message}
                    </div>
                  )}
                </Col>
                <Col m={6}>
                  <Label className="form-label" for="endDate">
                    تاریخ پایان
                  </Label>
                  <Controller
                    name="endDate"
                    control={control}
                    render={({ field }) => (
                      <PickerDefault
                        name="endDate"
                        id="endDate"
                        value={convertDate2(row.endDate ?? "")}
                        onDateChange={field.onChange}
                      />
                    )}
                  />
                  {errors.endDate && (
                    <div className="text-danger small">
                      {errors.endDate.message}
                    </div>
                  )}
                </Col>
              </Row>
            </div>

            <div className="mb-2">
              <Label className="form-label" for="termStatus">
                وضعیت
              </Label>
              <Controller
                control={control}
                name="termStatus"
                render={({ field }) => (
                  <Select
                    inputId="termStatus"
                    isClearable={false}
                    options={option}
                    value={option.find((o) => o.value === field.value)}
                    onChange={(o) => field.onChange(o.value)}
                    className="react-select"
                    classNamePrefix="select"
                  />
                )}
              />
              {errors.termStatus && (
                <div className="text-danger small">
                  {errors.termStatus.message}
                </div>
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

export default EditTrem;
