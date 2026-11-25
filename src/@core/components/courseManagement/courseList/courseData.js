
import Avatar from "@components/avatar";
import { MoreVertical, Edit, FileText, Archive, Trash } from "react-feather";
import {
  Badge,
  UncontrolledDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
} from "reactstrap";
const formatPersianDate = (date) => {
  if (!date) return "نامشخص";

  const parsedDate = new Date(date);

  if (isNaN(parsedDate.getTime())) return "نامشخص";

  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(parsedDate);
};
const ExpandableTable = ({ data }) => {
  return (
    <div className="expandable-content p-2">
      <p>
        <span className="fw-bold">توضیحات:</span>{" "}
        {data.miniDescribe || "توضیحاتی ثبت نشده است"}
      </p>

      <p>
        <span className="fw-bold">ظرفیت:</span>{" "}
        {data.capacity ?? "نامشخص"}
      </p>

      <p>
        <span className="fw-bold">تاریخ شروع:</span>{" "}
        {data.startTime || "نامشخص"}
      </p>

      <p>
        <span className="fw-bold">تاریخ پایان:</span>{" "}
        {data.endTime || "نامشخص"}
      </p>

      <p className="m-0">
        <span className="fw-bold">فناوری:</span>{" "}
        {typeof data.courseTech === "string"
          ? data.courseTech
          : data.courseTech?.techName || "نامشخص"}
      </p>
    </div>
  );
};

export const columns = [
  {
    name: <strong style={{ fontSize: "14px" }}>عنوان دوره</strong>,
    minWidth: "400px",
    sortable: true,
    selector: (row) => row.title,
    cell: (row) => (
      <div className="d-flex align-items-center">
        {row.tumbImageAddress || row.imageAddress ? (
          <Avatar img={row.tumbImageAddress || row.imageAddress} />
        ) : (
          <Avatar
            color="light-primary"
            content={row.title?.trim().split(/\s+/)[0]?.charAt(0) || "د"}
            initials
          />
        )}

        <div className="user-info text-truncate ms-1">
          <span className="d-block fw-bold text-primary text-truncate">
            {row.title || "بدون عنوان"}
          </span>

          <small className="d-block text-muted">
            {row.miniDescribe
              ? `${row.miniDescribe.slice(0, 70)}${row.miniDescribe.length > 70 ? "..." : ""}`
              : "توضیحاتی ثبت نشده است"}
          </small>
        </div>
      </div>
    ),
  },
  {
    name: <strong style={{ fontSize: "14px" }}>استاد</strong>,
    sortable: true,
    minWidth: "180px",
    selector: (row) => row.fullName || "",
    cell: (row) => (
      <span className="text-primary fw-bold">
        {row.fullName || "مدرس مشخص نشده"}
      </span>
    ),
  },
  {
    name: <strong style={{ fontSize: "14px" }}>هزینه دوره </strong>,
    sortable: true,
    minWidth: "150px",
    selector: (row) => Number(row.cost) || 0,
    cell: (row) => (
      <span>
        {Number(row.cost || 0).toLocaleString("fa-IR")} تومان
      </span>
    ),
  },
  {
    name: <strong style={{ fontSize: "14px" }}>تاریخ ثبت حساب</strong>,
    sortable: true,
    minWidth: "180px",
    selector: (row) => row.lastUpdate || "",
    cell: (row) => (
      <span>{formatPersianDate(row.lastUpdate)}</span>
    ),
  },
  {
    name: <strong style={{ fontSize: "14px" }}>وضعیت دوره</strong>,
    minWidth: "150px",
    sortable: true,
    selector: (row) => row.active,
    cell: (row) => {
      const isExpired = row.isExpire === true;
      const isActive =
        row.active === true ||
        row.active === 1 ||
        row.active === "true";

      return (
        <Badge
          color={
            isExpired
              ? "light-danger"
              : isActive
                ? "light-success"
                : "light-warning"
          }
          pill
        >
          {isExpired
            ? "منقضی شده"
            : isActive
              ? "فعال"
              : "غیرفعال"}
        </Badge>
      );
    },
  },
  {
    name: <strong style={{ fontSize: "14px" }}>عملیات</strong>,
    allowOverflow: true,
    cell: () => (
      <div className="d-flex">
        <UncontrolledDropdown>
          <DropdownToggle className="pe-1" tag="span">
            <MoreVertical size={15} />
          </DropdownToggle>

          <DropdownMenu end>
            <DropdownItem
              tag="a"
              href="/"
              className="w-100"
              onClick={(e) => e.preventDefault()}
            >
              <FileText size={15} />
              <span className="align-middle ms-50">جزئیات</span>
            </DropdownItem>

            <DropdownItem
              tag="a"
              href="/"
              className="w-100"
              onClick={(e) => e.preventDefault()}
            >
              <Archive size={15} />
              <span className="align-middle ms-50">بایگانی</span>
            </DropdownItem>

            <DropdownItem
              tag="a"
              href="/"
              className="w-100"
              onClick={(e) => e.preventDefault()}
            >
              <Trash size={15} />
              <span className="align-middle ms-50">حذف</span>
            </DropdownItem>
          </DropdownMenu>
        </UncontrolledDropdown>

        <Edit size={15} />
      </div>
    ),
  },
];

export default ExpandableTable;
