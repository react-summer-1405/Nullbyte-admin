import { useSkin } from "@hooks/useSkin";
import StatsWithAreaChart from "@components/widgets/stats/StatsWithAreaChart";
import { Users } from 'react-feather'

const SubscribersGained = () => {
  const { skin } = useSkin();

  const cardBackground = skin === "dark" ? "#283046" : "#fff";

  return (
    <StatsWithAreaChart
      icon={<Users size={21} />}
      color="primary"
      stats="12"
      statTitle="تعداد کل تکنولوژی ها"
      cardBackground={cardBackground}
      series={[
        {
          name: " تکنولوژی ثبت شده",
          data: [3, 9, 5, 14, 10, 5, 13],
        },
      ]}
      type="area"
      height="120"
    />
  );
};

export default SubscribersGained;