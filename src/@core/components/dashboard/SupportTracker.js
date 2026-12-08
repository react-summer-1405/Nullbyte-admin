import Chart from "react-apexcharts";

import {
  Row,
  Col,
  Card,
  CardText,
  CardTitle,
  CardHeader,
  CardBody,
} from "reactstrap";

import { useSkin } from "@hooks/useSkin";
import useCourseReserves from "@src/@core/hooks/useCourseReserves";

const SupportTracker = (props) => {
  const { skin } = useSkin();
  const isDark = skin === "dark";

  const {
    data: reserves,
    isLoading,
    isError,
  } = useCourseReserves();

  const totalReserves = reserves?.length || 0;

  const acceptedReserves =
    reserves?.filter((item) => item.accept === true).length || 0;

  const unacceptedReserves =
    reserves?.filter((item) => item.accept === false).length || 0;

  const acceptedPercentage =
    totalReserves > 0
      ? Math.round((acceptedReserves / totalReserves) * 100)
      : 0;

  const options = {
    chart: {
      toolbar: {
        show: false,
      },
      fontFamily: "Yekan",
    },

    plotOptions: {
      radialBar: {
        size: 150,
        offsetY: 20,
        startAngle: -150,
        endAngle: 150,

        hollow: {
          size: "65%",
        },

        track: {
          background: isDark ? "#343d55" : "#ebe9f1",
          strokeWidth: "100%",
        },

        dataLabels: {
          show: false,
        },
      },
    },

    colors: [props.danger],

    fill: {
      type: "gradient",

      gradient: {
        shade: "dark",
        type: "horizontal",
        shadeIntensity: 0.5,
        gradientToColors: [props.primary],
        inverseColors: true,
        opacityFrom: 1,
        opacityTo: 1,
        stops: [0, 100],
      },
    },

    stroke: {
      dashArray: 8,
    },
  };

  const series = [acceptedPercentage];

  if (isLoading) {
    return (
      <Card
        className="h-100"
        style={{
          backgroundColor: isDark ? "#283046" : "#ffffff",
          color: isDark ? "#d0d2d6" : "#5e5873",
        }}
      >
        <CardBody className="d-flex align-items-center justify-content-center">
          در حال دریافت آمار رزروها...
        </CardBody>
      </Card>
    );
  }

  if (isError) {
    return (
      <Card
        className="h-100"
        style={{
          backgroundColor: isDark ? "#283046" : "#ffffff",
          color: isDark ? "#d0d2d6" : "#5e5873",
        }}
      >
        <CardBody className="d-flex align-items-center justify-content-center">
          دریافت اطلاعات رزروها با خطا مواجه شد.
        </CardBody>
      </Card>
    );
  }

  return (
    <Card
      className="h-100"
      style={{
        backgroundColor: isDark ? "#283046" : "#ffffff",
        color: isDark ? "#d0d2d6" : "#5e5873",
      }}
    >
      <CardHeader className="pb-0">
        <CardTitle tag="h4">آمار رزرو دوره‌ها</CardTitle>
      </CardHeader>

      <CardBody className="d-flex flex-column">
        <Row className="align-items-center flex-grow-1">
          <Col sm="2" className="d-flex flex-column flex-wrap text-center">
            <h1 className="font-large-2 fw-bolder mt-2 mb-0">
              {totalReserves.toLocaleString("fa-IR")}
            </h1>

            <CardText>کل رزروها</CardText>
          </Col>

          <Col sm="10" className="d-flex justify-content-center">
            <div className="position-relative">
              <Chart
                options={options}
                series={series}
                type="radialBar"
                height={300}
                id="course-reserve-tracker"
              />

              <div
                className="position-absolute d-flex flex-column align-items-center justify-content-center"
                style={{
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  pointerEvents: "none",
                  fontFamily: "Yekan",
                  width: "100%",
                }}
              >
                <span
                  style={{
                    fontFamily: "Yekan",
                    fontSize: "1.714rem",
                    fontWeight: 600,
                    color: isDark ? "#d0d2d6" : "#5e5873",
                    lineHeight: 1.5,
                  }}
                >
                  {acceptedPercentage.toLocaleString("fa-IR")}٪
                </span>

                <span
                  style={{
                    fontFamily: "Yekan",
                    fontSize: "1rem",
                    fontWeight: 500,
                    color: isDark ? "#d0d2d6" : "#5e5873",
                  }}
                >
                  درصد تأیید
                </span>
              </div>
            </div>
          </Col>
        </Row>

        <div className="d-flex justify-content-between mt-auto pt-1">
          <div className="text-center">
            <CardText className="mb-50">تأیید شده</CardText>

            <span className="font-large-1 fw-bold">
              {acceptedReserves.toLocaleString("fa-IR")}
            </span>
          </div>

          <div className="text-center">
            <CardText className="mb-50">تأیید نشده</CardText>

            <span className="font-large-1 fw-bold">
              {unacceptedReserves.toLocaleString("fa-IR")}
            </span>
          </div>

          <div className="text-center">
            <CardText className="mb-50">درصد تأیید</CardText>

            <span className="font-large-1 fw-bold">
              {acceptedPercentage.toLocaleString("fa-IR")}٪
            </span>
          </div>
        </div>
      </CardBody>
    </Card>
  );
};

export default SupportTracker;
