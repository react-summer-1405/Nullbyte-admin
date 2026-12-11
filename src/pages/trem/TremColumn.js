// ** React Imports
import { Fragment } from "react";
import { Link } from "react-router-dom";

// ** Reactstrap Imports
import { Badge } from "reactstrap";

// ** Third Party Components

import convertDate2 from "../../@core/components/convertDate/ConvertDate2";
import EditTrem from "./EditTrem";
import EditTime from "./EditTime";

// ** renders client column

// ** Table columns
export const tremColumn = [
  {
    name: "آیدی",
    sortable: true,
    minWidth: "200px",
    sortField: "client.name",
    // selector: row => row.client.name,
    cell: (row) => {
      return (
        <div className="d-flex  justify-content-left align-items-center">
          <span className="user-name text-truncate mb-0">{row.id}</span>
        </div>
      );
    },
  },
  {
    name: " نام ترم ",
    sortable: true,
    minWidth: "250px",
    sortField: "total",
    // selector: row => row.total,
    cell: (row) => <h6>{row.termName}</h6>,
  },
  {
    name: "  تاریخ شروع/پایان ",
    sortable: true,
    minWidth: "250px",
    sortField: "total",
    // selector: row => row.total,
    cell: (row) => (
      <span>{`${row ? convertDate2(row.startDate) : ""}تا${
        row ? convertDate2(row.endDate) : ""
      }`}</span>
    ),
  },
  {
    sortable: true,
    name: " وضعیت",
    minWidth: "150px",
    sortField: "balance",
    // selector: row => row.balance,
    cell: (row) => {
      return row.expire ? (
        <Badge color="light-danger"> منقضی شده </Badge>
      ) : (
        <Badge color="light-success"> منقضی نشده </Badge>
      );
    },
  },

  {
    name: "عملیات",
    minWidth: "50px",
    cell: (row) => (
      <div className="column-action gap-1 d-flex align-items-center">
        <EditTrem row={row} />
        <EditTime row={row} />
      </div>
    ),
  },
];
