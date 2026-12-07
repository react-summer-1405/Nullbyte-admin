
import Chart from "react-apexcharts";
import { Card, CardHeader, CardTitle, CardBody } from "reactstrap";
import { useSkin } from "@hooks/useSkin";

const ApexTechnologyChart = ({
  technologiesData,
  coursesData,
  isLoading,
  isError,
}) => {
  const { skin } = useSkin();
  const isDark = skin === "dark";

  const chartColors = [
    "#ffe700",
    "#FFA1A1",
    "#826bf8",
    "#00d4bd",
    "#28c76f",
    "#ff9f43",
    "#ea5455",
    "#7367f0",
  ];

  // دریافت تکنولوژی‌ها
  const technologies = Array.isArray(technologiesData)
    ? technologiesData
    : technologiesData?.data ?? [];

  // دریافت دوره‌ها
  const courses = coursesData?.courseDtos ?? [];

  // محاسبه تعداد دوره‌های هر تکنولوژی
  const technologyCounts = technologies
    .map((technology) => {
      const count = courses.filter(
        (course) =>
          Array.isArray(course.courseTech) &&
          course.courseTech.some(
            (item) =>
              String(item.techId) === String(technology.id)
          )
      ).length;

      return {
        name: technology.techName || "بدون نام",
        count,
      };
    })
    .filter((technology) => technology.count > 0);

  const series = technologyCounts.map(
    (technology) => technology.count
  );

  const labels = technologyCounts.map(
    (technology) => technology.name
  );

  const totalCourses = coursesData?.totalCount ?? courses.length;

  const options = {
    chart: {
      foreColor: isDark ? "#ffffff" : "#5e5873",
    },

    stroke: {
      colors: [isDark ? "#343a40" : "#ffffff"],
      width: 2,
    },

    legend: {
      show: true,
      position: "bottom",
      labels: {
        colors: isDark ? "#ffffff" : "#5e5873",
      },
    },

    labels,
    colors: chartColors,

    dataLabels: {
      enabled: true,
      formatter: (value, opts) => {
        const count = series[opts.seriesIndex];

        const percentage = totalCourses
          ? (count / totalCourses) * 100
          : 0;

        return `${Math.round(percentage)}%`;
      },
    },

    plotOptions: {
      pie: {
        donut: {
          labels: {
            show: true,

            name: {
              show: false,
            },

            value: {
              show: false,
            },

            total: {
              show: true,
              showAlways: true,
              label: "کل دوره‌ها",
              fontSize: "16px",
              fontWeight: 600,
              color: isDark ? "#ffffff" : "#5e5873",
              formatter: () =>
                Number(totalCourses).toLocaleString("fa-IR"),
            },
          },
        },
      },
    },

    states: {
      hover: {
        filter: {
          type: "none",
        },
      },
      active: {
        filter: {
          type: "none",
        },
      },
    },

    responsive: [
      {
        breakpoint: 992,
        options: {
          chart: {
            height: 400,
          },
          legend: {
            position: "bottom",
          },
        },
      },
      {
        breakpoint: 576,
        options: {
          chart: {
            height: 360,
          },
        },
      },
    ],
  };

  return (
    <Card
      className="h-100"
      style={{
        backgroundColor: isDark ? "#283046" : "#ffffff",
        color: isDark ? "#d0d2d6" : "#5e5873",
      }}
    >
      <CardHeader>
        <div>
          <CardTitle className="mb-75" tag="h4">
            درصد استفاده از تکنولوژی‌ها
          </CardTitle>
        </div>
      </CardHeader>

      <CardBody className="d-flex flex-column">
        {isLoading ? (
          <div className="d-flex justify-content-center align-items-center flex-grow-1">
            در حال دریافت اطلاعات...
          </div>
        ) : isError ? (
          <div className="d-flex justify-content-center align-items-center flex-grow-1">
            دریافت اطلاعات با خطا مواجه شد.
          </div>
        ) : series.length > 0 ? (
          <div className="flex-grow-1">
            <Chart
              options={options}
              series={series}
              type="donut"
              height={380}
            />
          </div>
        ) : (
          <div className="d-flex justify-content-center align-items-center flex-grow-1">
            تکنولوژی‌ای برای نمایش وجود ندارد.
          </div>
        )}
      </CardBody>
    </Card>
  );
};

export default ApexTechnologyChart;
