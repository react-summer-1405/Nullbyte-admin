
import Avatar from "@components/avatar";

import {
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  Badge,
} from "reactstrap";

import { useSkin } from "@hooks/useSkin";
import useCourses from "@src/@core/hooks/useCourses";

const DataTableWithButtons = () => {
  const { skin } = useSkin();
  const isDark = skin === "dark";

  const {
    data: coursesData,
    isLoading,
    isError,
  } = useCourses(true);

  const cardColor = isDark ? "#283046" : "#ffffff";
  const textColor = isDark ? "#d0d2d6" : "#6e6b7b";
  const headerColor = isDark ? "#343d55" : "#f3f2f7";
  const borderColor = isDark ? "#3b4253" : "#ebe9f1";

  const courses = Array.isArray(coursesData?.courseDtos)
    ? coursesData.courseDtos
        .filter((course) => !course.isDelete)
        .sort((a, b) => {
          const dateA = new Date(a.lastUpdate || 0).getTime();
          const dateB = new Date(b.lastUpdate || 0).getTime();

          return dateB - dateA;
        })
        .slice(0, 6)
    : [];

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
      style={{
        backgroundColor: cardColor,
      }}
    >
      <CardHeader>
        <CardTitle tag="h4" className="mb-0">
          جدیدترین دوره‌ها
        </CardTitle>
      </CardHeader>

      <CardBody className="p-0">
        {isLoading ? (
          <div className="d-flex justify-content-center align-items-center p-3">
            در حال دریافت اطلاعات...
          </div>
        ) : isError ? (
          <div className="d-flex justify-content-center align-items-center p-3">
            دریافت اطلاعات دوره‌ها با خطا مواجه شد.
          </div>
        ) : courses.length === 0 ? (
          <div className="d-flex justify-content-center align-items-center p-3">
            دوره‌ای برای نمایش وجود ندارد.
          </div>
        ) : (
          <div className="table-responsive">
            <table
              className="table w-100 mb-0 align-middle"
              style={{
                width: "100%",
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
                  <th style={{ ...headerStyle, width: "42%" }}>
                    نام دوره
                  </th>

                  <th style={{ ...headerStyle, width: "23%" }}>
                    مدرس دوره
                  </th>

                  <th style={{ ...headerStyle, width: "20%" }}>
                    قیمت تومان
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
                {courses.map((course) => {
                  const isActive =
                    course.active ?? course.isActive;

                  const courseImage =
                    course.tumbImageAddress ||
                    course.imageAddress;

                  return (
                    <tr key={course.courseId}>
                      <td style={cellStyle}>
                        <div className="d-flex align-items-center">
                          <Avatar
                            img={courseImage || undefined}
                            color="light-primary"
                            imgHeight="38"
                            imgWidth="38"
                            content={
                              !courseImage
                                ? course.title?.charAt(0) || "د"
                                : undefined
                            }
                            className="flex-shrink-0"
                          />

                          <div className="ms-1 overflow-hidden">
                            <span
                              className="d-block fw-bold text-truncate"
                              title={course.title}
                            >
                              {course.title || "بدون نام"}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td style={cellStyle}>
                        <span
                          className="fw-bold d-block text-truncate"
                          title={course.fullName}
                        >
                          {course.fullName || "بدون مدرس"}
                        </span>
                      </td>

                      <td style={cellStyle}>
                        <span className="text-nowrap">
                          {Number(course.cost || 0).toLocaleString("fa-IR")}
                        </span>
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

export default DataTableWithButtons;
