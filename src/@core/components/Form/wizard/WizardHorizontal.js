// ** React Imports
import { useRef, useState } from "react";

// ** Custom Components
import Wizard from "@components/wizard";

// ** Steps
import CourseCreationStep2 from "./steps-with-validation/CourseCreationStep2";
import CourseCreationStep1 from "./steps-with-validation/CourseCreationStep1";
import CourseCreationStep3 from "./steps-with-validation/CourseCreationSte3";
import CourseCreationStep4 from "./steps-with-validation/CourseCreationStep4";
import CourseCreationStep5 from "./steps-with-validation/CourseCreationStep5";

const WizardHorizontal = () => {
  // ** Ref
  const ref = useRef(null);

  // ** State
  const [stepper, setStepper] = useState(null);

  const steps = [
    {
      id: "cration-step1",
      title: "اضافه کردن اطلاعات دوره",
      subtitle: "اطلاعات پایه دوره را وارد کنید.",
      content: <CourseCreationStep1 stepper={stepper} />,
    },
    {
      id: "personal-info",
      title: "اضافه کردن جزئیات دوره",
      subtitle: "جزئیات و تنظیمات دوره را  وارد کنید",
      content: <CourseCreationStep2 stepper={stepper} />,
    },
    {
      id: "step-address",
      title: "اطلاعات سئو دوره",
      subtitle: "اطلاعات سئو و تصاویر دوره را وارد کنید",
      content: <CourseCreationStep3 stepper={stepper} />,
    },
    {
      id: "step-texh",
      title: "تکنولوژی و دسته بندی",
      subtitle: "تکنولوژی و دسته بندی دوره را انتخاب کنید",
      content: <CourseCreationStep4 stepper={stepper} />,
    },
    {
      id: "social-links",
      title: "بررسی و ثبت دوره",
      subtitle:
        "اطلاعات وارد شده را بررسی کنید و در صورت تائید دوره را ثبت کنید",
      content: <CourseCreationStep5 stepper={stepper} />,
    },
  ];

  return (
    <div className="horizontal-wizard">
      <Wizard instance={(el) => setStepper(el)} ref={ref} steps={steps} />
    </div>
  );
};

export default WizardHorizontal;
