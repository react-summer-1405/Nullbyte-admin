import { Star, Users } from "react-feather";
import {
  Row,
  Col,
  Card,
  CardImg,
  CardBody,
  CardTitle,
  CardText,
  CardFooter,
  CardHeader,
} from "reactstrap";
import ModalTheme from "../view/components/modal/ModalThem";
import UseGEtCourse from "../../core/hooks/course/UseGetCourse";
import convertDate from "../../core/hooks/changeDate/ConvertDate";
import convertDate2 from "../../@core/components/convertDate/ConvertDate2";

const SideBar = ({ courseId }) => {
  const { data } = UseGEtCourse(courseId);
  const response = data ?? [];

  return (
    <Col md="3" xs="12">
      <Card className="">
        <CardHeader className="border-bottom p-0  ">
          <CardImg
            className=""
            src="https://upload.wikimedia.org/wikipedia/commons/9/99/Unofficial_JavaScript_logo_2.svg?utm_source=simple.wikipedia.org&utm_campaign=imageinfo&utm_content=original"
            top
            alt="card1"
          />
          <CardTitle className="pt-2 p pb-2 d-block" tag="h6">
            {" "}
            {response?.title}
          </CardTitle>
          <Row>
            <Col>
              <Card
                className="bg-transparent items-cntent-center  border-secondary shadow-none "
                inverse
              >
                <CardBody className="d-flex flex-column align-items-center">
                  <Users
                    size={18}
                    className="opacity-50 mb-1 justify-content-center "
                  />
                  <CardText className="text-white  opacity-50 font-normal">
                    گروه های دوره
                  </CardText>
                  <CardText className="opacity-50">
                    {response?.courseGroupTotal}
                  </CardText>
                </CardBody>
              </Card>
            </Col>
            <Col>
              <Card
                className="bg-transparent border-secondary shadow-none"
                inverse
              >
                <CardBody className="d-flex flex-column align-items-center">
                  <Star size={18} className="opacity-50 mb-1" />
                  <CardText className="text-white opacity-50">
                    امتیاز دوره
                  </CardText>
                  <CardText className="opacity-50">
                    {response?.courseRate}
                  </CardText>
                </CardBody>
              </Card>
            </Col>
          </Row>
        </CardHeader>
        <CardBody>
          <CardText className="p-1">
            <CardTitle className="pb-1 opacity-50 m-0" tag={"h6"}>
              جزئیات
            </CardTitle>
            <Row>
              <table>
                <tbody>
                  <tr>
                    <td className="pb-1">وضعیت دوره :</td>
                    <td className="d-flex pb-1 justify-content-end">
                      {response?.courseStatusName}
                    </td>
                  </tr>
                  <tr>
                    <td className="pb-1">هزینه دوره :</td>
                    <td className="d-flex justify-content-end">
                      {" "}
                      {response?.cost} تومان{" "}
                    </td>
                  </tr>
                  <tr>
                    <td className="pb-1">تاریخ شروع دوره :</td>
                    <td className="pb-1 d-flex justify-content-end">
                      {response?.startTime
                        ? convertDate2(response.startTime)
                        : null}
                    </td>
                  </tr>
                  <tr>
                    <td className="pb-1">تاریخ پایان دوره :</td>
                    <td className="d-flex justify-content-end">
                      {" "}
                      {response?.endTime
                        ? convertDate2(response.endTime)
                        : null}{" "}
                    </td>
                  </tr>
                </tbody>
              </table>
            </Row>
          </CardText>
        </CardBody>
        <CardFooter>
          <ModalTheme courseId={courseId} />
        </CardFooter>
      </Card>
    </Col>
  );
};
export default SideBar;
