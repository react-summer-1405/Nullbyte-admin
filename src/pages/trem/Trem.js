import { Col, Row } from "reactstrap";

import { Activity, Globe, Slash } from "react-feather";
import { useContext } from "react";
import { ThemeColors } from "@src/utility/context/ThemeColors";
import InvoiceList from "../courseDetail/comment/list";
import { getTrems } from "../../core/Get";
import { tremColumn } from "./TremColumn";
import StatsHorizontal from "@components/widgets/stats/StatsHorizontal";
import { useQuery } from "@tanstack/react-query";
import AddTerm from "./AddTerm";
import Breadcrumbs from "@components/breadcrumbs";

const Trem = () => {
  const { colors } = useContext(ThemeColors);

  const { data } = useQuery({
    queryKey: ["term"],
    queryFn: getTrems,
  });

  const response = data ?? [];
  const expire = response?.filter((value) => value.expire === false);
  const cardStyle = {
    height: "90px",
  };
  return (
    <div>
      <Breadcrumbs
        title="مدیریت ترم ها"
        data={[{ title: "مدیریت دوره‌ها" }, { title: " مدیریت ترم ها" }]}
      />
      <Col>
        <Row>
          <Col md={4}>
            <StatsHorizontal
              icon={<Globe size={21} />}
              color="primary"
              stats={response.length}
              statTitle="کل ترم ها"
            />
          </Col>
          <Col md={4}>
            <StatsHorizontal
              icon={<Activity size={21} />}
              color={"success"}
              stats={expire.length}
              statTitle="منقضی نشده"
            />
          </Col>
          <Col md={4}>
            <StatsHorizontal
              icon={<Slash size={21} />}
              color="danger"
              stats={response.length - expire.length}
              statTitle="منقضی شده"
            />
          </Col>
        </Row>
        <Row>
          <InvoiceList
            columns={tremColumn}
            service={getTrems}
            title={"ترم ها"}
            text={"term"}
            customComponent={<AddTerm />}
          />
        </Row>
      </Col>
    </div>
  );
};

export default Trem;
