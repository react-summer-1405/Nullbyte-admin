import { Mail, Home , Users } from "react-feather";

export default [
  {
    id: "home",
    title: "Home",
    icon: <Home size={20} />,
    navLink: "/home",
  },
  {
    id: "secondPage",
    title: "Second Page",
    icon: <Mail size={20} />,
    navLink: "/second-page",
  },
   {
    id: 'users',
    title: 'Users',
    icon: <Users size={20} />,
    navLink: '/apps/user/list'
  },
];
