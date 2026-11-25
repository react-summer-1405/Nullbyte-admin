import { Fragment } from "react";
import Breadcrumbs from "@components/breadcrumbs";
import CourseLevelTable from "@components/courseManagement/courseLevel/CourseLevelTable";

const CourseLevelManagement = () => {
  return (
    <Fragment>
      <Breadcrumbs
        title="مدیریت سطح دوره‌ها"
        data={[
          { title: "مدیریت دوره‌ها" },
          { title: "مدیریت سطح دوره‌ها" },
        ]}
      />

      <CourseLevelTable />
    </Fragment>
  );
};

export default CourseLevelManagement;