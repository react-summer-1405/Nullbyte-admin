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
import EditClassRoom from "./EditClassRoom";

// ** Vars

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
    return (
      <Avatar
        className="me-50 "
        img={row.studentphoto}
        size="lg"
        imgClassName="rounded-circle object-fit-cover"
      />
    );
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
export const classRoomColumn = [
  {
    name: "نام کلاس",
    sortable: true,
    minWidth: "200px",
    sortField: "client.name",
    // selector: row => row.client.name,
    cell: (row) => {
      return (
        <div className="d-flex  justify-content-left align-items-center">
          <h6 className="user-name text-truncate mb-0">{row.classRoomName}</h6>
        </div>
      );
    },
  },
  {
    name: " ساختمان ",
    sortable: true,
    minWidth: "250px",
    sortField: "total",
    // selector: row => row.total,
    cell: (row) => (
      <span>{`${row.building.buildingName} (طبقه: ${row.building.floor})`}</span>
    ),
  },
  {
    name: " ظرفیت ",
    sortable: true,
    minWidth: "250px",
    sortField: "total",
    // selector: row => row.total,
    cell: (row) => <span>{row.capacity}</span>,
  },

  {
    sortable: true,
    name: "وضعیت کلاس",
    minWidth: "150px",
    sortField: "balance",
    // selector: row => row.balance,
    cell: (row) => {
      return row.building.active ? (
        <Badge color="light-success"> فعال</Badge>
      ) : (
        <Badge color="light-danger">غیرفعال </Badge>
      );
    },
  },
  {
    name: "عملیات",
    minWidth: "50px",
    cell: (row) => (
      <div className="column-action d-flex align-items-center">
        <EditClassRoom row={row} />
      </div>
    ),
  },
];
