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

const Dashboard = lazy(() => import("../../pages/Dashboard"));
const CourseManagement = lazy(() => import("../../pages/CourseManagement"));
const TechnologyManagement = lazy(() =>
  import("../../pages/TechnologyManagement"),
);
const StatusManagement = lazy(() => import("../../pages/StatusManagement"));
const CourseLevelManagement = lazy(() =>
  import("../../pages/CourseLevelManagement"),
);
const NewsManagement = lazy(() =>
  import("../../pages/newsManagement/NewsManagement"),
);
const AddNews = lazy(() => import("../../pages/newsManagement/AddNewsPage"));
const EditNews = lazy(() => import("../../pages/newsManagement/EditNewsPage"));
const NewsCategory = lazy(() =>
  import("../../pages/newsManagement/NewsCategoryPage"),
);
const NewsDetails = lazy(() =>
  import("../../pages/newsManagement/NewsDetailsPage"),
);
const SecondPage = lazy(() => import("../../pages/SecondPage"));
const Login = lazy(() => import("../../pages/Login"));
const Register = lazy(() => import("../../pages/Register"));
const ForgotPassword = lazy(() => import("../../pages/ForgotPassword"));
const Error = lazy(() => import("../../pages/Error"));
const Sample = lazy(() => import("../../pages/Sample"));
const CourseCreation = lazy(() =>
  import("../../pages/courseCreation/CourseCreation"),
);
const CourseDetail = lazy(() =>
  import("../../pages/courseDetail/CourseDetail"),
);
const Preview = lazy(() => import("../../pages/courseDetail/Preview"));
const UserList = lazy(() => import("../../views/apps/user/list"));
const UserView = lazy(() => import("../../views/apps/user/view"));
const BuildingsList = lazy(() => import("../../views/apps/building/list"));
const CommentsList = lazy(() => import("../../views/apps/comments/list"));

// ** Merge Routes
const Routes = [
  {
    path: "/",
    index: true,
    element: <Navigate replace to={DefaultRoute} />,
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
  { path: "/courses/add", element: <CourseCreation /> },
  {
    path: "/courses/detail",
    element: <CourseDetail />,
    children: [{ path: "preview", elements: <Preview /> }],
  },
  {
    path: "/sample",
    element: <Sample />,
  },
  {
    path: "/second-page",
    element: <SecondPage />,
  },
  {
    path: "/apps/user/list",
    element: <UserList />,
  },
  {
    path: "/apps/user/view/:id",
    element: <UserView />,
  },
  {
    path: "/apps/building/list",
    element: <BuildingsList />,
  },
  {
    path: "/apps/comments/list",
    element: <CommentsList />,
  },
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
];

const getRouteMeta = (route) => {
  if (isObjEmpty(route.element.props)) {
    if (route.meta) {
      return { routeMeta: route.meta };
    } else {
      return {};
    }
  }
};

// ** Return Filtered Array of Routes & Paths
const MergeLayoutRoutes = (layout, defaultLayout) => {
  const LayoutRoutes = [];

  if (Routes) {
    Routes.filter((route) => {
      let isBlank = false;
      // ** Checks if Route layout or Default layout matches current layout
      if (
        (route.meta && route.meta.layout && route.meta.layout === layout) ||
        ((route.meta === undefined || route.meta.layout === undefined) &&
          defaultLayout === layout)
      ) {
        const RouteTag = PublicRoute;

        // ** Check for public or private route
        if (route.meta) {
          route.meta.layout === "blank" ? (isBlank = true) : (isBlank = false);
        }
        if (route.element) {
          const Wrapper =
            // eslint-disable-next-line multiline-ternary
            isObjEmpty(route.element.props) && isBlank === false
              ? // eslint-disable-next-line multiline-ternary
                LayoutWrapper
              : Fragment;

          route.element = (
            <Wrapper {...(isBlank === false ? getRouteMeta(route) : {})}>
              <RouteTag route={route}>{route.element}</RouteTag>
            </Wrapper>
          );
        }

        // Push route to LayoutRoutes
        LayoutRoutes.push(route);
      }
      return LayoutRoutes;
    });
  }
  return LayoutRoutes;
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
