import {
  Card,
  CardBody,
  CardText,
  CardTitle,
} from "reactstrap";

import { useSkin } from "@hooks/useSkin";

const NewsStatCard = ({ title, value, icon: Icon, color, style }) => {
  const { skin } = useSkin();
  const isDark = skin === "dark";

  return (
    <Card
      style={{
        backgroundColor: isDark ? "#283046" : "#ffffff",
        ...style,
      }}
    >
      <CardBody className="d-flex align-items-center justify-content-between">
        <div>
          <CardText
            className="fw-bolder fs-3 mb-0"
            style={{
              color: isDark ? "#ffffff" : "#5e5873",
            }}
          >
            {Number(value || 0).toLocaleString("fa-IR")}
          </CardText>

          <CardTitle
            tag="h6"
            className="mb-0"
            style={{
              color: isDark ? "#b4b7bd" : "#6e6b7b",
            }}
          >
            {title}
          </CardTitle>
        </div>

        <div
          className="avatar"
          style={{
            backgroundColor: `${color}20`,
          }}
        >
          <div className="avatar-content">
            <Icon size={20} style={{ color }} />
          </div>
        </div>
      </CardBody>
    </Card>
  );
};

export default NewsStatCard;