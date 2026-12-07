
// ** Custom Components
import Avatar from "@components/avatar";

// ** Third Party Components
import PropTypes from "prop-types";
import classnames from "classnames";
import Chart from "react-apexcharts";

// ** Reactstrap Imports
import { Card, CardBody } from "reactstrap";

// ** Default Options
import { areaChartOptions } from "./ChartOptions";

const StatsWithAreaChart = (props) => {
  // ** Props
  const {
    icon,
    color,
    stats,
    statTitle,
    series,
    options,
    type,
    height,
    className,
    cardBackground,
    ...rest
  } = props;

  return (
    <Card
      {...rest}
      className={classnames("technology-stats-card", className)}
      style={{
        height: "250px",
        minHeight: "250px",
        maxHeight: "250px",
        flex: "0 0 250px",
        backgroundColor: cardBackground,
      }}
    >
      <CardBody
        className={classnames("pb-0", {
          [className]: className,
        })}
      >
        <Avatar
          className="avatar-stats p-50 m-0"
          color={`light-${color}`}
          icon={icon}
        />

        <h2 className="fw-bolder mt-1">{stats}</h2>

        <p className="card-text">{statTitle}</p>
      </CardBody>

      <Chart
        options={{
          ...areaChartOptions,
          ...options,
          colors: ["#0cbde2"],
          fill: {
            type: "gradient",
            gradient: {
              shadeIntensity: 1,
              opacityFrom: 0.45,
              opacityTo: 0.05,
              stops: [0, 90, 100],
            },
          },
        }}
        series={series}
        type={type}
        height={height ? height : 100}
      />
    </Card>
  );
};

export default StatsWithAreaChart;

// ** PropTypes
StatsWithAreaChart.propTypes = {
  type: PropTypes.string,
  height: PropTypes.string,
  options: PropTypes.object,
  className: PropTypes.string,
  icon: PropTypes.element.isRequired,
  color: PropTypes.string.isRequired,
  stats: PropTypes.string.isRequired,
  series: PropTypes.array.isRequired,
  statTitle: PropTypes.string.isRequired,
};

// ** Default Props
StatsWithAreaChart.defaultProps = {
  color: "primary",
  options: areaChartOptions,
};
