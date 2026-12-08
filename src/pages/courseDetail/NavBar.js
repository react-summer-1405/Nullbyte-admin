import {
  Row,
  Col,
  Nav,
  NavItem,
  NavLink,
  TabContent,
  TabPane,
  Card,
} from "reactstrap";
import { useState } from "react";
import {
  AlignJustify,
  Book,
  Briefcase,
  CreditCard,
  Package,
  Send,
  UserCheck,
  Users,
} from "react-feather";
import { useNavigate } from "react-router-dom";
import Preview from "./Preview";
import Comment from "./comment/Comment";
import Reserve from "./reserve/Reserve";
import PaymentList from "./payment/PaymentList";
import GroupeList from "./groups/GroupList";
import SocialGroup from "./socialGroup/SocialGroup";
import Assistants from "./assistants/AssistantsList";
import AssistantDutiesList from "./assistantsDuties/AssistantDutiesList";

const Navbar = ({ courseId }) => {
  const [active, setActive] = useState("1");
  const toggle = (tab) => {
    setActive(tab);
  };
  return (
    <>
      <Nav className=" d-flex flex-wrap " pills>
        <NavItem>
          <NavLink
            active={active === "1"}
            onClick={() => {
              toggle("1");
            }}
            className="text-[12px]"
          >
            <AlignJustify size={14} />
            جزئیات دوره
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink
            active={active === "2"}
            onClick={() => {
              toggle("2");
            }}
          >
            <Send size={14} />
            دیدگاه ها
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink
            active={active === "3"}
            onClick={() => {
              toggle("3");
            }}
          >
            <Book size={14} />
            رزرو ها
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink
            active={active === "4"}
            onClick={() => {
              toggle("4");
            }}
          >
            <CreditCard size={14} />
            پرداخت ها
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink
            active={active === "5"}
            onClick={() => {
              toggle("5");
            }}
          >
            <Package size={14} />
            گروه ها
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink
            active={active === "6"}
            onClick={() => {
              toggle("6");
            }}
          >
            <Users size={14} />
            گروه های اجتماعی
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink
            active={active === "7"}
            onClick={() => {
              toggle("7");
            }}
          >
            <UserCheck size={14} />
            دستیاران
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink
            active={active === "8"}
            onClick={() => {
              toggle("8");
            }}
          >
            <Briefcase size={14} />
            وظایف دستیاران
          </NavLink>
        </NavItem>
      </Nav>
      <TabContent className="py-2" activeTab={active}>
        <TabPane tabId={"1"}>
          <Preview courseId={courseId} />
        </TabPane>
        <TabPane tabId={"2"}>
          <Card>
            <Comment courseId={courseId} />
          </Card>
        </TabPane>
        <TabPane tabId={"3"}>
          <Reserve courseId={courseId} />
        </TabPane>
        <TabPane tabId={"4"}>
          <PaymentList />
        </TabPane>
        <TabPane tabId={"5"}>
          <GroupeList id={courseId} />
        </TabPane>
        <TabPane tabId={"6"}>
          <SocialGroup id={courseId} />
        </TabPane>
        <TabPane tabId={"7"}>
          <Assistants courseId={courseId} />
        </TabPane>
        <TabPane tabId={"8"}>
          <AssistantDutiesList courseId={courseId} />
        </TabPane>
      </TabContent>
    </>
  );
};
export default Navbar;
