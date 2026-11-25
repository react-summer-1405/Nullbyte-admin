
import { useRef, useState } from "react";
import { EditorState } from "draft-js";

import Wizard from "@components/wizard";

import BasicInfo from "./steps/BasicInfo";
import NewsContent from "./steps/NewsContent";
import NewsCover from "./steps/NewsCover";
import NewsPreview from "./steps/NewsPreview";

const AddNews = () => {
  const ref = useRef(null);
  const [stepper, setStepper] = useState(null);

  const initialFormData = {
    title: "",
    googleTitle: "",
    googleDescribe: "",
    keywords: "",
    miniDescribe: "",
    describe: "",
    isShow: false,
    category: null,
  };

  const [formData, setFormData] = useState(initialFormData);
  const [content, setContent] = useState(() =>
    EditorState.createEmpty()
  );
  const [selectedImage, setSelectedImage] = useState(null);

  const resetForm = () => {
    setFormData({ ...initialFormData });
    setContent(EditorState.createEmpty());
    setSelectedImage(null);

    if (stepper) {
      stepper.to(1);
    }
  };

  const steps = [
    {
      id: "basic-info",
      title: "اطلاعات پایه",
      subtitle: "اطلاعات اصلی مقاله",
      content: (
        <BasicInfo
          stepper={stepper}
          formData={formData}
          setFormData={setFormData}
        />
      ),
    },
    {
      id: "news-content",
      title: "محتوای مقاله",
      subtitle: "متن مقاله",
      content: (
        <NewsContent
          stepper={stepper}
          content={content}
          setContent={setContent}
        />
      ),
    },
    {
      id: "news-cover",
      title: "کاور مقاله",
      subtitle: "تصویر مقاله",
      content: (
        <NewsCover
          stepper={stepper}
          selectedImage={selectedImage}
          setSelectedImage={setSelectedImage}
        />
      ),
    },
    {
      id: "preview",
      title: "پیش‌نمایش",
      subtitle: "بررسی نهایی مقاله",
      content: (
        <NewsPreview
          stepper={stepper}
          formData={formData}
          content={content}
          selectedImage={selectedImage}
          resetForm={resetForm}
        />
      ),
    },
  ];

  return (
    <div className="content-body">
      <div className="mb-2">
        <h3>افزودن مقاله جدید</h3>
        <p>اطلاعات مقاله جدید را در مراحل زیر وارد کنید.</p>
      </div>

      <Wizard
        type="horizontal"
        ref={ref}
        instance={(el) => setStepper(el)}
        steps={steps}
      />
    </div>
  );
};

export default AddNews;
