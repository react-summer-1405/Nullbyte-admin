import {
  Book,
  Eye,
  Heart,
  MessageSquare,
  ShoppingBag,
  UserCheck,
  Users,
} from "react-feather";
import { CardBody, CardText, Col, Row, Card } from "reactstrap";
import StatsVertical from "../../@core/components/widget/stats/StatsVertical";
import UseGEtCourse from "../../core/hooks/course/UseGetCourse";
import EditorContent from "./EditorContent";

const parseDescribe = (value) => {
  if (!value) return null;
  try {
    const parsed = typeof value === "string" ? JSON.parse(value) : value;
    return Array.isArray(parsed?.blocks) ? parsed : null;
  } catch {
    return null;
  }
};
const Preview = ({ courseId }) => {
  const { data } = UseGEtCourse(courseId);
  const response = data ?? [];

  const editorData = parseDescribe(response.describe);
  return (
    <Col>
      <Row className="">
        <Col xl="3" md="4" sm="6">
          <StatsVertical
            icon={<MessageSquare size={21} />}
            color="info"
            stats={String(
              response?.courseCommentTotal ? response.courseCommentTotal : "0",
            )}
            statTitle="تعداد کامنت ها"
            className={""}
          />
        </Col>
        <Col xl="3" md="4" sm="6">
          <StatsVertical
            icon={<UserCheck size={21} />}
            color="warning"
            stats={String(
              response?.courseStudent ? response.courseStudent.length : "0",
            )}
            statTitle="تعداد دانشجویان"
          />
        </Col>
        <Col xl="3" md="4" sm="6">
          <StatsVertical
            icon={<Book size={21} />}
            color="danger"
            stats={String(
              response?.reserveUserTotal ? response.reserveUserTotal : "0",
            )}
            statTitle="تعداد رزرو ها"
          />
        </Col>
        <Col xl="3" md="4" sm="6">
          <StatsVertical
            icon={<Users size={21} />}
            color="primary"
            stats={String(response?.capacity ? response.capacity : "0")}
            statTitle="ظرفیت دوره"
          />
        </Col>
      </Row>
      <Row>
        <Card>
          <CardBody>
            <h2>جزئیات دوره</h2>
            {editorData ? (
              <EditorContent blocks={editorData.blocks} />
            ) : (
              <CardText>
                {response.describe || "توضیحاتی ثبت نشده است"}
              </CardText>
            )}
          </CardBody>
        </Card>
      </Row>
    </Col>
  );
};
export default Preview;
