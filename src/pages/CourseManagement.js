import { Fragment } from "react";
import Breadcrumbs from "@components/breadcrumbs";
import TableExpandable from "@components/courseManagement/courseList/TableExpandable";

const CourseManagement = () => {
  return (
    <Fragment>
      <Breadcrumbs
        title="لیست دوره‌ها"
        data={[
          { title: "مدیریت دوره‌ها" },
          { title: "لیست دوره‌ها" },
        ]}
      />

      <TableExpandable />
    </Fragment>
  );
};

export default CourseManagement;