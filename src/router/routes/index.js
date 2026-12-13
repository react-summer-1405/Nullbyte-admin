
// ** React Imports
import { Fragment, lazy } from "react";
import { Navigate } from "react-router-dom";

// ** Layouts
import BlankLayout from "@layouts/BlankLayout";
import VerticalLayout from "@src/layouts/VerticalLayout";
import HorizontalLayout from "@src/layouts/HorizontalLayout";
import LayoutWrapper from "@src/@core/layouts/components/layout-wrapper";

// ** Route Components
import PublicRoute from "@components/routes/PublicRoute";

// ** Utils
import { isObjEmpty } from "@utils";
import { elements } from "chart.js";

const getLayout = {
  blank: <BlankLayout />,
  vertical: <VerticalLayout />,
  horizontal: <HorizontalLayout />,
};

// ** Document title
const TemplateTitle = "%s - Vuexy React Admin Template";

// ** Default Route
const DefaultRoute = "/dashboard";

// ** Main Pages
const Dashboard = lazy(() => import("../../pages/Dashboard"));
const CourseManagement = lazy(() =>
  import("../../pages/CourseManagement")
);
const TechnologyManagement = lazy(() =>
  import("../../pages/TechnologyManagement")
);
const StatusManagement = lazy(() =>
  import("../../pages/StatusManagement")
);
const CourseLevelManagement = lazy(() =>
  import("../../pages/CourseLevelManagement")
);

// ** News Pages
const NewsManagement = lazy(() =>
  import("../../pages/newsManagement/NewsManagement")
);
const AddNews = lazy(() =>
  import("../../pages/newsManagement/AddNewsPage")
);
const EditNews = lazy(() =>
  import("../../pages/newsManagement/EditNewsPage")
);
const NewsCategory = lazy(() =>
  import("../../pages/newsManagement/NewsCategoryPage")
);
const NewsDetails = lazy(() =>
  import("../../pages/newsManagement/NewsDetailsPage")
);

// ** Other Pages
const SecondPage = lazy(() => import("../../pages/SecondPage"));
const Login = lazy(() => import("../../pages/Login"));
const Register = lazy(() => import("../../pages/Register"));
const ForgotPassword = lazy(() => import("../../pages/ForgotPassword"));
const Error = lazy(() => import("../../pages/Error"));
const Sample = lazy(() => import("../../pages/Sample"));

// ** Course Pages
const CourseCreation = lazy(() =>
  import("../../pages/courseCreation/CourseCreation")
);
const CourseDetail = lazy(() =>
  import("../../pages/courseDetail/CourseDetail")
);
const Preview = lazy(() => import("../../pages/courseDetail/Preview"));
const UserList = lazy(() => import("../../views/apps/user/list"));
const UserView = lazy(() => import("../../views/apps/user/view"));
const BuildingsList = lazy(() => import("../../views/apps/building/list"));
const CommentsList = lazy(() => import("../../views/apps/comments/list"));
const Calendar = lazy(() => import("../../views/apps/calendar"));
const Department = lazy(() => import("../../pages/department/Departmant"));
const TicketList = lazy(() => import("../../views/apps/tickets/list"));
const TicketDetail = lazy(() => import("../../views/apps/tickets/detail"));
const Trem = lazy(() => import("../../pages/trem/Trem"));
const ClassRoom = lazy(() => import("../../pages/classRoom/ClassRoom"));
const Preview = lazy(() =>
  import("../../pages/courseDetail/Preview")
);

// ** User Pages
const UserList = lazy(() =>
  import("../../views/apps/user/list")
);
const UserView = lazy(() =>
  import("../../views/apps/user/view")
);

// ** Building and Comments
const BuildingsList = lazy(() =>
  import("../../views/apps/building/list")
);
const CommentsList = lazy(() =>
  import("../../views/apps/comments/list")
);

// ** Online Meeting Pages
const MeetingManagement = lazy(() =>
  import("../../pages/meetingManagement/MeetingManagement")
);
const MeetingRoom = lazy(() =>
  import("../../pages/meetingManagement/MeetingRoom")
);

// ** Other Management Pages
const Calendar = lazy(() =>
  import("../../views/apps/calendar")
);
const Department = lazy(() =>
  import("../../pages/department/Departmant")
);
const TicketList = lazy(() =>
  import("../../views/apps/tickets/list")
);
const TicketDetail = lazy(() =>
  import("../../views/apps/tickets/detail")
);
const Trem = lazy(() =>
  import("../../pages/trem/Trem")
);

// ** Merge Routes
const Routes = [
  {
    path: "/",
    index: true,
    element: (
      <Navigate
        replace
        to={localStorage.getItem("token") ? DefaultRoute : "/login"}
      />
    ),
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
  {
    path: "/CourseManagement",
    element: <CourseManagement />,
  },
  {
    path: "/TechnologyManagement",
    element: <TechnologyManagement />,
  },
  {
    path: "/StatusManagement",
    element: <StatusManagement />,
  },
  {
    path: "/CourseLevelManagement",
    element: <CourseLevelManagement />,
  },
  {
    path: "/NewsManagement",
    element: <NewsManagement />,
  },
  {
    path: "/AddNews",
    element: <AddNews />,
  },
  {
    path: "/EditNews/:id",
    element: <EditNews />,
  },
  {
    path: "/NewsCategory",
    element: <NewsCategory />,
  },
  {
    path: "/NewsDetails/:id",
    element: <NewsDetails />,
  },
  {
    path: "/courses/add",
    element: <CourseCreation />,
  },
  {
    path: "/courses/detail/",
    element: <CourseDetail />,
    children: [
      {
        path: "preview/:id",
        element: <Preview />,
      },
    ],
  },
  {
    path: "/sample",
    element: <Sample />,
  },
  {
    path: "/second-page",
    element: <SecondPage />,
  },

  // ** User Routes
  {
    path: "/apps/user/list",
    element: <UserList />,
  },
  {
    path: "/apps/user/view/:id",
    element: <UserView />,
  },

  // ** Building Routes
  {
    path: "/apps/building/list",
    element: <BuildingsList />,
  },

  // ** Comments Routes
  {
    path: "/apps/comments/list",
    element: <CommentsList />,
  },

  // ** Online Meeting Routes
  {
    path: "/MeetingManagement",
    element: <MeetingManagement />,
  },
  {
    path: "/meeting-room/:meetingId",
    element: <MeetingRoom />,
  },

  // ** Department Route
  {
    path: "/department",
    element: <Department />,
  },

  // ** Schedule Routes
  {
    path: "/Schedule/Admin",
    element: <Calendar mode="admin" />,
  },
  {
    path: "/Schedule/Teacher",
    element: <Calendar mode="teacher" />,
  },
  {
    path: "/Schedule/Student",
    element: <Calendar mode="student" />,
  },

  // ** Ticket Routes
  {
    path: "/tickets",
    element: <TicketList />,
  },
  {
    path: "/tickets/detail/:id",
    element: <TicketDetail />,
  },

  // ** Authentication Routes
  {
    path: "/login",
    element: <Login />,
    meta: {
      layout: "blank",
    },
  },
  {
    path: "/register",
    element: <Register />,
    meta: {
      layout: "blank",
    },
  },
  {
    path: "/forgot-password",
    element: <ForgotPassword />,
    meta: {
      layout: "blank",
    },
  },

  // ** Error Routes
  {
    path: "/error",
    element: <Error />,
    meta: {
      layout: "blank",
    },
  },
  {
    path: "*",
    element: <Error />,
    meta: {
      layout: "blank",
    },
  },

  // ** Term Route
  {
    path: "/trem",
    element: <Trem />,
  },
  {
    path: "/classroom",
    element: <ClassRoom />,
  },
];

const getRouteMeta = (route) => {
  return route.meta ? { routeMeta: route.meta } : {};
};

const MergeLayoutRoutes = (layout, defaultLayout) => {
  return Routes.filter((route) => {
    return (
      (route.meta?.layout && route.meta.layout === layout) ||
      (!route.meta?.layout && defaultLayout === layout)
    );
  }).map((route) => {
    const isBlank = route.meta?.layout === "blank";

    const Wrapper = isBlank ? Fragment : LayoutWrapper;

    const originalElement = route.element;

    return {
      ...route,
      element: (
        <Wrapper {...(!isBlank ? getRouteMeta(route) : {})}>
          <PublicRoute route={route}>{originalElement}</PublicRoute>
        </Wrapper>
      ),
    };
  });
};

const getRoutes = (layout) => {
  const defaultLayout = layout || "vertical";
  const layouts = ["vertical", "horizontal", "blank"];

  const AllRoutes = [];

  layouts.forEach((layoutItem) => {
    const LayoutRoutes = MergeLayoutRoutes(layoutItem, defaultLayout);

    AllRoutes.push({
      path: "/",
      element: getLayout[layoutItem] || getLayout[defaultLayout],
      children: LayoutRoutes,
    });
  });

  return AllRoutes;
};

export { DefaultRoute, TemplateTitle, Routes, getRoutes };
