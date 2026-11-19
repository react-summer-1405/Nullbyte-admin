import { Home, Circle, Book } from "react-feather";

export default [
  {
    id: "home",
    title: "داشبورد",
    icon: <Home size={20} />,
    navLink: "/home",
  },
  {
    id: "courseManagement",
    title: "مدیریت دوره ها",
    icon: <Book size={20} />,
    navLink: "/courses/add",
    children: [
      {
        id: "courseCreation",
        title: "ساخت دوره",
        navLink: "/courses/add",
        icon: <Circle size={12} />,
      },
    ],
  },
];
