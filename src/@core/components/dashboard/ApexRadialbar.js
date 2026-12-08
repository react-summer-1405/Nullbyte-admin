
import Chart from "react-apexcharts";
import { Card, CardHeader, CardTitle, CardBody } from "reactstrap";
import { useSkin } from "@hooks/useSkin";

const ApexRadialbar = ({ usersData }) => {
  const { skin } = useSkin();
  const isDark = skin === "dark";

  const users = usersData?.listUser ?? [];
  const totalUsers = usersData?.totalCount ?? 0;

  const activeUsers = users.filter((user) => user.active).length;

  const completedProfiles = users.filter(
    (user) => Number(user.profileCompletionPercentage) === 100
  ).length;

  const activePercentage = totalUsers
    ? Math.round((activeUsers / totalUsers) * 100)
    : 0;

  const completedPercentage = totalUsers
    ? Math.round((completedProfiles / totalUsers) * 100)
    : 0;

  const chartColors = ["#ffe700", "#00d4bd"];
  const textColor = isDark ? "#ffffff" : "#5e5873";
  const fontFamily = "Yekan";

  const options = {
    chart: {
      foreColor: textColor,
      fontFamily,
      toolbar: {
        show: false,
      },
    },

    colors: chartColors,

    plotOptions: {
      radialBar: {
        size: 185,

        hollow: {
          size: "25%",
        },

        track: {
          background: isDark ? "#343a40" : "#ebe9f1",
          margin: 15,
        },

        dataLabels: {
          name: {
            show: false,
          },
          value: {
            show: false,
          },
          total: {
            show: false,
          },
        },
      },
    },

    dataLabels: {
      enabled: false,
    },

    grid: {
      padding: {
        top: -35,
        bottom: -30,
      },
    },

    legend: {
      show: true,
      position: "bottom",
      horizontalAlign: "center",
      fontFamily,
      fontSize: "13px",

      labels: {
        colors: chartColors,
      },

      markers: {
        fillColors: chartColors,
        width: 10,
        height: 10,
        offsetX: 0,
        offsetY: 0,
      },

      itemMargin: {
        horizontal: 10,
        vertical: 5,
      },

      onItemClick: {
        toggleDataSeries: false,
      },

      onItemHover: {
        highlightDataSeries: false,
      },

      // ترتیب دایره و متن داخل خود نمودار
      formatter: function (seriesName) {
        return seriesName;
      },
    },

    stroke: {
      lineCap: "butt",
    },

    labels: ["کاربران فعال", "تکمیل پروفایل"],
  };

  return (
    <Card
      className="h-100"
      style={{
        backgroundColor: isDark ? "#283046" : "#ffffff",
        color: isDark ? "#d0d2d6" : "#5e5873",
      }}
    >
      <CardHeader className="d-flex flex-sm-row flex-column justify-content-md-between align-items-start justify-content-start">
        <CardTitle tag="h4" style={{ fontFamily }}>
          شاخص‌های کلیدی کاربران
        </CardTitle>
      </CardHeader>

      <CardBody className="d-flex flex-column">
        <div className="position-relative flex-grow-1">
          <Chart
            options={options}
            series={[activePercentage, completedPercentage]}
            type="radialBar"
            height={360}
          />

          <div
            className="position-absolute text-center"
            style={{
              top: "35%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              pointerEvents: "none",
              color: textColor,
              width: "130px",
              fontFamily,
            }}
          >
            <div className="fw-bold mb-50" style={{ fontSize: "20px" }}>
              {totalUsers.toLocaleString("fa-IR")}
            </div>

            <div className="fw-bold" style={{ fontSize: "16px" }}>
              کل کاربران
            </div>
          </div>
        </div>
      </CardBody>
    </Card>
  );
};

export default ApexRadialbar;
