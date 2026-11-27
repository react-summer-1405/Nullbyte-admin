
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

import {
  Clock,
  MessageSquare,
  Eye,
  Calendar,
  User,
  Edit,
  Power,
} from "react-feather";

import getNewsDetails, {
  activeDeactiveNews,
} from "../../../services/newsDetailsService";

import NewsLikesChart from "@components/newsManagement/newsDetails/NewsLikesChart";
import NewsContent from "@components/newsManagement/newsDetails/NewsContent";

const NewsDetails = () => {
  const { id } = useParams();

  const [news, setNews] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const [isChangingStatus, setIsChangingStatus] = useState(false);
  const [statusError, setStatusError] = useState("");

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

  const statCards = [
    {
      title: "تعداد بازدید",
      value: (
        news.currentView ??
        news._count?.newsView ??
        0
      ).toLocaleString("fa-IR"),
      icon: Eye,
      color: "info",
    },
    {
      title: "نظرات ثبت شده",
      value: (
        news.commentsCount ??
        news._count?.newsComment ??
        0
      ).toLocaleString("fa-IR"),
      icon: MessageSquare,
      color: "warning",
    },  
    {
      title: "زمان مطالعه",
      value: "۲ دقیقه",
      icon: Clock,
      color: "primary",
    },


  ];

  return (
    <div className="container-fluid" dir="rtl">
      <div className="row">
        <div className="col-12 col-lg-4">
          <div className="card ">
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
                  <span className="text-muted">
                   
                  </span>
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
                      <p className="m-0 fw-bold fs-4 text-dark dark:text-white">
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
                      <p className="m-0 fw-bold fs-4 text-dark dark:text-white">
                        تاریخ ثبت
                      </p>

                      <p className=" small fw-medium">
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
                        : "btn-success text-white "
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
          <div className="row g-3">
            {statCards.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  className="col-12 col-sm-4"
                  key={item.title}
                >
                  <div className="card mb-0 p-2">
                    <div
                      className="card-body d-flex flex-column align-items-center justify-content-center"
                      style={{ height: "104px" }}
                    >
                      <div
                        className={`avatar bg-${item.color} bg-opacity-10 text-${item.color} mb-2`}
                      >
                        <span className="avatar-content">
                          <Icon size={17} />
                        </span>
                      </div>

                      <p className="mb-1 fw-bold fs-4 text-dark dark:text-white">
                        {item.value}
                      </p>

                      <p className="text-muted large mb-0">
                        {item.title}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4">
            <NewsLikesChart
              likes={
                news.currentLikeCount ??
                news._count?.newsLike ??
                0
              }
              dislikes={
                news.currentDissLikeCount ??
                news._count?.newsDissLike ??
                0
              }
            />
          </div>

          <div className="row mt-2">
            <div className="col-12">
              <NewsContent describe={news.describe} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsDetails;
