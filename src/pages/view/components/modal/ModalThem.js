import { useState, useEffect } from "react";

import {
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Col,
  Label,
} from "reactstrap";

import Select from "react-select";
import { selectThemeColors } from "@utils";

import UseGEtCourse from "../../../../core/hooks/course/UseGetCourse";
import { useMutation, useQuery } from "@tanstack/react-query";

import { activeCourse, updateCourseStatus } from "../../../../core/Put";

import { getAllTech, getStatus } from "../../../../core/Get";

import { postTech } from "../../../../core/Post";
import toast from "react-hot-toast";

import { analyzeCourse } from "./CourseAnalyzer";

const ModalTheme = ({ courseId }) => {
  const { data: techData } = useQuery({
    queryKey: ["tech"],
    queryFn: getAllTech,
  });
  const { data } = UseGEtCourse(courseId);
  const response2 = data ?? [];
  const { data: statusData } = useQuery({
    queryKey: ["status"],
    queryFn: getStatus,
  });

  const { data: Courses, refetch } = UseGEtCourse();

  const response = Courses ?? {};

  const allTech = techData ?? [];
  const allStatus = statusData ?? [];

  const newStatus = allStatus.map((value) => ({
    value: value.id,
    label: value.statusName,
  }));

  const techOption = allTech.map((value) => ({
    value: value.id,
    label: value.techName,
  }));

  const [modal, setModal] = useState(null);
  const [isActive, setIsActive] = useState(null);
  const [fixedValue, setFixedValue] = useState([]);
  const [statusValue, setStatusValue] = useState(null);

  const [analysis, setAnalysis] = useState("");
  const [analysisLoading, setAnalysisLoading] = useState(false);
  const [analysisError, setAnalysisError] = useState("");

  useEffect(() => {
    if (Courses) {
      setIsActive(response.isActive ?? response.active ?? null);
      setFixedValue(response.courseTeches ?? []);

      setStatusValue(
        response.courseStatusName
          ? {
              value: response.courseStatusId,
              label: response.courseStatusName,
            }
          : null,
      );
    }
  }, [Courses]);

  const handleAnalyze = async () => {
    if (analysisLoading) return;

    if (!data) {
      setAnalysisError("اطلاعات دوره هنوز بارگذاری نشده است.");
      return;
    }

    setAnalysisLoading(true);
    setAnalysis("");
    setAnalysisError("");

    try {
      const result = await analyzeCourse({
        title: response2.title,
        description: response2.describe,
      });

      setAnalysis(result);
    } catch (error) {
      console.error("Course analysis error:", error);

      setAnalysisError(
        error.message || "خطا در تحلیل دوره. لطفاً دوباره تلاش کنید.",
      );
    } finally {
      setAnalysisLoading(false);
    }
  };

  const { mutate: mutateStatus, isPending } = useMutation({
    mutationKey: ["courseStatus"],
    mutationFn: updateCourseStatus,
  });

  const { mutate } = useMutation({
    mutationKey: ["activeCourse"],
    mutationFn: activeCourse,
  });

  const { mutate: mutateTech } = useMutation({
    mutationKey: ["courseTech"],
    mutationFn: () => postTech(courseId),
  });

  const ModalConfig = [
    {
      id: 1,
      title: "ویرایش",
      modalColor: "modal-primary",
      btnColor: "primary",
      modal: true,
    },
    {
      id: 2,
      title: `${isActive ? "غیرفعال" : "فعال"}`,
      modalColor: "modal-danger",
      btnColor: `${isActive ? "danger" : "success"}`,
      modal: false,
    },
    {
      id: 3,
      title: "تکنولوژی و دسته بندی",
      modalColor: "modal-info",
      btnColor: "info",
      modal: true,
      multi: true,
      options: techOption,
    },
    {
      id: 4,
      title: "وضعیت دوره",
      modalColor: "modal-warning",
      btnColor: "warning",
      modal: true,
      multi: false,
      options: newStatus,
      placeholder: response.statusName,
    },
    {
      id: 5,
      title: "تحلیل توسط هوش مصنوعی",
      modalColor: "modal-success",
      btnColor: "success",
      modal: true,
    },
  ];

  const toggleModal = (id) => {
    setModal((prev) => (prev === id ? null : id));
  };

  const ActiveCourse = () => {
    const nextActive = !response.active;

    mutate(
      {
        active: nextActive,
        id: courseId,
      },
      {
        onSuccess: () => {
          setIsActive(nextActive);
          refetch();
          toast.success("وضعیت دوره تغییر کرد");
        },
        onError: () => {
          toast.error("تغییر وضعیت دوره انجام نشد");
        },
      },
    );
  };

  const updateStatus = () => {
    if (!statusValue?.value) {
      toast.error("لطفاً وضعیت دوره را انتخاب کنید");
      return;
    }

    const loading = toast.loading("در حال تغییر وضعیت دوره");

    mutateStatus(
      {
        CourseId: courseId,
        StatusId: statusValue.value,
      },
      {
        onSuccess: (result) => {
          toast.dismiss(loading);
          toast.success(result.data.message);
          refetch();
        },
        onError: (error) => {
          toast.dismiss(loading);
          toast.error(error.response?.data?.message || "خطا در تغییر وضعیت");
        },
      },
    );
  };

  const addCourseTech = () => {
    const loading = toast.loading("در حال تغییر تکنولوژی دوره");

    mutateTech(
      { techId: fixedValue },
      {
        onSuccess: (result) => {
          toast.dismiss(loading);
          toast.success(result.data.message);
          refetch();
        },
        onError: (error) => {
          toast.dismiss(loading);
          toast.error(error.response?.data?.message || "خطا در تغییر تکنولوژی");
        },
      },
    );
  };

  const orderOptions = (values) => {
    if (!values) return [];

    return values
      .filter((value) => value.isFixed)
      .concat(values.filter((value) => !value.isFixed));
  };

  const styles = {
    multiValue: (base, state) =>
      state.data.isFixed ? { ...base, opacity: "0.5" } : base,

    multiValueLabel: (base, state) =>
      state.data.isFixed
        ? { ...base, color: "#626262", paddingRight: 6 }
        : base,

    multiValueRemove: (base, state) =>
      state.data.isFixed ? { ...base, display: "none" } : base,
  };

  const fixedOnChange = (value, { action, removedValue }) => {
    switch (action) {
      case "remove-value":
      case "pop-value":
        if (removedValue.isFixed) return;
        break;

      case "clear":
        value = techOption.filter((item) => item.isFixed);
        break;

      default:
        break;
    }

    setFixedValue(orderOptions(value || []));
  };

  const renderModal = ModalConfig.map((item) => (
    <div className={`w-100 theme-${item.modalColor}`} key={item.id}>
      <Button
        className={`w-100 text-white bg-${item.btnColor}`}
        color={item.btnColor}
        outline
        onClick={() => {
          if (item.id === 2) {
            ActiveCourse();
            return;
          }

          if (item.id === 5) {
            setModal(5);

            if (!analysis && !analysisLoading) {
              handleAnalyze();
            }

            return;
          }

          toggleModal(item.id);
        }}
      >
        {item.title}
      </Button>

      <Modal
        isOpen={modal === item.id}
        toggle={() => toggleModal(item.id)}
        className="modal-dialog-centered"
        key={`modal-${item.id}`}
      >
        <ModalHeader toggle={() => setModal(null)}>
          {response2.title}
        </ModalHeader>

        <ModalBody>
          {item.id === 5 ? (
            <div>
              {analysisLoading && (
                <div className="text-center p-3">
                  <div
                    className="spinner-border text-success mb-2"
                    role="status"
                  />

                  <p className="mb-0">هوش مصنوعی در حال تحلیل دوره است...</p>
                </div>
              )}

              {analysisError && (
                <div className="alert alert-danger">
                  {analysisError}
                  <Button
                    color="link"
                    onClick={handleAnalyze}
                    disabled={analysisLoading}
                  >
                    تلاش مجدد
                  </Button>
                </div>
              )}

              {analysis && (
                <div
                  className="border rounded p-2 mt-2"
                  style={{
                    whiteSpace: "pre-wrap",
                    lineHeight: "2",
                    direction: "rtl",
                    textAlign: "right",
                  }}
                >
                  {analysis}
                </div>
              )}
            </div>
          ) : (
            <Col className="mb-1" sm="12">
              <Label className="form-label">{item.title}</Label>

              <Select
                isClearable={false}
                value={item.id === 3 ? fixedValue : statusValue}
                styles={styles}
                isMulti={item.multi}
                onChange={item.id === 3 ? fixedOnChange : setStatusValue}
                theme={selectThemeColors}
                name="colors"
                className="react-select"
                classNamePrefix="select"
                options={item.options}
                placeholder={item.placeholder}
              />
            </Col>
          )}
        </ModalBody>

        <ModalFooter>
          {item.id === 5 ? (
            <Button color="secondary" onClick={() => setModal(null)}>
              بستن
            </Button>
          ) : (
            <Button
              type="button"
              color="primary"
              disabled={isPending}
              onClick={() => {
                if (item.id === 4) {
                  updateStatus();
                }

                if (item.id === 3) {
                  addCourseTech();
                }

                setModal(null);
              }}
            >
              ذخیره تغییرات
            </Button>
          )}
        </ModalFooter>
      </Modal>
    </div>
  ));

  return <div className="demo-inline-spacing flex-column">{renderModal}</div>;
};

export default ModalTheme;
