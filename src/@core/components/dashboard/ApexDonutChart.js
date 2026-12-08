
import Chart from "react-apexcharts";

import {
  Row,
  Card,
  CardHeader,
  CardTitle,
  CardBody,
} from "reactstrap";

import { useSkin } from "@hooks/useSkin";

const ApexRadiarChart = ({ usersData }) => {
  const { skin } = useSkin();
  const isDark = skin === "dark";

  const chartColors = [
    "#ffe700",
    "#FFA1A1",
    "#826bf8",
    "#00d4bd",
  ];

  const users = usersData?.listUser ?? [];
  const roles = usersData?.roles ?? [];

  const roleLabels = {
    admin: "Admin",
    superadmin: "Super Admin",
    teacher: "Teacher",
    student: "Student",
  };

  const roleCounts = roles
    .map((role) => {
      const roleName = String(role.name).toLowerCase();

      const count = users.filter((user) =>
        Array.isArray(user.roles) &&
        user.roles.some(
          (userRole) =>
            String(userRole).toLowerCase() === roleName
        )
      ).length;

      return {
        name: roleLabels[roleName] ?? role.name,
        count,
      };
    })
    .filter((role) => role.count > 0);

  const series = roleCounts.map((role) => role.count);
  const labels = roleCounts.map((role) => role.name);

  const totalRoles = series.reduce((sum, count) => sum + count, 0);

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
        colors: chartColors,
      },
      markers: {
        fillColors: chartColors,
      },
    },

    labels,
    colors: chartColors,

    dataLabels: {
      enabled: true,
      formatter(val) {
        return `${parseInt(val)}%`;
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
    >      <CardHeader>
        <div>
          <CardTitle className="mb-75" tag="h4">
            توزیع نقش های کاربران
          </CardTitle>
        </div>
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
            }}
          >
            <div
              className="fw-bold mb-50"
              style={{
                color: isDark ? "#ffffff" : "#5e5873",
                fontSize: "1.5rem",
              }}
            >
              کل نقش ها
            </div>

            <div
              className="fw-bold"
              style={{
                color: isDark ? "#ffffff" : "#5e5873",
                fontSize: "20px",
              }}
            >
              {totalRoles.toLocaleString("fa-IR")}
            </div>
          </div>
        </div>
      </CardBody>
    </Card>
  );
};

export default ApexRadiarChart;
