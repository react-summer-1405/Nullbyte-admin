import Breadcrumbs from "@components/breadcrumbs";
import { Button, Col, Row } from "reactstrap";
import CourseLevelCount from "../../@core/components/courseManagement/courseLevel/CourseLevelCount";
import { useQuery } from "@tanstack/react-query";
import { department } from "../../core/Get";
import InvoiceList from "../courseDetail/comment/list";
import { DepartmentColumn } from "./DepartmentColumn";
import viewDepartment from "./ViewDepartment";
import AddDepartment from "./AddDepartment";

const Department = () => {
  const { data } = useQuery({
    queryKey: ["department"],
    queryFn: department,
  });
  const response = data ?? [];

  return (
    <div>
      <Breadcrumbs
        title="مدیریت بخش ها"
        data={[{ title: "مدیریت دوره‌ها" }, { title: " مدیریت بخش ها" }]}
      />
      <div>
        <Row>
          <Col md={4}>
            <CourseLevelCount
              count={response.length}
              title="مجموع بخش ها"
              chartName="مجموع بخش ها"
              chartData={[3, 4, 3, 5, 4, 6, 5]}
            />
            <AddDepartment />
          </Col>
          <Col md={8}>
            <InvoiceList
              service={department}
              title={"بخش ها"}
              text={"departments"}
              columns={DepartmentColumn}
            />
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Department;
