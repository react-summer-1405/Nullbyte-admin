
import StatsWithAreaChart from "@components/widgets/stats/StatsWithAreaChart";
import { Folder } from "react-feather";

const NewsCategoryStats = ({ totalCount = 0 }) => {
  return (
    <StatsWithAreaChart
      icon={<Folder size={21} />}
      color="primary"
      stats={String(totalCount)}
      statTitle="تعداد کل دسته‌بندی‌ها"
      series={[
        {
          name: "دسته‌بندی‌های اخبار",
          data: [3, 7, 5, 10, 8, 12, 9],
        },
      ]}
      type="area"
      height="120"
    />
  );
};

export default NewsCategoryStats;
