
import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  EditorState,
  ContentState,
  convertToRaw,
} from "draft-js";

import Wizard from "@components/wizard";
import BasicInfo from "@components/newsManagement/addNews/steps/BasicInfo";
import EditNewsContent from "./steps/EditNewsContent";
import EditNewsCover from "./steps/EditNewsCover";
import EditNewsPreview from "./steps/EditNewsPreview";

import {
  Button,
  Spinner,
  Alert,
} from "reactstrap";

import { getNews, updateNews } from "../../../services/newsService";

const EditNews = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const ref = useRef(null);
  const [stepper, setStepper] = useState(null);

  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    googleTitle: "",
    googleDescribe: "",
    keywords: "",
    miniDescribe: "",
    isShow: false,
    category: null,
  });

  const [content, setContent] = useState(() =>
    EditorState.createEmpty()
  );

  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchNews = async () => {
      try {
        setLoading(true);
        setError("");

        const firstResponse = await getNews(1, 100, "");
        const firstPageNews = firstResponse.data.news || [];
        const totalCount = firstResponse.data.totalCount || 0;
        const totalPages = Math.ceil(totalCount / 100);

        const remainingRequests = [];

        for (let page = 2; page <= totalPages; page++) {
          remainingRequests.push(getNews(page, 100, ""));
        }

        const remainingResponses = await Promise.all(remainingRequests);

        const allNews = [
          ...firstPageNews,
          ...remainingResponses.flatMap(
            (response) => response.data.news || []
          ),
        ];

        const selectedNews = allNews.find(
          (item) => item.id === id
        );

        if (!selectedNews) {
          throw new Error("خبر موردنظر پیدا نشد.");
        }

        if (!isMounted) return;

        setNews(selectedNews);

        setFormData({
          title: selectedNews.title || "",
          googleTitle: selectedNews.googleTitle || "",
          googleDescribe: selectedNews.googleDescribe || "",
          keywords: selectedNews.keyword || "",
          miniDescribe: selectedNews.miniDescribe || "",
          isShow: Boolean(selectedNews.isSlider),
          category: selectedNews.newsCatregoryId
            ? {
                value: selectedNews.newsCatregoryId,
                label: selectedNews.newsCatregoryName || "",
              }
            : null,
        });

        let editorText = "";

        try {
          const parsedContent = JSON.parse(
            selectedNews.describe || ""
          );

          if (Array.isArray(parsedContent.blocks)) {
            editorText = parsedContent.blocks
              .map((block) => block.data?.text || "")
              .join("\n");
          } else {
            editorText = selectedNews.describe || "";
          }
        } catch {
          editorText = selectedNews.describe || "";
        }

        setContent(
          EditorState.createWithContent(
            ContentState.createFromText(editorText)
          )
        );

        setImagePreview(
          selectedNews.currentImageAddressTumb ||
          selectedNews.currentImageAddress ||
          ""
        );
      } catch (err) {
        if (isMounted) {
          setError(
            err.response?.data?.message ||
            err.message ||
            "دریافت اطلاعات خبر با خطا مواجه شد."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchNews();

    return () => {
      isMounted = false;
    };
  }, [id]);

  useEffect(() => {
    if (!selectedImage) return;

    const imageUrl = URL.createObjectURL(selectedImage);
    setImagePreview(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [selectedImage]);

  const handleSubmit = async () => {
    if (saving || !news) return;

    try {
      setSaving(true);
      setMessage("");
      setError("");

      if (!formData.category?.value) {
        throw new Error("لطفاً دسته‌بندی خبر را انتخاب کنید.");
      }

      if (!content.getCurrentContent().hasText()) {
        throw new Error("لطفاً متن خبر را وارد کنید.");
      }

      const data = new FormData();

      data.append("Id", news.id);
      data.append("Title", formData.title);
      data.append("GoogleTitle", formData.googleTitle);
      data.append("GoogleDescribe", formData.googleDescribe);
      data.append("MiniDescribe", formData.miniDescribe);

      const rawContent = convertToRaw(
        content.getCurrentContent()
      );

      const editorJsContent = {
        time: Date.now(),
        blocks: rawContent.blocks.map((block) => ({
          id: block.key,
          type: "paragraph",
          data: {
            text: block.text,
          },
        })),
        version: "2.31.7",
      };

      data.append("Describe", JSON.stringify(editorJsContent));

      data.append("Keyword", formData.keywords);
      data.append("IsSlider", String(formData.isShow));
      data.append("NewsCatregoryId", formData.category.value);
      data.append("Active", String(news.active ?? true));

      data.append(
        "CurrentImageAddress",
        news.currentImageAddress || ""
      );

      data.append(
        "CurrentImageAddressTumb",
        news.currentImageAddressTumb || ""
      );

      if (
        news.slideNumber !== undefined &&
        news.slideNumber !== null
      ) {
        data.append("SlideNumber", String(news.slideNumber));
      }

      if (selectedImage) {
        const imageFile = Array.isArray(selectedImage)
          ? selectedImage[0]
          : selectedImage;

        if (imageFile instanceof File) {
          data.append("Image", imageFile);
        }
      }

      const response = await updateNews(data);

      if (response.data?.success) {
        setMessage(
          response.data.message || "تغییرات خبر با موفقیت ذخیره شد."
        );
      } else {
        throw new Error(
          response.data?.message || "ذخیره تغییرات انجام نشد."
        );
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "خطا در ویرایش خبر"
      );
    } finally {
      setSaving(false);
    }
  };

  const steps = [
    {
      id: "basic-info",
      title: "اطلاعات پایه",
      subtitle: "ویرایش اطلاعات اصلی خبر",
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
      title: "محتوای خبر",
      subtitle: "ویرایش متن خبر",
      content: (
        <EditNewsContent
          stepper={stepper}
          content={content}
          setContent={setContent}
        />
      ),
    },
    {
      id: "news-cover",
      title: "تصویر خبر",
      subtitle: "ویرایش تصویر کاور",
      content: (
        <EditNewsCover
          stepper={stepper}
          selectedImage={selectedImage}
          setSelectedImage={setSelectedImage}
          imagePreview={imagePreview}
        />
      ),
    },
    {
      id: "preview",
      title: "پیش‌نمایش",
      subtitle: "بررسی و ذخیره تغییرات",
      content: (
        <EditNewsPreview
          stepper={stepper}
          formData={formData}
          content={content}
          imagePreview={imagePreview}
          onSubmit={handleSubmit}
          saving={saving}
          message={message}
          error={error}
        />
      ),
    },
  ];

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center p-5">
        <Spinner color="primary" />
      </div>
    );
  }

  if (error && !news) {
    return (
      <div className="content-body">
        <Alert color="danger">{error}</Alert>

        <Button
          color="secondary"
          onClick={() => navigate(-1)}
        >
          بازگشت
        </Button>
      </div>
    );
  }

  return (
    <div className="content-body">
      <div className="mb-2 d-flex justify-content-between align-items-center">
        <div>
          <h3>ویرایش خبر</h3>
          <p>اطلاعات خبر را ویرایش و ذخیره کنید.</p>
        </div>

        <Button
          color="secondary"
          outline
          onClick={() => navigate(-1)}
        >
          بازگشت
        </Button>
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

export default EditNews;
