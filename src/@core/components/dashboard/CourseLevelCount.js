
import { useSkin } from "@hooks/useSkin";
import StatsWithAreaChart from "@components/widgets/stats/StatsWithAreaChart";
import { Layers } from "react-feather";

const CourseLevelCount = ({ count = 0 }) => {
  const { skin } = useSkin();

  const cardBackground = skin === "dark" ? "#283046" : "#fff";

  return (
    <StatsWithAreaChart
      icon={<Layers size={21} />}
      color="primary"
      chartColor="#0cbde2"
      stats={String(count)}
      statTitle="تعداد کل سطح‌های دوره"
      cardBackground={cardBackground}
      series={[
        {
          name: "سطح‌های ثبت شده",
          data: [2, 4, 3, 5, 4, count, count],
        },
      ]}
      type="area"
      height="120"
    />
  );
};

export default CourseLevelCount;
