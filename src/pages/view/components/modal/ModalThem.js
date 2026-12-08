// ** React Imports
import { useState, useEffect } from "react";

// ** Reactstrap Imports
import {
  Button,
  Modal,
  ModalHeader,
  Col,
  Label,
  ModalBody,
  ModalFooter,
} from "reactstrap";
import Select, { components } from "react-select";
import { selectThemeColors } from "@utils";
import UseGEtCourse from "../../../../core/hooks/course/UseGetCourse";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { activeCourse, updateCourseStatus } from "../../../../core/Put";
import { FastForward } from "react-feather";
import { getAllTech, getCourseComment, getStatus } from "../../../../core/Get";
import { postTech } from "../../../../core/Post";
import toast from "react-hot-toast";
import { use } from "react";

const ModalTheme = ({ courseId }) => {
  const useTech = () => {
    return useQuery({
      queryKey: ["tech"],
      queryFn: getAllTech,
    });
  };
  const useStatus = () => {
    return useQuery({
      queryKey: ["status"],
      queryFn: getStatus,
    });
  };

  const { mutate: mutateStatus, isPending } = useMutation({
    mutationKey: ["courseStatus"],
    mutationFn: updateCourseStatus,
  });
  const { data: status } = useStatus();
  const { data: Courses, refetch } = UseGEtCourse();
  const response = Courses ?? [];
  const { data } = useTech();
  const allTech = data ?? [];

  const allStatus = status ?? [];
  const newStatus = allStatus.map((value) => {
    return { value: value.id, label: value.statusName };
  });
  const techOption = allTech.map((value) => {
    return { value: value.id, label: value.techName };
  });

  const [isActive, setisActive] = useState(null);
  const [fixedValue, setFixedValue] = useState();

  useEffect(() => {
    if (response) {
      setisActive(response.isActive);
      setFixedValue(response.courseTeches);
    }
  }, [Courses]);

  const ModalConfig = [
    {
      id: 1,
      title: "ویرایش",
      modalColor: "modal-primary",
      btnColor: "primary",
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
      firstValue: response.courseTeches,
    },
    {
      id: 4,
      title: "وضعیت دوره",
      modalColor: "modal-warning",
      btnColor: "warning",
      modal: true,
      multi: false,
      options: newStatus,
      firstValue: response.statusName,
      placeholder: response.statusName,
    },
    {
      id: 5,
      title: "تحلیل توسط هوش مصنوعی",
      modalColor: "modal-success",
      btnColor: "success",
    },
  ];
  const { mutate } = useMutation({
    mutationKey: ["activeCourse"],
    mutationFn: activeCourse,
  });

  const { mutate: mutateTech } = useMutation({
    mutationKey: ["courseTech"],
    mutationFn: () => postTech(courseId),
  });
  const queryClient = useQueryClient();
  var colorOptions = null;

  const ActiveCourse = () => {
    if (!response.active) {
      mutate(
        { active: true, id: courseId },
        {
          onSuccess: () => {
            setValue(active);
          },
        },
      );
      setisActive(true);
    } else {
      mutate({ active: false, id: courseId });
      setisActive(false);
    }
  };

  const updateStatus = () => {
    const loading = toast.loading("درحال تغیر وضعیت دوره");
    mutateStatus(
      {
        CourseId: courseId,
        StatusId: statusValue.value,
      },
      {
        onSuccess: (response) => {
          toast.dismiss(loading);
          toast.success(response.data.message);
          refetch();
        },
        onError: (error) => {
          toast.dismiss(loading);
          toast.error(error.response.data.message);
        },
      },
    );
  };

  const addCourseTech = () => {
    const loading = toast.loading("درحال تغییر تکنولوژی دوره");
    mutateTech(
      { techId: fixedValue.value },
      {
        onSuccess: (response) => {
          toast.dismiss(loading);
          toast.success(response.data.message);
          refetch();
        },
        onError: (error) => {
          toast.dismiss(loading);
          toast.error(error.response.data.message);
        },
      },
    );
  };
  // ** State
  const [modal, setModal] = useState(null);
  const [statusValue, setStatusValue] = useState(response.courseStatusName);
  const setValue = (value) => {
    setStatusValue(value);
  };

  const orderOptions = (values) => {
    if (values.length > 0)
      return values
        .filter((v) => v.isFixed)
        .concat(values.filter((v) => !v.isFixed));
  };
  const styles = {
    multiValue: (base, state) => {
      return state.data.isFixed ? { ...base, opacity: "0.5" } : base;
    },
    multiValueLabel: (base, state) => {
      return state.data.isFixed
        ? { ...base, color: "#626262", paddingRight: 6 }
        : base;
    },
    multiValueRemove: (base, state) => {
      return state.data.isFixed ? { ...base, display: "none" } : base;
    },
  };
  console.log("statusVAlue", statusValue);
  const toggleModal = (id) => {
    if (id == "2") {
      ActiveCourse();
    }
    if (id == "3") {
      colorOptions = ModalConfig[2].options;
      console.log("fixedValue", fixedValue);
    }
    if (id == "4") {
    }
    if (modal !== id) {
      setModal(id);
    } else if (item.modal) {
      toggleModal(item.id);
    }
  };
  const fixedOnChange = (value, { action, removedValue }) => {
    switch (action) {
      case "remove-value":
      case "pop-value":
        if (removedValue.isFixed) {
          return;
        }
        break;
      case "clear":
        value = colorOptions.filter((v) => v.isFixed);
        break;
      default:
        break;
    }

    value = orderOptions(value);
    setFixedValue(value);
  };

  const renderModal = ModalConfig.map((item) => {
    return (
      <div className={` w-100 theme-${item.modalColor}`} key={item.id}>
        <Button
          className={`w-100 text-white bg-${item.btnColor}`}
          color={item.btnColor}
          onClick={item.modal ? () => toggleModal(item.id) : ActiveCourse}
          key={item.title}
          outline
        >
          {item.title}
        </Button>
        <Modal
          isOpen={modal === item.id}
          toggle={() => toggleModal(item.id)}
          className="modal-dialog-centered"
          key={item.id}
        >
          <ModalHeader toggle={() => toggleModal(item.id)}>
            {item.title}
          </ModalHeader>
          <ModalBody>
            <Col className="mb-1  " sm="12">
              <Label className="form-label"> {item.title} </Label>
              <Select
                isClearable={false}
                value={item.id === 3 ? fixedValue : statusValue}
                styles={styles}
                isMulti={item.multi}
                onChange={item.id == "3" ? fixedOnChange : setValue}
                theme={selectThemeColors}
                name="colors"
                className="react-select  "
                classNamePrefix="select"
                options={item.options}
                placeholder={item.placeholder}
              />
            </Col>
          </ModalBody>
          <ModalFooter>
            <Button
              type="submit"
              color={"primary"}
              onClick={() => {
                {
                  isPending ? toggleModal(item.id) : toggleModal(!item.id);
                }
                if (item.id === 4) {
                  updateStatus();
                }
                if (item.id === 3) {
                  addCourseTech();
                }
              }}
            >
              ذخیره تغییرات
            </Button>
          </ModalFooter>
        </Modal>
      </div>
    );
  });

  return <div className="demo-inline-spacing  flex-column">{renderModal}</div>;
};
export default ModalTheme;
