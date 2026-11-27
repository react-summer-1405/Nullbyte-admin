
import { useSkin } from "@hooks/useSkin";
import Chart from "react-apexcharts";
import {
  Card,
  CardHeader,
  CardTitle,
  CardSubtitle,
  CardBody,
} from "reactstrap";
import { ThumbsUp, ThumbsDown } from "react-feather";

const NewsLikesChart = () => {
  const { skin } = useSkin();

  const isDark = skin === "dark";

  const likes = 95;
  const dislikes = 25;

  const total = likes + dislikes;

  const options = {
    chart: {
      type: "donut",
      background: "transparent",
      foreColor: isDark ? "#b4b7bd" : "#6e6b7b",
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
      show: true,
      position: "bottom",
      fontSize: "13px",
      labels: {
        colors: isDark ? "#b4b7bd" : "#6e6b7b",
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
      formatter(value) {
        return `${Math.round(value)}%`;
      },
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
              color: isDark ? "#b4b7bd" : "#6e6b7b",
              offsetY: -8,
            },

            value: {
              show: true,
              fontSize: "24px",
              fontWeight: 600,
              color: isDark ? "#f8f8f8" : "#5e5873",
              offsetY: 8,
              formatter(value) {
                return `${Math.round(value)}%`;
              },
            },

            total: {
              show: true,
              showAlways: true,
              label: "مجموع تعامل",
              fontSize: "13px",
              fontWeight: 500,
              color: isDark ? "#b4b7bd" : "#6e6b7b",

              formatter() {
                return `${Math.round((likes / total) * 100)}%`;
              },
            },
          },
        },
      },
    },

    tooltip: {
      theme: isDark ? "dark" : "light",
      y: {
        formatter(value) {
          return `${value} رأی`;
        },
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

  const series = [likes, dislikes];

  return (
    <Card>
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
            series={series}
            type="donut"
            height={350}
          />
        </div>


      </CardBody>
    </Card>
  );
};

export default NewsLikesChart;
