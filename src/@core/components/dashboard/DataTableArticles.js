
import Avatar from "@components/avatar";
import { FileText, Eye } from "react-feather";

import {
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  Badge,
} from "reactstrap";

import { useSkin } from "@hooks/useSkin";
import useNews from "@src/@core/hooks/useNews";

const DataTableArticles = () => {
  const { skin } = useSkin();
  const isDark = skin === "dark";

  const {
    data: newsData,
    isLoading,
    isError,
  } = useNews(true);

  const cardColor = isDark ? "#283046" : "#ffffff";
  const textColor = isDark ? "#d0d2d6" : "#6e6b7b";
  const headerColor = isDark ? "#343d55" : "#f3f2f7";
  const borderColor = isDark ? "#3b4253" : "#ebe9f1";

  const articles = (newsData?.news ?? [])
    .filter((article) => !article.isDelete)
    .sort(
      (a, b) =>
        Number(b.currentView || 0) -
        Number(a.currentView || 0)
    )
    .slice(0, 5);

  const cellStyle = {
    backgroundColor: cardColor,
    color: textColor,
    borderColor,
    verticalAlign: "middle",
    padding: "12px 10px",
  };

  const headerStyle = {
    ...cellStyle,
    backgroundColor: headerColor,
    fontWeight: "bold",
    whiteSpace: "nowrap",
  };

  return (
    <Card
      className="h-100"
      style={{ backgroundColor: cardColor }}
    >
      <CardHeader>
        <CardTitle tag="h4" className="mb-0">
          پربازدیدترین مقالات
        </CardTitle>
      </CardHeader>

      <CardBody className="p-0">
        {isLoading ? (
          <div className="d-flex justify-content-center p-3">
            در حال دریافت اطلاعات...
          </div>
        ) : isError ? (
          <div className="d-flex justify-content-center p-3">
            دریافت مقالات با خطا مواجه شد.
          </div>
        ) : articles.length === 0 ? (
          <div className="d-flex justify-content-center p-3">
            مقاله‌ای برای نمایش وجود ندارد.
          </div>
        ) : (
          <div className="table-responsive">
            <table
              className="table w-100 mb-0 align-middle"
              style={{
                tableLayout: "fixed",
                borderCollapse: "collapse",
                "--bs-table-bg": cardColor,
                "--bs-table-color": textColor,
                "--bs-table-border-color": borderColor,
                "--bs-table-striped-bg": cardColor,
                "--bs-table-hover-bg": headerColor,
              }}
            >
              <thead>
                <tr>
                  <th style={{ ...headerStyle, width: "48%" }}>
                    عنوان مقاله
                  </th>

                  <th style={{ ...headerStyle, width: "22%" }}>
                    دسته‌بندی
                  </th>

                  <th style={{ ...headerStyle, width: "15%" }}>
                    تعداد بازدید
                  </th>

                  <th
                    className="text-center"
                    style={{ ...headerStyle, width: "15%" }}
                  >
                    وضعیت
                  </th>
                </tr>
              </thead>

              <tbody>
                {articles.map((article) => {
                  const articleImage =
                    article.currentImageAddressTumb ||
                    article.currentImageAddress;

                  const isActive = article.active;

                  return (
                    <tr key={article.id}>
                      <td style={cellStyle}>
                        <div className="d-flex align-items-center">
                          <Avatar
                            img={articleImage || undefined}
                            color="light-primary"
                            icon={
                              !articleImage ? (
                                <FileText size={18} />
                              ) : undefined
                            }
                            imgHeight="38"
                            imgWidth="38"
                            className="flex-shrink-0"
                          />

                          <span
                            className="ms-1 fw-bold text-truncate"
                            style={{ color: textColor }}
                            title={article.title}
                          >
                            {article.title || "بدون عنوان"}
                          </span>
                        </div>
                      </td>

                      <td style={cellStyle}>
                        <span className="d-block text-truncate">
                          {article.newsCatregoryName || "بدون دسته‌بندی"}
                        </span>
                      </td>

                      <td style={cellStyle}>
                        <div className="d-flex align-items-center gap-50">
                          <span className="text-nowrap">
                            {Number(
                              article.currentView || 0
                            ).toLocaleString("fa-IR")}
                          </span>

                          <Eye size={14} />
                        </div>
                      </td>

                      <td className="text-center" style={cellStyle}>
                        <Badge
                          color={
                            isActive
                              ? "light-success"
                              : "light-warning"
                          }
                          pill
                        >
                          {isActive ? "فعال" : "غیرفعال"}
                        </Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </CardBody>
    </Card>
  );
};

export default DataTableArticles;
