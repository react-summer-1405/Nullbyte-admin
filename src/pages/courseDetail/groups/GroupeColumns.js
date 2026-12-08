// ** React Imports
import { Fragment } from "react";
import { Link } from "react-router-dom";

// ** Custom Components
import Avatar from "@components/avatar";

// ** Store & Actions
// import { store } from '@store/store'
// import { deleteInvoice } from '../store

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
import EditGroupe from "./EditGroupe";
import DeleteGroupe from "./DeleteGroupe";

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

  if (row.studentEmail.length > 0) {
    return <Avatar className="me-50" img={row.studentphoto} />;
  } else {
    return (
      <Avatar
        className="me-50"
        img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQROLA2VQstqM_s2R2K3wrRan7RZtTWpxagURUrpa0vBw&s"
      />
    );
  }
};

// ** Table columns
export const GroupeColumns = [
  {
    name: "گروه",
    sortable: true,
    minWidth: "150px",
    sortField: "client.name",
    // selector: row => row.client.name,
    cell: (row) => {
      const name = row.groupName ?? "";
      return (
        <div className="d-flex justify-content-left align-items-center">
          <h6 className="user-name text-truncate mb-0">{name}</h6>
        </div>
      );
    },
  },
  {
    name: " نام استاد ",
    sortable: true,
    minWidth: "150px",
    sortField: "total",
    // selector: row => row.total,
    cell: (row) => <span>{row.studentEmail}</span>,
  },

  {
    sortable: true,
    name: " ظرفیت گروه",
    minWidth: "50px",
    sortField: "balance",
    // selector: row => row.balance,
    cell: (row) => {
      return <span>{row.groupCapacity}</span>;
    },
  },
  {
    name: "عملیات",
    minWidth: "50px",
    cell: (row) => (
      <div className="column-action gap-1  d-flex align-items-center">
        <EditGroupe row={row} />
        <DeleteGroupe row={row} />
      </div>
    ),
  },
];
