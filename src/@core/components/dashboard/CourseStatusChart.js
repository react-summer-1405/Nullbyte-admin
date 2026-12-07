
import Chart from "react-apexcharts";
import {
  Card,
  CardHeader,
  CardTitle,
  CardBody,
} from "reactstrap";
import { useSkin } from "@hooks/useSkin";

const fontFamily = "Yekan";

const CourseStatusChart = ({ coursesData }) => {
  const { skin } = useSkin();
  const isDark = skin === "dark";

  const courses = Array.isArray(coursesData?.courseDtos)
    ? coursesData.courseDtos
    : Array.isArray(coursesData?.listCourse)
      ? coursesData.listCourse
      : [];

  const expiredCount = courses.filter(
    (course) => course.isExpire === true
  ).length;

  const activeCount = courses.filter((course) => {
    const isActive =
      course.active === true ||
      course.active === 1 ||
      course.active === "true";

    return course.isExpire !== true && isActive;
  }).length;

  const inactiveCount = courses.filter((course) => {
    const isActive =
      course.active === true ||
      course.active === 1 ||
      course.active === "true";

    return course.isExpire !== true && !isActive;
  }).length;

  const labels = ["منقضی شده", "درحال برگزاری", "غیر فعال"];
  const series = [expiredCount, activeCount, inactiveCount];

  const chartColors = ["#FF6B6B", "#28C76F", "#FF9F43"];

  const options = {
    chart: {
      foreColor: isDark ? "#ffffff" : "#5e5873",
      fontFamily,
    },
    stroke: {
      colors: [isDark ? "#343a40" : "#ffffff"],
      width: 2,
    },
    colors: chartColors,
    labels,
    legend: {
      show: true,
      position: "bottom",
      fontFamily,
      fontSize: "13px",
      labels: {
        colors: chartColors,
      },
      markers: {
        fillColors: chartColors,
      },
    },
    dataLabels: {
      enabled: true,
      formatter: (value) => `${parseInt(value)}%`,
      style: {
        fontFamily,
      },
    },
    plotOptions: {
      pie: {
        donut: {
          labels: {
            show: false,
          },
        },
      },
    },
    states: {
      hover: {
        filter: { type: "none" },
      },
      active: {
        filter: { type: "none" },
      },
    },
  };

  const totalCourses = series.reduce((sum, count) => sum + count, 0);

  return (
    <Card
      className="h-100"
      style={{
        backgroundColor: isDark ? "#283046" : "#ffffff",
        color: isDark ? "#d0d2d6" : "#5e5873",
      }}
    >
      <CardHeader>
        <CardTitle className="mb-0" tag="h2">
          وضعیت دوره‌ها

          <p
            className="mt-1 mb-0"
            style={{
              fontFamily,
              fontSize: "12px",
              fontWeight: 400,
              color: isDark ? "#b4b7bd" : "#4b4b4b",
            }}
          >
            آمار تفکیکی دوره های سایت
          </p>
        </CardTitle>
      </CardHeader>

      <CardBody className="d-flex flex-column">
        <div className="position-relative flex-grow-1">
          <Chart
            options={options}
            series={series}
            type="donut"
            height={380}
          />

          <div
            className="position-absolute text-center"
            style={{
              top: "45%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              pointerEvents: "none",
              width: "130px",
              fontFamily,
            }}
          >
            <div
              className="fw-bold mb-50"
              style={{
                color: isDark ? "#ffffff" : "#5e5873",
              }}
            >
              کل دوره ها
            </div>

            <div
              className="fw-bold fs-3"
              style={{
                color: isDark ? "#ffffff" : "#5e5873",
              }}
            >
              {totalCourses}
            </div>
          </div>
        </div>
      </CardBody>
    </Card>
  );
};

export default CourseStatusChart;
