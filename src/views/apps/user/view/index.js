import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getUser } from "../store";
import { useSelector, useDispatch } from "react-redux";
import UserCoursesTable from "./UserCoursesTable";
import UserReservedCoursesTable from "./UserReservedCoursesTable";
import { Alert, Nav, NavItem, NavLink, TabContent, TabPane } from "reactstrap";
import { User, BookOpen, Calendar } from "react-feather";
import UserInfoCard from "./UserInfoCard";
import "@styles/react/apps/app-users.scss";

const UserView = () => {
  const store = useSelector((state) => state.users);
  const dispatch = useDispatch();

  const { id } = useParams();

  const [active, setActive] = useState("1");

  useEffect(() => {
    dispatch(getUser(Number(id)));
  }, [dispatch, id]);

  const toggleTab = (tab) => {
    if (active !== tab) {
      setActive(tab);
    }
  };

  return (
    <div className="app-user-view">
     <div
  className="d-flex align-items-center gap-1 mb-2"
  dir="rtl"
>
  <h3 className="mb-0">مشخصات کاربری</h3>

  <div className="text-muted">
    <Link to="/">داشبورد</Link>
    {" / "}
    <Link to="/apps/user/list">کاربران</Link>
    {" / "}
    مشخصات کاربری
  </div>
</div>

      <Nav pills className="mb-2 d-flex flex-wrap gap-1">
        <NavItem>
          <NavLink
            active={active === "1"}
            onClick={() => toggleTab("1")}
            className="d-flex align-items-center"
          >
            <User size={16} className="me-50" />
            <span>مشخصات کاربری</span>
          </NavLink>
        </NavItem>

        <NavItem>
          <NavLink
            active={active === "2"}
            onClick={() => toggleTab("2")}
            className="d-flex align-items-center"
          >
            <BookOpen size={16} className="me-50" />
            <span>دوره‌های ثبت‌نام‌شده</span>
          </NavLink>
        </NavItem>

        <NavItem>
          <NavLink
            active={active === "3"}
            onClick={() => toggleTab("3")}
            className="d-flex align-items-center"
          >
            <Calendar size={16} className="me-50" />
            <span>دوره‌های رزروشده</span>
          </NavLink>
        </NavItem>
      </Nav>

      <TabContent activeTab={active}>
        <TabPane tabId="1">
          {store.selectedUser &&
          Number(store.selectedUser.id) === Number(id) ? (
            <UserInfoCard selectedUser={store.selectedUser} />
          ) : (
            <Alert color="secondary">اطلاعات کاربر هنوز دریافت نشده است.</Alert>
          )}
        </TabPane>

        <TabPane tabId="2">
          {store.selectedUser &&
          Number(store.selectedUser.id) === Number(id) ? (
            <UserCoursesTable selectedUser={store.selectedUser} />
          ) : (
            <Alert color="secondary">اطلاعات کاربر هنوز دریافت نشده است.</Alert>
          )}
        </TabPane>

        <TabPane tabId="3">
          {store.selectedUser &&
          Number(store.selectedUser.id) === Number(id) ? (
            <UserReservedCoursesTable selectedUser={store.selectedUser} />
          ) : (
            <Alert color="secondary">اطلاعات کاربر هنوز دریافت نشده است.</Alert>
          )}
        </TabPane>
      </TabContent>
    </div>
  );
};

export default UserView;
