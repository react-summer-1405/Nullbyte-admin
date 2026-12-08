
import { useSkin } from "@hooks/useSkin";
import StatsWithAreaChart from "@components/widgets/stats/StatsWithAreaChart";
import { Layers } from "react-feather";

const CourseLevelCount = ({
  count = 0,
  title = "تعداد کل سطح‌های دوره",
  chartName = "سطح‌های ثبت شده",
  chartData = [2, 4, 3, 5, 4, 6, 5],
}) => {
  const { skin } = useSkin();

  const cardBackground = skin === "dark" ? "#283046" : "#fff";

  return (
    <StatsWithAreaChart
      icon={<Layers size={21} />}
      color="primary"
      stats={String(count)}
      statTitle={title}
      cardBackground={cardBackground}
      series={[
        {
          name: chartName,
          data: chartData,
        },
      ]}
      type="area"
      height="120"
    />
  );
};

export default CourseLevelCount;
