
import {
  Video,
  FileText,
  Home,
  Airplay,
  Circle,
  Users,
  MessageSquare,
  Calendar,
} from "react-feather";

export default [
  {
    id: "home",
    title: "داشبورد",
    icon: <Home size={20} />,
    navLink: "/dashboard",
  },
  {
    id: "courseManagement",
    title: "مدیریت دوره‌ ها",
    icon: <Airplay size={20} />,
    children: [
      {
        id: "courseCreation",
        title: "ساخت دوره",
        navLink: "/courses/add",
        icon: <Circle size={12} />,
      },
      {
        id: "courseList",
        title: "لیست دوره‌ ها",
        icon: <Circle size={12} />,
        navLink: "/CourseManagement",
      },
      {
        id: "technologyManagement",
        title: "مدیریت تکنولوژی‌ ها",
        icon: <Circle size={12} />,
        navLink: "/TechnologyManagement",
      },
      {
        id: "statusManagement",
        title: "مدیریت وضعیت دوره‌ ها",
        icon: <Circle size={12} />,
        navLink: "/StatusManagement",
      },
      {
        id: "courseLevelManagement",
        title: "مدیریت سطح دوره‌ ها",
        icon: <Circle size={12} />,
        navLink: "/CourseLevelManagement",
      },
      {
        id: "department",
        title: "مدیریت بخش ها",
        icon: <Circle size={12} />,
        navLink: "/department",
      },
      {
        id: "classRoom",
        title: "مدیریت کلاس ها",
        icon: <Circle size={12} />,
        navLink: "/classroom",
      },
      {
        id: "trem",
        title: "مدیریت ترم ها",
        icon: <Circle size={12} />,
        navLink: "/trem",
      },
    ],
  },
  {
    id: "newsManagement",
    title: "مدیریت اخبار",
    icon: <FileText size={20} />,
    children: [
      {
        id: "newsList",
        title: "لیست اخبار",
        icon: <Circle size={12} />,
        navLink: "/NewsManagement",
      },
      {
        id: "addNews",
        title: "افزودن مقاله",
        icon: <Circle size={12} />,
        navLink: "/AddNews",
      },
      {
        id: "NewsCategory",
        title: "دسته بندی مقالات",
        icon: <Circle size={12} />,
        navLink: "/NewsCategory",
      },
    ],
  },
  {
    id: "users",
    title: "کاربران",
    icon: <Users size={20} />,
    navLink: "/apps/user/list",
  },
  {
    id: "buildings",
    title: "مدیریت ساختمان‌ها",
    icon: <Home size={20} />,
    navLink: "/apps/building/list",
  },
  {
    id: "meetingManagement",
    title: "مدیریت جلسات آنلاین",
    icon: <Video size={20} />,
    navLink: "/MeetingManagement",
  },
  {
    id: "comments",
    title: "مدیریت نظرات",
    icon: <MessageSquare size={20} />,
    navLink: "/apps/comments/list",
  },
  {
    id: "scheduleManagement",
    title: "مدیریت بازه زمانی",
    icon: <Calendar size={20} />,
    children: [
      {
        id: "adminSchedule",
        title: "بازه زمانی ادمین",
        icon: <Circle size={12} />,
        navLink: "/Schedule/Admin",
      },
      {
        id: "teacherSchedule",
        title: "بازه زمانی استاد",
        icon: <Circle size={12} />,
        navLink: "/Schedule/Teacher",
      },
      {
        id: "studentSchedule",
        title: "بازه زمانی دانشجو",
        icon: <Circle size={12} />,
        navLink: "/Schedule/Student",
      },
    ],
  },
  {
    id: "ticket",
    title: "تیکت ها",
    icon: <FileText size={20} />,
    navLink: "/tickets",
  },
];
