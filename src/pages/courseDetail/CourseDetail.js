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
import { Row, Col, Nav, NavItem, NavLink } from "reactstrap";
import StatsVertical from "../../@core/components/widget/stats/StatsVertical";

import SideBar from "./SideBar";
import Navbar from "./NavBar";
import { Outlet } from "react-router-dom";
import UseGEtCourse from "../../core/hooks/course/UseGetCourse";

const CourseDetail = () => {
  const { data } = UseGEtCourse();
  const response = data ?? [];
  return (
    <div className="  d-flex justify-content-start ">
      <Row className="match-height mb-0 ">
        <SideBar />
        <Col md="9" xs="12">
          <Navbar />
        </Col>
        <Col>
          <Outlet />
        </Col>
      </Row>
    </div>
  );
};
export default CourseDetail;
