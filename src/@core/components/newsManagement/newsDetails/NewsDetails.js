
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useSkin } from "@hooks/useSkin";
import { Calendar, User, Edit, FileText, MessageSquare } from "react-feather";

import getNewsDetails, {
  activeDeactiveNews,
} from "../../../services/newsDetailsService";

import NewsDetailsMain from "@components/newsManagement/newsDetails/NewsDetailsMain";
import NewsComments from "@components/newsManagement/newsDetails/NewsComments";

const NewsDetails = () => {
  const { id } = useParams();
  const { skin } = useSkin();

  const [news, setNews] = useState(null);
  const [activeTab, setActiveTab] = useState("details");
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [isChangingStatus, setIsChangingStatus] = useState(false);
  const [statusError, setStatusError] = useState("");

  const cardStyle = {
    backgroundColor: skin === "dark" ? "#283046" : "#fff",
    color: skin === "dark" ? "#d0d2d6" : "#6e6b7b",
  };

  useEffect(() => {
    let isMounted = true;

    const fetchNews = async () => {
      try {
        setIsLoading(true);
        setIsError(false);

        const response = await getNewsDetails(id);

        if (isMounted) {
          setNews(response.detailsNewsDto);
        }
      } catch (error) {
        console.error(
          "خطا در دریافت اطلاعات خبر:",
          error.response?.data || error.message
        );

        if (isMounted) {
          setIsError(true);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    if (id) {
      fetchNews();
    } else {
      setIsLoading(false);
    }

    return () => {
      isMounted = false;
    };
  }, [id]);

  const isNewsActive =
    news?.active === true ||
    news?.active === 1 ||
    news?.active === "true";

  const handleChangeStatus = async () => {
    if (!news || isChangingStatus) return;

    const newStatus = !isNewsActive;

    try {
      setIsChangingStatus(true);
      setStatusError("");

      await activeDeactiveNews(id, newStatus);

      setNews((prevNews) => ({
        ...prevNews,
        active: newStatus,
      }));
    } catch (error) {
      setStatusError(
        error.response?.data?.message ||
          "تغییر وضعیت خبر انجام نشد."
      );
    } finally {
      setIsChangingStatus(false);
    }
  };

  if (isLoading) {
    return (
      <div className="text-center p-3">
        در حال دریافت اطلاعات مقاله...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="alert alert-danger">
        خطا در دریافت اطلاعات مقاله
      </div>
    );
  }

  if (!news) {
    return (
      <div className="alert alert-warning">
        مقاله‌ای پیدا نشد.
      </div>
    );
  }

  const authorName =
    news.addUserFullName?.replace(/null/g, "").trim() ||
    "نامشخص";

  const newsDate = news.insertDate
    ? new Date(news.insertDate).toLocaleDateString("fa-IR")
    : "نامشخص";

  return (
    <div className="container-fluid" dir="rtl">
      <div className="row">
        <div className="col-12 col-lg-4">
          
          <div style={cardStyle} className="card">
            <div className="card-body">
              <div
                className="w-100 rounded overflow-hidden d-flex align-items-center justify-content-center bg-light"
                style={{ height: "200px" }}
              >
                {news.currentImageAddress ? (
                  <img
                    src={news.currentImageAddress}
                    alt={news.title}
                    className="w-100 h-100"
                    style={{ objectFit: "cover" }}
                  />
                ) : (
                  <span className="text-muted"></span>
                )}
              </div>

              <h5 className="mt-2 text-center">
                {news.title}
              </h5>

              <div className="text-center">
                <span
                  className={`badge ${
                    isNewsActive
                      ? "bg-success bg-opacity-10 text-success"
                      : "bg-danger bg-opacity-10 text-danger"
                  }`}
                >
                  {isNewsActive ? "فعال" : "غیرفعال"}
                </span>
              </div>

              <div className="row mt-1 g-2">
                <div className="col-6">
                  <div className="d-flex align-items-center gap-2">
                    <div className="avatar bg-primary bg-opacity-10 text-primary">
                      <span className="avatar-content">
                        <User size={17} />
                      </span>
                    </div>

                    <div>
                      <p className="m-0 fw-bold fs-5 text-dark dark:text-white">
                        نویسنده
                      </p>

                      <p className="mb-0 small fw-medium">
                        {authorName}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="col-6">
                  <div className="d-flex align-items-center gap-2">
                    <div className="avatar bg-primary bg-opacity-10 text-primary">
                      <span className="avatar-content">
                        <Calendar size={17} />
                      </span>
                    </div>

                    <div>
                      <p className="m-0 fw-bold fs-5 text-dark dark:text-white">
                        تاریخ ثبت
                      </p>

                      <p className="mb-0 small fw-medium">
                        {newsDate}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <h6 className="mt-2 mb-1 pb-2 border-bottom">
                توضیحات مقاله
              </h6>

              <p
                className="text-muted small mb-2"
                style={{
                  lineHeight: "2",
                  textAlign: "justify",
                }}
              >
                {news.miniDescribe ||
                  "توضیحی برای این مقاله ثبت نشده است."}
              </p>

              <div className="d-flex flex-column gap-2">
                <Link
                  to={`/EditNews/${id}`}
                  className="btn btn-primary d-flex align-items-center justify-content-center gap-1"
                >
                  <Edit size={14} />
                  ویرایش خبر
                </Link>

                <button
                  type="button"
                  onClick={handleChangeStatus}
                  disabled={isChangingStatus}
                  className={`btn d-flex align-items-center justify-content-center gap-1 ${
                    isNewsActive
                      ? "btn-outline-danger"
                      : "btn-success text-white"
                  }`}
                >
                  {isChangingStatus
                    ? "در حال تغییر وضعیت..."
                    : isNewsActive
                    ? "غیرفعال کردن خبر"
                    : "فعال کردن خبر"}
                </button>

                {statusError && (
                  <div className="alert alert-danger mb-0">
                    {statusError}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-8">
          <div>
            <div className="card-body">
              <div className="d-flex justify-content-start gap-2 mb-3">
                <button
                  type="button"
                  onClick={() => setActiveTab("details")}
                  className={`btn px-1 d-flex align-items-center gap-1 ${
                    activeTab === "details"
                      ? "btn-primary"
                      : "secondary"
                  }`}
                >
                  <FileText size={16} />
                  جزئیات مقاله
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("comments")}
                  className={`btn px-2 d-flex align-items-center gap-1 ${
                    activeTab === "comments"
                      ? "btn-primary"
                      : "secondary"
                  }`}
                >
                  <MessageSquare size={16} />
                  دیدگاه ها
                </button>
              </div>

              {activeTab === "comments" ? (
                <NewsComments newsId={id}/>
              ) : (
                <NewsDetailsMain news={news} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsDetails;
