import { useSelector } from "react-redux";
import { Card, CardBody, CardText, Row, Col, Badge } from "reactstrap";

import { setCourse } from "../../../redux/course-creation/CourseCreationState";
import convertDate2 from "../../../@core/components/convertDate/ConvertDate2";
import useCreateCourse from "../../../core/hooks/course/UseCreateCourseStep1";

import Output from "editorjs-react-renderer";

// نمایش توضیحات Editor.js
const CoursePreview = ({ describe }) => {
  if (!describe) {
    return <p>توضیحاتی ثبت نشده است.</p>;
  }

  let editorData;

  try {
    editorData = typeof describe === "string" ? JSON.parse(describe) : describe;
  } catch (error) {
    console.error("Invalid Editor.js data:", error);
    return <p>فرمت توضیحات معتبر نیست.</p>;
  }

  if (!editorData?.blocks || !Array.isArray(editorData.blocks)) {
    return <p>محتوایی برای نمایش وجود ندارد.</p>;
  }

  return (
    <div className="course-description">
      <Output data={editorData} />
    </div>
  );
};

const PreviewCard = ({ data }) => {
  const selector = useSelector(setCourse);
  const information = selector?.payload?.CourseCreation ?? {};

  const { data: courseData } = useCreateCourse();

  const chooseSelection = (field, id, label, idField = "id") => {
    const response = courseData?.[field] ?? [];

    const selectedId = typeof id === "object" && id !== null ? id[idField] : id;

    const result = response.find(
      (value) => String(value[idField]) === String(selectedId),
    );

    return result?.[label] ?? "یافت نشد";
  };

  return (
    <Card className="invoice-preview-card">
      <CardBody className="invoice-padding m-0 p-0">
        <CardText className="text-primary font-bold">
          اضافه کردن اطلاعات دوره
        </CardText>

        <hr className="invoice-spacing" />

        <Row xl={7}>
          <Col className="p-1">
            <table className="table-auto">
              <tbody>
                <tr>
                  <td className="pe-1 pb-2">عنوان دوره :</td>
                  <td className="text-light pb-2">{information.Title}</td>
                </tr>

                <tr>
                  <td className="pb-2">هزینه دوره :</td>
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

                <tr>
                  <td className="pe-1 pb-2" colSpan="2">
                    توضیحات دوره :
                  </td>
                </tr>

                <tr>
                  <td colSpan="2" className="text-light pt-1 pb-3">
                    <CoursePreview describe={information.Describe} />
                  </td>
                </tr>
              </tbody>
            </table>
          </Col>

          <Col className="p-1" xl={6}>
            <table>
              <tbody>
                <tr>
                  <td className="pb-2">توضیحات کوتاه :</td>
                  <td className="text-light pb-2">
                    {information.MiniDescribe}
                  </td>
                </tr>

                <tr>
                  <td className="pe-1 pb-2">شماره پرداخت فعلی دوره :</td>
                  <td className="text-light pb-2">
                    {information.CurrentCoursePaymentNumber}
                  </td>
                </tr>

                <tr>
                  <td className="pe-1 pb-2">تعداد جلسات دوره :</td>
                  <td className="text-light pb-2">
                    {information.SessionNumber}
                  </td>
                </tr>

                <tr>
                  <td className="pe-1 pb-2">زمان پایان دوره :</td>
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

      <CardBody className="invoice-padding m-0 p-0">
        <CardText className="text-primary font-bold">
          اضافه کردن جزئیات دوره
        </CardText>

        <hr className="invoice-spacing" />

        <Row xl={7}>
          <Col className="p-1">
            <table>
              <tbody>
                <tr>
                  <td className="pe-1 pb-2">نوع دوره :</td>
                  <td className="text-light pb-2">
                    {chooseSelection(
                      "courseTypeDtos",
                      information.CourseTypeId,
                      "typeName",
                    )}
                  </td>
                </tr>

                <tr>
                  <td className="pb-2">سطح دوره :</td>
                  <td className="text-light pb-2">
                    {chooseSelection(
                      "courseLevelDtos",
                      information.CourseLvlId,
                      "levelName",
                    )}
                  </td>
                </tr>

                <tr>
                  <td className="pe-1 pb-2">استاد :</td>
                  <td className="text-light pb-2">
                    {chooseSelection(
                      "teachers",
                      information.TeacherId,
                      "fullName",
                      "teacherId",
                    )}
                  </td>
                </tr>

                <tr>
                  <td className="pe-1 pb-2">لینک کوتاه دوره :</td>
                  <td className="text-light pb-2">{information.ShortLink}</td>
                </tr>
              </tbody>
            </table>
          </Col>

          <Col className="p-1" xl={6}>
            <table>
              <tbody>
                <tr>
                  <td className="pb-2">وضعیت دوره :</td>
                  <td className="text-light pb-2">
                    {chooseSelection(
                      "statusDtos",
                      information.CourseStatusId,
                      "statusName",
                    )}
                  </td>
                </tr>

                <tr>
                  <td className="pe-1 pb-2">شناسه کلاس :</td>
                  <td className="text-light pb-2">
                    {chooseSelection(
                      "classRoomDtos",
                      information.ClassId,
                      "classRoomName",
                    )}
                  </td>
                </tr>

                <tr>
                  <td className="pe-1 pb-2">شناسه ترم :</td>
                  <td className="text-light pb-2">
                    {chooseSelection(
                      "termDtos",
                      information.TremId,
                      "termName",
                    )}
                  </td>
                </tr>

                <tr>
                  <td className="pe-1 pb-2">آدرس یکتای دوره :</td>
                  <td className="text-light pb-2">
                    {information.UniqeUrlString}
                  </td>
                </tr>
              </tbody>
            </table>
          </Col>
        </Row>
      </CardBody>

      <CardBody className="invoice-padding m-0 p-0">
        <CardText className="text-primary font-bold">اطلاعات سئو دوره</CardText>

        <hr className="invoice-spacing" />

        <Row xl={4}>
          <Col className="p-1">
            <table>
              <tbody>
                <tr>
                  <td className="pe-1 pb-2">عنوان گوگل دوره :</td>
                  <td className="text-light pb-2">{information.GoogleTitle}</td>
                </tr>

                <tr>
                  <td className="pb-2">پیش نیاز دوره :</td>
                  <td className="text-light pb-2">
                    {information.CoursePrerequisiteId}
                  </td>
                </tr>

                <tr>
                  <td className="pe-1 pb-2" colSpan="2">
                    عکس دوره :
                  </td>
                </tr>

                <tr>
                  <td colSpan="2">
                    {information.Image && (
                      <img
                        src={information.Image}
                        alt="Course"
                        className="img-fluid"
                      />
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </Col>

          <Col className="p-1" xl={6}>
            <table>
              <tbody>
                <tr>
                  <td className="pb-2">گوگل اسکیما :</td>
                  <td className="text-light pb-2">
                    {information.GoogleSchema}
                  </td>
                </tr>
              </tbody>
            </table>
          </Col>
        </Row>
      </CardBody>

      <CardBody className="invoice-padding m-0 p-0">
        <CardText className="text-primary font-bold">تکنولوژی دوره</CardText>

        <hr className="invoice-spacing" />

        <Row className="py-1" xl={4}>
          <div className="d-flex gap-1 flex-wrap">
            {information.Tech?.map((value, index) => (
              <Badge key={index} className="p-1" color="light-primary">
                {value.label}
              </Badge>
            ))}
          </div>
        </Row>
      </CardBody>
    </Card>
  );
};

export default PreviewCard;
