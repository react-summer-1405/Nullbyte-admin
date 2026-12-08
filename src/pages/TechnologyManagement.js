import { Fragment } from "react";
import Breadcrumbs from "@components/breadcrumbs";
import TechnologyTable from "@components/courseManagement/courseTechnology/TechnologyTable";

const TechnologyManagement = () => {
  return (
    <Fragment>
      <Breadcrumbs
        title="مدیریت تکنولوژی‌ها"
        data={[
          { title: "مدیریت دوره‌ها" },
          { title: "مدیریت تکنولوژی‌ها" },
        ]}
      />

      <TechnologyTable />
    </Fragment>
  );
};

export default TechnologyManagement;