import { Link } from "react-router-dom";
import Avatar from "@components/avatar";
import { store } from "@store/store";
import { getUser, deleteUser } from "../store";
import {
  Slack,
  User,
  Settings,
  Database,
  MoreVertical,
  Edit2,
  Eye,
  Shield,
  Bell,
  Trash2,
} from "react-feather";
import {
  Badge,
  UncontrolledDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
} from "reactstrap";

const renderClient = (row) => {
  if (row.avatar?.length) {
    return <Avatar className="me-1" img={row.avatar} width="32" height="32" />;
  } else {
    return (
      <Avatar
        initials
        className="me-1 flex-shrink-0"
        color={row.avatarColor || "light-primary"}
        content={row.fullName || "John Doe"}
      />
    );
  }
};

const renderRole = (row) => {
  const roleObj = {
    subscriber: {
      class: "text-primary",
      icon: User,
    },
    maintainer: {
      class: "text-success",
      icon: Database,
    },
    editor: {
      class: "text-info",
      icon: Edit2,
    },
    author: {
      class: "text-warning",
      icon: Settings,
    },
    admin: {
      class: "text-danger",
      icon: Slack,
    },
  };

  const Icon = roleObj[row.role] ? roleObj[row.role].icon : Edit2;

  return (
    <span className="text-truncate text-capitalize align-middle">
      <Icon
        size={18}
        className={`${roleObj[row.role] ? roleObj[row.role].class : ""} me-50`}
      />
      {row.role}
    </span>
  );
};

const statusObj = {
  pending: "light-warning",
  active: "light-success",
  inactive: "light-secondary",
};

export const columns = (onOpenAccess, onOpenAnnouncement, onOpenDelete) => [
  {
    name: "کاربر",
    sortable: true,
    minWidth: "230px",
    sortField: "fullName",
    selector: (row) => row.fullName,
    cell: (row) => (
      <div className="d-flex align-items-center w-100 overflow-hidden">
        {renderClient(row)}

        <div className="d-flex flex-column flex-grow-1 overflow-hidden">
          <Link
            to={`/apps/user/view/${row.id}`}
            className="user_name text-truncate text-body d-block"
            title={row.fullName}
            onClick={() => store.dispatch(getUser(row.id))}
          >
            <span className="fw-bolder">{row.fullName}</span>
          </Link>
        </div>
      </div>
    ),
  },
  {
    name: "نقش",
    sortable: true,
    minWidth: "140px",
    sortField: "role",
    selector: (row) => row.role,
    cell: (row) => renderRole(row),
  },
  {
    name: "ایمیل",
    minWidth: "240px",
    selector: (row) => row.email,
    cell: (row) => <span>{row.email || "-"}</span>,
  },
  {
    name: "	تاریخ ثبت‌نام",
    minWidth: "120px",
    selector: (row) => row.insertDate,
    cell: (row) => (
      <span>
        {row.insertDate
          ? new Date(row.insertDate).toLocaleDateString("en-US")
          : "-"}
      </span>
    ),
  },
  {
    name: "وضعیت",
    minWidth: "50px",
    sortable: true,
    sortField: "status",
    selector: (row) => row.status,
    cell: (row) => (
      <Badge color={statusObj[row.status]} pill>
        {row.status === "active"
          ? "فعال"
          : row.status === "inactive"
          ? "غیرفعال"
          : row.status === "pending"
          ? "در انتظار"
          : row.status || "-"}
      </Badge>
    ),
  },

  {
    name: "عملیات",
    minWidth: "100px",
    cell: (row) => (
      <div className="d-flex align-items-center gap-1">
        <Link
          to={`/apps/user/view/${row.id}`}
          title="جزئیات کاربر"
          className="text-body"
          onClick={() => store.dispatch(getUser(row.id))}
        >
          <Eye size={17} />
        </Link>

        <span
          className="text-body cursor-pointer"
          title="مدیریت دسترسی‌ها"
          onClick={() => {
            console.log("Shield clicked:", row.id);
            onOpenAccess(row);
          }}
        >
          <Shield size={17} />
        </span>

        <UncontrolledDropdown>
          <DropdownToggle tag="div" className="btn btn-sm p-0">
            <MoreVertical size={17} className="cursor-pointer" />
          </DropdownToggle>

          <DropdownMenu end container="body" style={{ zIndex: 1050 }}>
            <DropdownItem
              className="w-100"
              onClick={() => onOpenAnnouncement(row)}
            >
              <Bell size={14} className="me-50" />
              <span className="align-middle">ارسال اعلان</span>
            </DropdownItem>
            <DropdownItem className="w-100" onClick={() => onOpenDelete(row)}>
              <Trash2 size={14} className="me-50" />
              <span className="align-middle">حذف کاربر</span>
            </DropdownItem>
          </DropdownMenu>
        </UncontrolledDropdown>
      </div>
    ),
  },
];
