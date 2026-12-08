import {
  AlignJustify,
  Award,
  Book,
  Briefcase,
  Calendar,
  CreditCard,
  Eye,
  Heart,
  MessageSquare,
  Package,
  Send,
  ShoppingBag,
  Star,
  Truck,
  UserCheck,
  Users,
} from "react-feather";
import { Row, Col, Nav, NavItem, NavLink, Spinner } from "reactstrap";
import StatsVertical from "../../@core/components/widget/stats/StatsVertical";

import SideBar from "./SideBar";
import Navbar from "./NavBar";
import { Outlet } from "react-router-dom";
import UseGEtCourse from "../../core/hooks/course/UseGetCourse";

const CourseDetail = () => {
  const { data, isPending } = UseGEtCourse(
    "91ff86d2-2830-4c4c-883a-c70ed0ffb329",
  );
  const response = data ?? [];
  return (
    <>
      {!isPending && (
        <div className="  d-flex justify-content-start ">
          <Row className="match-height mb-0 ">
            <SideBar courseId={"91ff86d2-2830-4c4c-883a-c70ed0ffb329"} />
            <Col md="9" xs="12">
              <Navbar courseId={"91ff86d2-2830-4c4c-883a-c70ed0ffb329"} />
            </Col>
            <Col>
              <Outlet />
            </Col>
          </Row>
        </div>
      )}
      {isPending && (
        <div className="d-flex justify-content-center align-item-center">
          <Spinner color="primary" />
        </div>
      )}
    </>
  );
};
export default CourseDetail;
