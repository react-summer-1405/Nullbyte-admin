
import { useSkin } from "@hooks/useSkin";
import StatsWithAreaChart from "@components/widgets/stats/StatsWithAreaChart";
import { Layers } from "react-feather";

const SubscribersGained = ({ count = 5 }) => {
  const { skin } = useSkin();

  const cardBackground = skin === "dark" ? "#283046" : "#fff";

  return (
    <StatsWithAreaChart
      icon={<Layers size={21} />}
      color="primary"
      stats={String(count)}
      statTitle="تعداد کل وضعیت‌های دوره"
      cardBackground={cardBackground}
      series={[
        {
          name: "وضعیت‌های ثبت شده",
          data: [2, 4, 3, 5, 4, count, count],
        },
      ]}
      type="area"
      height="120"
    />
  );
};

export default SubscribersGained;
