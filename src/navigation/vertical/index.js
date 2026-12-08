import { Mail, Home, Airplay, Circle ,Users,MessageSquare, Calendar  } from "react-feather";

export default [
  {
    id: "home",
    title: "Home",
    icon: <Home size={20} />,
    navLink: "/home",
  },
  {
    id: "courseManagement",
    title: "مدیریت دوره‌ ها",
    icon: <Airplay size={20} />,
    children: [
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
    ],
  },
  {
    id: "newsManagement",
    title: "مدیریت اخبار",
    icon: <Airplay size={20} />,
    children: [
      {
        id: "newsList",
        title: "لیست اخبار",
        icon: <Circle size={12} />,
        navLink: "/NewsManagement",
      },
      
      {
        id: "addNews",
        title: "افزودن خبر",
        icon: <Circle size={12} />,
        navLink: "/AddNews",
      },
    ],
  },
  {
    id: "secondPage",
    title: "Second Page",
    icon: <Mail size={20} />,
    navLink: "/second-page",
  },
  {
    id: "samplePage",
    title: "Sample Page",
    icon: <Airplay size={20} />,
    children: [
      {
        id: "invoiceList",
        title: "List",
        icon: <Circle size={12} />,
        navLink: "/apps/invoice/list",
      },
    ],
  },
  {
  id: 'users',
  title: 'کاربران',
  icon: <Users size={20} />,
  navLink: '/apps/user/list'
},
{
  id: "buildings",
  title: "مدیریت ساختمان‌ها",
  icon: <Home size={20} />,
  navLink: "/apps/building/list",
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

];
