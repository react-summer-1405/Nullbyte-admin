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
import ViewDepartment from "./ViewDepartment";

// ** Third Party Components

// ** Table columns
export const DepartmentColumn = [
  {
    name: " نام بخش",
    sortable: true,
    minWidth: "200px",
    sortField: "client.name",
    // selector: row => row.client.name,
    cell: (row) => {
      return (
        <div className="d-flex justify-content-left align-items-center">
          <h6 className="user-name text-truncate mb-0">{row.name}</h6>
        </div>
      );
    },
  },
  {
    name: "ساختمان  ",
    sortable: true,
    minWidth: "250px",
    sortField: "total",
    // selector: row => row.total,
    cell: (row) => (
      <span>{`${row.building.buildingName}  (طبقه : ${row.building.floor})`}</span>
    ),
  },

  {
    name: "عملیات",
    minWidth: "50px",
    cell: (row) => (
      <div className="column-action d-flex gap-1 align-items-center">
        <ViewDepartment row={row} />
      </div>
    ),
  },
];
