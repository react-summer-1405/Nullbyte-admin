
import { useSkin } from "@hooks/useSkin";
import Chart from "react-apexcharts";
import {
  Card,
  CardHeader,
  CardTitle,
  CardSubtitle,
  CardBody,
} from "reactstrap";

const NewsLikesChart = () => {
  const { skin } = useSkin();

  const isDark = skin === "dark";
  const likes = 95;
  const dislikes = 25;
  const total = likes + dislikes;

  const textColor = isDark ? "#b4b7bd" : "#6e6b7b";

  const options = {
    chart: {
      type: "donut",
      background: "transparent",
      foreColor: textColor,
      toolbar: {
        show: false,
      },
    },

    theme: {
      mode: isDark ? "dark" : "light",
    },

    labels: ["لایک", "دیسلایک"],
    colors: ["#7367F0", "#FF9F43"],

    legend: {
      position: "bottom",
      fontSize: "13px",
      labels: {
        colors: textColor,
      },
      markers: {
        width: 10,
        height: 10,
        radius: 12,
      },
      itemMargin: {
        horizontal: 12,
        vertical: 8,
      },
    },

    dataLabels: {
      enabled: true,
      formatter: (value) => `${Math.round(value)}%`,
      style: {
        fontSize: "12px",
        fontWeight: 500,
      },
    },

    stroke: {
      width: 2,
      colors: [isDark ? "#283046" : "#ffffff"],
    },

    plotOptions: {
      pie: {
        expandOnClick: false,
        donut: {
          size: "70%",
          labels: {
            show: true,

            name: {
              show: true,
              fontSize: "14px",
              fontWeight: 500,
              color: textColor,
              offsetY: -8,
            },

            value: {
              show: true,
              fontSize: "24px",
              fontWeight: 600,
              color: isDark ? "#f8f8f8" : "#5e5873",
              offsetY: 8,
              formatter: (value) => `${Math.round(value)}%`,
            },

            total: {
              show: true,
              showAlways: true,
              label: "مجموع تعامل",
              fontSize: "13px",
              fontWeight: 500,
              color: textColor,
              formatter: () =>
                total
                  ? `${Math.round((likes / total) * 100)}%`
                  : "0%",
            },
          },
        },
      },
    },

    tooltip: {
      theme: "dark",
      y: {
        formatter: (value) => `${value} رأی`,
      },
    },

    responsive: [
      {
        breakpoint: 576,
        options: {
          chart: {
            height: 300,
          },
          legend: {
            fontSize: "12px",
            itemMargin: {
              horizontal: 8,
              vertical: 6,
            },
          },
        },
      },
    ],
  };

  return (
    <Card
      style={{
        backgroundColor: isDark ? "#283046" : "#fff",
        color: isDark ? "#d0d2d6" : "#6e6b7b",
      }}
    >
      <CardHeader>
        <div>
          <CardTitle className="mb-75" tag="h4">
            تعاملات کاربران
          </CardTitle>

          <CardSubtitle className="text-muted">
            میزان لایک و دیسلایک خبر
          </CardSubtitle>
        </div>
      </CardHeader>

      <CardBody>
        <div dir="rtl">
          <Chart
            options={options}
            series={[likes, dislikes]}
            type="donut"
            height={350}
          />
        </div>
      </CardBody>
    </Card>
  );
};

export default NewsLikesChart;
