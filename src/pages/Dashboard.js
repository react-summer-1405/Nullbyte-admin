
import { useContext, useEffect } from "react";

import {
  Users,
  UserCheck,
  BookOpen,
  CreditCard,
} from "react-feather";

import { Col, Row } from "reactstrap";

import { ThemeColors } from "@src/utility/context/ThemeColors";

import NewsStatCard from "@components/dashboard/NewsStatCard";
import ApexDonutChart from "@components/dashboard/ApexDonutChart";
import ApexRadialBarChart from "@components/dashboard/ApexRadialbar";
import SupportTracker from "@components/dashboard/SupportTracker";
import DataTableWithButtons from "@components/dashboard/DataTableWithButtons";
import DataTableArticles from "@components/dashboard/DataTableArticles";
import CourseStatusChart from "@components/dashboard/CourseStatusChart";
import ApexTechnologyChart from "@components/dashboard/ApexTechnologyChart";
import CardCongratulations from "@components/dashboard/CardCongratulations";
import CourseLevelCount from "@components/courseManagement/courseLevel/CourseLevelCount";

import useUsers from "@src/@core/hooks/useUsers";
import useTeachers from "@src/@core/hooks/useTeachers";
import useCourses from "@src/@core/hooks/useCourses";
import useTechnologies from "@src/@core/hooks/useTechnologies";

import { testMeetingsConnection } from "@src/services/meetingService";

const Dashboard = () => {
  const { colors } = useContext(ThemeColors);

  // تست اتصال به Appwrite
  useEffect(() => {
    testMeetingsConnection();
  }, []);

  const {
    data: usersData,
    isLoading: usersLoading,
    isError: usersError,
  } = useUsers();

  const {
    data: teachersData,
    isLoading: teachersLoading,
    isError: teachersError,
  } = useTeachers();

  const {
    data: coursesData,
    isLoading: coursesLoading,
    isError: coursesError,
  } = useCourses();

  const {
    data: technologiesData,
    isLoading: technologiesLoading,
    isError: technologiesError,
  } = useTechnologies();

  const cardStyle = {
    height: "90px",
  };

  return (
    <div>
      <Row className="align-items-stretch">
        <Col xl="3" md="6" sm="12" className="mb-2">
          <NewsStatCard
            title="کل کاربران"
            value={
              usersLoading
                ? "0"
                : usersError
                  ? "خطا"
                  : usersData?.totalCount ?? 0
            }
            icon={Users}
            color={colors.primary.main}
            style={cardStyle}
          />
        </Col>

        <Col xl="3" md="6" sm="12" className="mb-2">
          <NewsStatCard
            title="تعداد اساتید"
            value={
              teachersLoading
                ? "0"
                : teachersError
                  ? "خطا"
                  : teachersData?.length ?? 0
            }
            icon={UserCheck}
            color={colors.primary.main}
            style={cardStyle}
          />
        </Col>

        <Col xl="3" md="6" sm="12" className="mb-2">
          <NewsStatCard
            title="کل دوره‌ها"
            value={
              coursesLoading
                ? "0"
                : coursesError
                  ? "خطا"
                  : coursesData?.totalCount ?? 0
            }
            icon={BookOpen}
            color={colors.primary.main}
            style={cardStyle}
          />
        </Col>

        <Col xl="3" md="6" sm="12" className="mb-2">
          <NewsStatCard
            title="مجموع درآمدها (تومان)"
            value={6555555}
            icon={CreditCard}
            color={colors.primary.main}
            style={cardStyle}
          />
        </Col>
      </Row>

      <Row className="align-items-stretch">
        <Col xl="6" md="6" sm="12" className="mb-2">
          <CardCongratulations />
        </Col>

        <Col xl="3" md="6" sm="12" className="mb-2">
          <CourseLevelCount
            count={5}
            title="تعداد کل سطح‌های دوره"
            chartName="سطح‌های ثبت شده"
            chartData={[3, 4, 3, 5, 4, 6, 5]}
          />
        </Col>

        <Col xl="3" md="6" sm="12" className="mb-2">
          <CourseLevelCount
            count={8}
            title="تعداد کل تکنولوژی‌ها"
            chartName="تکنولوژی‌های ثبت شده"
            chartData={[2, 3, 2, 5, 4, 7, 8]}
          />
        </Col>
      </Row>

      <Row className="align-items-stretch">
        <Col xl="6" lg="12" className="mb-2 d-flex">
          <div className="w-100">
            <ApexRadialBarChart usersData={usersData} />
          </div>
        </Col>

        <Col xl="6" lg="12" className="mb-2 d-flex">
          <div className="w-100">
            <ApexDonutChart usersData={usersData} />
          </div>
        </Col>

        <Col xl="6" lg="12" className="mb-2 d-flex">
          <div className="w-100">
            <CourseStatusChart coursesData={coursesData} />
          </div>
        </Col>

        <Col xl="6" lg="12" className="mb-2 d-flex">
          <div className="w-100">
            <SupportTracker
              primary={colors.primary.main}
              danger={colors.danger.main}
            />
          </div>
        </Col>
      </Row>

      <Row className="align-items-stretch">
        <Col xl="6" lg="12" className="mb-2 d-flex">
          <div className="w-100">
            <ApexTechnologyChart
              technologiesData={technologiesData}
              coursesData={coursesData}
              isLoading={technologiesLoading || coursesLoading}
              isError={technologiesError || coursesError}
            />
          </div>
        </Col>

        <Col xl="6" lg="12" className="mb-2 d-flex">
          <div className="w-100">
            <DataTableWithButtons />
          </div>
        </Col>
      </Row>

      <Row>
        <Col xl="12" lg="12" className="mb-2">
          <DataTableArticles />
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
