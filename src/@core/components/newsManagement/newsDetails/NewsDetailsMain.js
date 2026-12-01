
import { Clock, MessageSquare, Eye } from "react-feather";
import { Card, CardBody } from "reactstrap";
import { useSkin } from "@hooks/useSkin";

import NewsLikesChart from "./NewsLikesChart";
import NewsContent from "./NewsContent";

const NewsDetailsMain = ({ news }) => {
  const { skin } = useSkin();

  const cardStyle = {
    backgroundColor: skin === "dark" ? "#283046" : "#fff",
    color: skin === "dark" ? "#d0d2d6" : "#6e6b7b",
  };

  const statCards = [
    {
      title: "تعداد بازدید",
      value: Number(
        news.currentView ?? news._count?.newsView ?? 0
      ).toLocaleString("fa-IR"),
      icon: Eye,
      color: "info",
    },
    {
      title: "نظرات ثبت شده",
      value: Number(
        news.commentsCount ?? news._count?.newsComment ?? 0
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
    <div>
      <div className="row g-3">
        {statCards.map((item) => {
          const Icon = item.icon;

          return (
            <div className="col-12 col-sm-4" key={item.title}>
              <div style={cardStyle} className="card mb-0 p-2">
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

      <Card style={cardStyle} className="mt-4">
        <CardBody>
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
        </CardBody>
      </Card>

      <div className="row mt-2">
        <div className="col-12">
          <NewsContent describe={news.describe} />
        </div>
      </div>
    </div>
  );
};

export default NewsDetailsMain;
