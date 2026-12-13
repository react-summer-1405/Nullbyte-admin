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
import { Outlet, useParams } from "react-router-dom";
import UseGEtCourse from "../../core/hooks/course/UseGetCourse";
import { param } from "jquery";

const CourseDetail = ({ courseId }) => {
  const params = useParams();
  console.log(params);
  const { data, isPending } = UseGEtCourse(params.id);
  const response = data ?? [];
  return (
    <>
      {!isPending && (
        <div className="  d-flex justify-content-start ">
          <Row className="match-height mb-0 ">
            <SideBar courseId={params.id} />
            <Col md="9" xs="12">
              <Navbar courseId={params.id} />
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
