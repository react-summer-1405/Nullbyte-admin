// ** React Imports
import { Fragment } from "react";
import { Link } from "react-router-dom";

// ** Custom Components
import Avatar from "@components/avatar";

// ** Store & Actions
import { store } from "@store/store";
// import { deleteInvoice } from '../store'

// ** Reactstrap Imports
import {
  Badge,
  DropdownItem,
  DropdownMenu,
  DropdownToggle,
  UncontrolledTooltip,
  UncontrolledDropdown,
} from "reactstrap";

// ** Third Party Components
import {
  Eye,
  Send,
  Edit,
  Copy,
  Save,
  Info,
  Trash,
  PieChart,
  Download,
  TrendingUp,
  CheckCircle,
  MoreVertical,
  ArrowDownCircle,
  Check,
} from "react-feather";
import { useMutation } from "@tanstack/react-query";
import { acceptComment } from "../../../../core/Post";
import AcceptButton from "../AcceptComment";
import ReplyComment from "../ReplyComment";

// ** Vars
const invoiceStatusObj = {
  Sent: { color: "light-secondary", icon: Send },
  Paid: { color: "light-success", icon: CheckCircle },
  Draft: { color: "light-primary", icon: Save },
  Downloaded: { color: "light-info", icon: ArrowDownCircle },
  "Past Due": { color: "light-danger", icon: Info },
  "Partial Payment": { color: "light-warning", icon: PieChart },
};

// ** renders client column
const renderClient = (row) => {
  const stateNum = Math.floor(Math.random() * 6),
    states = [
      "light-success",
      "light-danger",
      "light-warning",
      "light-info",
      "light-primary",
      "light-secondary",
    ],
    color = states[stateNum];

  if (row.avatar.length) {
    return <Avatar className="me-50" img={row.avatar} width="32" height="32" />;
  } else {
    return (
      <Avatar
        color={color}
        className="me-50"
        content={row.client ? row.client.name : "John Doe"}
        initials
      />
    );
  }
};

// ** Table columns
export const columns = [
  {
    name: "نویسنده",
    sortable: true,
    minWidth: "100px",
    sortField: "client.name",
    cell: (row) => row.author,
    // selector: row => row.client.name,
  },
  {
    name: " عنوان دیدگاه",
    sortable: true,
    minWidth: "140px",
    sortField: "total",
    // selector: row => row.total,
    cell: (row) => <span className="text-truncate">{row.title}</span>,
  },
  {
    sortable: true,
    minWidth: "180px",
    name: " متن دیدگاه",
    sortField: "dueDate",
    cell: (row) => {
      return <span className="text-truncate"> {row.describe} </span>;
    },
    // selector: row => row.dueDate
  },
  {
    sortable: true,
    name: " وضعیت",
    minWidth: "110px",
    sortField: "balance",
    // selector: row => row.balance,
    cell: (row) => {
      return row.accept ? (
        <Badge color="light-success" pill>
          تائید شده
        </Badge>
      ) : (
        <Badge color="Secondary" pill>
          در انتظار تائید
        </Badge>
      );
    },
  },
  {
    name: "عملیات",
    minWidth: "110px",
    cell: (row) => (
      <div dir="ltr" className="">
        <ReplyComment row={row} />
        {row.accept ? "" : <Check onClick={() => AcceptButton(row.id)} />}
        {/* <Link id={`pw-tooltip-${row.id}`}>
          <Eye size={17} className="mx-1" />
        </Link>
        <UncontrolledTooltip placement="top" target={`pw-tooltip-${row.id}`}>
          Preview Invoice
        </UncontrolledTooltip> */}
      </div>
    ),
  },
];
