// ** Reactstrap Imports
import { useSelector } from "react-redux";
import { Card, CardBody, CardText, Row, Col, Badge } from "reactstrap";
import { setCourse } from "../../../redux/course-creation/CourseCreationState";
import convertDate2 from "../../../@core/components/convertDate/ConvertDate2";
import useCreateCourse from "../../../core/hooks/course/UseCreateCourseStep1";
const PreviewCard = ({ data }) => {
  const selector = useSelector(setCourse);
  const information = selector.payload.CourseCreation;

  const chooseSelection = (field, id, label) => {
    const { data } = useCreateCourse();
    const response = data?.[field] ?? [];
    const result = response.find((value) => String(value.id) === String(id));
    return result?.[label];
  };

  return (
    <Card className="invoice-preview-card">
      <CardBody className="invoice-padding  m-0 p-0  ">
        <CardText className="text-primary font-bold ">
          اضافه کردن اطلاعات دوره
        </CardText>
        <hr className="invoice-spacing" />

        <Row xl={7}>
          <Col className="   p-1  ">
            <table className="table-auto">
              {" "}
              <tbody>
                <tr>
                  <td className=" pe-1  pb-2">عنوان دوره :</td>
                  <td className="text-light pb-2">{information.Title}11</td>
                </tr>
                <tr>
                  <td className=" pb-2">هزینه دوره :</td>
                  <td className="text-light pb-2">{information.Cost}</td>
                </tr>
                <tr>
                  <td className="pe-1 pb-2">ظرفیت دوره :</td>
                  <td className="text-light pb-2">{information.Capacity}</td>
                </tr>
                <tr>
                  <td className="pe-1 pb-2">زمان شروع دوره :</td>
                  <td className="text-light pb-2">
                    {information.StartTime
                      ? convertDate2(information.StartTime)
                      : ""}
                  </td>
                </tr>

                <tr className="pe-1 pb-2">توضیحات دوره :</tr>
                <tr className="text-light pt-1 pb-3 ">
                  {information.Describe}
                </tr>
              </tbody>
            </table>
          </Col>
          <Col className="p-1" xl={6}>
            <table>
              <tbody>
                <tr>
                  <td className=" pb-2">توضیحات کوتاه :</td>
                  <td className="text-light pb-2">
                    {information.MiniDescribe}
                  </td>
                </tr>
                <tr>
                  <td className="pe-1 pb-2"> شماره پرداخت فعلی دوره :</td>
                  <td className="text-light pb-2">
                    {information.CurrentCoursePaymentNumber}
                  </td>
                </tr>
                <tr>
                  <td className="pe-1 pb-2"> تعداد جلسات دوره :</td>
                  <td className="text-light pb-2">
                    {information.SessionNumber}
                  </td>
                </tr>
                <tr>
                  <td className="pe-1 pb-2 "> زمان پایان دوره :</td>
                  <td className="text-light pb-2">
                    {information.EndTime
                      ? convertDate2(information.EndTime)
                      : ""}
                  </td>
                </tr>
              </tbody>
            </table>
          </Col>
        </Row>
      </CardBody>
      <CardBody className="invoice-padding  m-0 p-0  ">
        <CardText className="text-primary font-bold ">
          اضافه کردن جزئیات دوره
        </CardText>
        <hr className="invoice-spacing" />

        <Row xl={7}>
          <Col className="   p-1  ">
            <table>
              <tbody>
                <tr>
                  <td className=" pe-1 pb-2">نوع دوره :</td>
                  <td className="text-light pb-2">
                    {chooseSelection(
                      "courseTypeDtos",
                      information.CourseType,
                      "typeName",
                    )}
                  </td>
                </tr>
                <tr>
                  <td className=" pb-2">سطح دوره :</td>
                  <td className="text-light pb-2">
                    {" "}
                    {chooseSelection(
                      "courseLevelDtos",
                      information.CourseLvlId,
                      "levelName",
                    )}
                  </td>
                </tr>
                <tr>
                  <td className="pe-1 pb-2"> شناسه استاد :</td>
                  <td className="text-light pb-2">
                    {" "}
                    {chooseSelection(
                      "teachers",
                      information.TeacherId,
                      "fName",
                    )}
                  </td>
                </tr>
                <tr>
                  <td className="pe-1 pb-2"> لینک کوتاه دوره :</td>
                  <td className="text-light pb-2"> {information.ShortLink} </td>
                </tr>
              </tbody>
            </table>
          </Col>
          <Col className="p-1" xl={6}>
            <table>
              <tbody>
                <tr>
                  <td className=" pb-2">وضعیت دوره :</td>
                  <td className="text-light pb-2">
                    {" "}
                    {chooseSelection(
                      "statusDtos",
                      information.CourseStatus,
                      "statusName",
                    )}
                  </td>
                </tr>
                <tr>
                  <td className="pe-1 pb-2"> شناسه کلاس :</td>
                  <td className="text-light pb-2">
                    {" "}
                    {chooseSelection(
                      "classRoomDtos",
                      information.ClassId,
                      "classRoomName",
                    )}
                  </td>
                </tr>
                <tr>
                  <td className="pe-1 pb-2"> شناسه ترم :</td>
                  <td className="text-light pb-2">
                    {" "}
                    {chooseSelection(
                      "termDtos",
                      information.TremId,
                      "termName",
                    )}{" "}
                  </td>
                </tr>
                <tr>
                  <td className="pe-1 pb-2 "> آدرس یکتای دوره :</td>
                  <td className="text-light pb-2">
                    {" "}
                    {information.UniqeUrlString}{" "}
                  </td>
                </tr>
              </tbody>
            </table>
          </Col>
        </Row>
      </CardBody>
      <CardBody className="invoice-padding  m-0 p-0  ">
        <CardText className="text-primary font-bold ">
          اطلاعات سئو دوره
        </CardText>
        <hr className="invoice-spacing" />

        <Row xl={4}>
          <Col className="   p-1  ">
            <table>
              <tbody>
                <tr>
                  <td className=" pe-1 pb-2"> عنوان گوگل دوره :</td>
                  <td className="text-light pb-2">{information.GoogleTitle}</td>
                </tr>
                <tr>
                  <td className=" pb-2">پیش نیاز دوره :</td>
                  <td className="text-light pb-2">
                    {information.CoursePrerequisiteId}{" "}
                  </td>
                </tr>

                <tr className="pe-1">عکس دوره :</tr>
                <tr>
                  <img src={information.Image} />
                </tr>
              </tbody>
            </table>
          </Col>
          <Col className="p-1" xl={6}>
            <table>
              <tbody>
                <tr>
                  <td className=" pb-2"> گوگل اسکیما :</td>
                  <td className="text-light pb-2">
                    {" "}
                    {information.GoogleSchema}{" "}
                  </td>
                </tr>
              </tbody>
            </table>
          </Col>
        </Row>
      </CardBody>
      <CardBody className="invoice-padding  m-0 p-0  ">
        <CardText className="text-primary font-bold ">تکنولوژي دوره</CardText>
        <hr className="invoice-spacing" />

        <Row className="py-1" xl={4}>
          <div className="d-flex gap-1">
            {information.Tech?.map((value, index) => {
              return (
                <Badge key={index} className="p-1" color="light-primary">
                  {value.label}
                </Badge>
              );
            })}
          </div>
        </Row>
      </CardBody>
    </Card>
  );
};

export default PreviewCard;
