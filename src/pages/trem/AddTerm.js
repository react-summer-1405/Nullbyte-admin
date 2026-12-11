import { useState } from "react";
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

import PickerDefault from "../../@core/components/Form/datepicker/PickerDefault";
import { department, getTrems } from "../../core/Get";
import { addCloseDate, addTerm } from "../../core/Post";
import gregorian from "react-date-object/calendars/gregorian";
import gregorian_en from "react-date-object/locales/gregorian_en";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import DateObject from "react-date-object";

const termSchema = Yup.object().shape({
  termName: Yup.string().required("نمی تواند خالی باشد"),
  startDate: Yup.mixed().required("نمی تواند خالی باشد"),
  endDate: Yup.mixed().required("نمی تواند خالی باشد"),
  departmentId: Yup.mixed().required("لطفا بخش را انتخاب کنید"),
});

const closeDateSchema = Yup.object().shape({
  termId: Yup.mixed().required("لطفا ترم را انتخاب کنید"),
  startCloseDate: Yup.mixed().required("لطفا تکمیل کنید"),
  endCloseDate: Yup.mixed().required("لطفا تکمیل کنید"),
  closeReason: Yup.string().nullable(),
});

const AddTerm = () => {
  const [termModal, setTermModal] = useState(false);
  const [closeDateModal, setCloseDateModal] = useState(false);

  const queryClient = useQueryClient();

  const {
    control: termControl,
    handleSubmit: handleTermSubmit,
    reset: resetTermForm,
    formState: { errors: termErrors },
  } = useForm({
    defaultValues: {
      termName: "",
      startDate: null,
      endDate: null,
      departmentId: null,
    },
    resolver: yupResolver(termSchema),
  });

  const {
    control: closeDateControl,
    handleSubmit: handleCloseDateSubmit,
    reset: resetCloseDateForm,
    formState: { errors: closeDateErrors },
  } = useForm({
    defaultValues: {
      termId: null,
      startCloseDate: null,
      endCloseDate: null,
      closeReason: "",
    },
    resolver: yupResolver(closeDateSchema),
  });

  const { data: allterm } = useQuery({
    queryKey: ["allterm"],
    queryFn: getTrems,
  });

  const { data: departments } = useQuery({
    queryKey: ["department"],
    queryFn: department,
  });

  const termOption = (allterm ?? []).map((item) => ({
    value: item.id,
    label: item.termName,
  }));

  const departmentOption = (departments ?? []).map((item) => ({
    value: item.id,
    label: item.name,
  }));

  const { mutate: mutateTerm, isPending: isTermPending } = useMutation({
    mutationFn: addTerm,
  });

  const { mutate: mutateCloseDate, isPending: isCloseDatePending } =
    useMutation({
      mutationFn: addCloseDate,
    });

  const convertDate = (date) => {
    if (!date) return null;

    return new DateObject({
      date,
      calendar: persian,
      locale: persian_fa,
    })
      .convert(gregorian, gregorian_en)
      .format("YYYY-MM-DDTHH:mm:ssZ");
  };

  const toggleTermModal = () => {
    setTermModal((prev) => !prev);
    if (termModal) resetTermForm();
  };

  const toggleCloseDateModal = () => {
    setCloseDateModal((prev) => !prev);
    if (closeDateModal) resetCloseDateForm();
  };

  const handleTerm = (values) => {
    const loading = toast.loading("درحال ذخیره تغییرات...");

    mutateTerm(
      {
        termName: values.termName,
        startDate: convertDate(values.startDate),
        endDate: convertDate(values.endDate),
        departmentId: values.departmentId,
      },
      {
        onSuccess: (response) => {
          toast.dismiss(loading);
          toast.success(response?.data?.message || "ترم با موفقیت اضافه شد");
          queryClient.invalidateQueries({ queryKey: ["term"] });
          queryClient.invalidateQueries({ queryKey: ["allterm"] });
          toggleTermModal();
        },
        onError: (error) => {
          toast.dismiss(loading);
          toast.error(
            error?.response?.data?.message || error.message || "خطا در ذخیره",
          );
        },
      },
    );
  };

  const handleCloseDate = (values) => {
    const loading = toast.loading("درحال ثبت زمان...");

    mutateCloseDate(
      {
        termId: values.termId,
        startCloseDate: convertDate(values.startCloseDate),
        endCloseDate: convertDate(values.endCloseDate),
        closeReason: values.closeReason || "",
      },
      {
        onSuccess: (response) => {
          toast.dismiss(loading);
          toast.success(response?.data?.message || "زمان با موفقیت ثبت شد");
          toggleCloseDateModal();
        },
        onError: (error) => {
          toast.dismiss(loading);
          toast.error(
            error?.response?.data?.message ||
              error.message ||
              "خطا در ثبت زمان",
          );
        },
      },
    );
  };

  return (
    <div className="d-flex gap-1">
      <div dir="rtl">
        <Button
          id="add-term-btn"
          className="cursor-pointer"
          color="primary"
          onClick={toggleTermModal}
          style={{ width: "120px" }}
        >
          افزودن ترم
        </Button>

        <UncontrolledTooltip placement="top" target="add-term-btn">
          افزودن ترم جدید
        </UncontrolledTooltip>

        <Modal
          isOpen={termModal}
          toggle={toggleTermModal}
          className="modal-dialog-centered"
        >
          <ModalHeader toggle={toggleTermModal}>افزودن ترم</ModalHeader>

          <ModalBody>
            <Form id="term-form" onSubmit={handleTermSubmit(handleTerm)}>
              <div className="mb-2">
                <Label className="form-label" for="termName">
                  نام ترم
                </Label>
                <Controller
                  control={termControl}
                  name="termName"
                  render={({ field }) => (
                    <Input
                      {...field}
                      type="text"
                      id="termName"
                      invalid={!!termErrors.termName}
                    />
                  )}
                />
                {termErrors.termName && (
                  <FormFeedback>{termErrors.termName.message}</FormFeedback>
                )}
              </div>

              <div className="mb-2">
                <Label className="form-label" for="departmentId">
                  بخش
                </Label>
                <Controller
                  control={termControl}
                  name="departmentId"
                  render={({ field }) => (
                    <Select
                      isClearable={false}
                      name="departmentId"
                      options={departmentOption}
                      className="react-select"
                      classNamePrefix="select"
                      placeholder="بخش را انتخاب کنید"
                      value={
                        departmentOption.find(
                          (opt) => opt.value === field.value,
                        ) || null
                      }
                      onChange={(selected) =>
                        field.onChange(selected ? selected.value : null)
                      }
                    />
                  )}
                />
                {termErrors.departmentId && (
                  <div className="text-danger small mt-1">
                    {termErrors.departmentId.message}
                  </div>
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
                      control={termControl}
                      render={({ field }) => (
                        <PickerDefault
                          name="startDate"
                          id="startDate"
                          onDateChange={field.onChange}
                        />
                      )}
                    />
                    {termErrors.startDate && (
                      <div className="text-danger small">
                        {termErrors.startDate.message}
                      </div>
                    )}
                  </Col>

                  <Col md={6}>
                    <Label className="form-label" for="endDate">
                      تاریخ پایان
                    </Label>
                    <Controller
                      name="endDate"
                      control={termControl}
                      render={({ field }) => (
                        <PickerDefault
                          name="endDate"
                          id="endDate"
                          onDateChange={field.onChange}
                        />
                      )}
                    />
                    {termErrors.endDate && (
                      <div className="text-danger small">
                        {termErrors.endDate.message}
                      </div>
                    )}
                  </Col>
                </Row>
              </div>
            </Form>
          </ModalBody>

          <ModalFooter>
            <Button
              type="submit"
              color="primary"
              form="term-form"
              disabled={isTermPending}
            >
              {isTermPending ? "در حال ذخیره..." : "ذخیره تغییرات"}
            </Button>
          </ModalFooter>
        </Modal>
      </div>

      <div dir="rtl">
        <Button
          id="add-close-date-btn"
          className="cursor-pointer"
          color="primary"
          onClick={toggleCloseDateModal}
          style={{ width: "120px" }}
        >
          افزودن زمان
        </Button>

        <UncontrolledTooltip placement="top" target="add-close-date-btn">
          افزودن زمان بسته بودن
        </UncontrolledTooltip>

        <Modal
          isOpen={closeDateModal}
          toggle={toggleCloseDateModal}
          className="modal-dialog-centered"
        >
          <ModalHeader toggle={toggleCloseDateModal}>
            افزودن زمان بسته بودن
          </ModalHeader>

          <ModalBody>
            <Form
              id="close-date-form"
              onSubmit={handleCloseDateSubmit(handleCloseDate)}
            >
              <div className="mb-2">
                <Label className="form-label" for="termId">
                  ترم
                </Label>
                <Controller
                  control={closeDateControl}
                  name="termId"
                  render={({ field }) => (
                    <Select
                      isClearable={false}
                      name="termId"
                      options={termOption}
                      className="react-select"
                      classNamePrefix="select"
                      placeholder="ترم را انتخاب کنید"
                      value={
                        termOption.find((opt) => opt.value === field.value) ||
                        null
                      }
                      onChange={(selected) =>
                        field.onChange(selected ? selected.value : null)
                      }
                    />
                  )}
                />
                {closeDateErrors.termId && (
                  <div className="text-danger small mt-1">
                    {closeDateErrors.termId.message}
                  </div>
                )}
              </div>

              <div className="mb-2">
                <Row>
                  <Col md={6}>
                    <Label className="form-label" for="startCloseDate">
                      تاریخ شروع
                    </Label>
                    <Controller
                      name="startCloseDate"
                      control={closeDateControl}
                      render={({ field }) => (
                        <PickerDefault
                          name="startCloseDate"
                          id="startCloseDate"
                          onDateChange={field.onChange}
                        />
                      )}
                    />
                    {closeDateErrors.startCloseDate && (
                      <div className="text-danger small">
                        {closeDateErrors.startCloseDate.message}
                      </div>
                    )}
                  </Col>

                  <Col md={6}>
                    <Label className="form-label" for="endCloseDate">
                      تاریخ پایان
                    </Label>
                    <Controller
                      name="endCloseDate"
                      control={closeDateControl}
                      render={({ field }) => (
                        <PickerDefault
                          name="endCloseDate"
                          id="endCloseDate"
                          onDateChange={field.onChange}
                        />
                      )}
                    />
                    {closeDateErrors.endCloseDate && (
                      <div className="text-danger small">
                        {closeDateErrors.endCloseDate.message}
                      </div>
                    )}
                  </Col>
                </Row>
              </div>

              <div className="mb-2">
                <Label className="form-label" for="closeReason">
                  دلیل بسته بودن
                </Label>
                <Controller
                  control={closeDateControl}
                  name="closeReason"
                  render={({ field }) => (
                    <Input {...field} type="text" id="closeReason" />
                  )}
                />
                {closeDateErrors.closeReason && (
                  <FormFeedback>
                    {closeDateErrors.closeReason.message}
                  </FormFeedback>
                )}
              </div>
            </Form>
          </ModalBody>

          <ModalFooter>
            <Button
              type="submit"
              color="primary"
              form="close-date-form"
              disabled={isCloseDatePending}
            >
              {isCloseDatePending ? "در حال ذخیره..." : "ذخیره تغییرات"}
            </Button>
          </ModalFooter>
        </Modal>
      </div>
    </div>
  );
};

export default AddTerm;
