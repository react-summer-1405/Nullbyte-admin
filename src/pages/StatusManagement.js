import { Fragment } from "react";
import Breadcrumbs from "@components/breadcrumbs";
import StatusTable from "@components/courseManagement/courseStatus/StatusTable";

const StatusManagement = () => {
  return (
    <Fragment>
      <Breadcrumbs
        title="مدیریت وضعیت دوره‌ها"
        data={[
          { title: "مدیریت دوره‌ها" },
          { title: "مدیریت وضعیت دوره‌ها" },
        ]}
      />

      <StatusTable />
    </Fragment>
  );
};

export default StatusManagement;