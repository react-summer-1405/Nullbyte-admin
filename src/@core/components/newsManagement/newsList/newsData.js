
import Avatar from "@components/avatar";
import {
  MoreVertical,
  Edit,
  FileText,
  Archive,
  Trash,
} from "react-feather";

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

export const getColumns = (navigate) => [
  {
    name: <strong style={{ fontSize: "14px" }}>عنوان خبر</strong>,
    minWidth: "350px",
    sortable: true,
    selector: (row) => row.title || "",
    cell: (row) => (
      <div className="d-flex align-items-center">
        {row.currentImageAddressTumb || row.currentImageAddress ? (
          <Avatar
            img={
              row.currentImageAddressTumb ||
              row.currentImageAddress
            }
          />
        ) : (
          <Avatar
            color="light-primary"
            content={row.title?.trim().charAt(0) || "خ"}
            initials
          />
        )}

        <div className="user-info text-truncate ms-1">
          <span className="d-block fw-bold text-primary text-truncate">
            {row.title || "بدون عنوان"}
          </span>

          <small className="d-block text-muted">
            {row.miniDescribe
              ? `${row.miniDescribe.slice(0, 70)}${
                  row.miniDescribe.length > 70 ? "..." : ""
                }`
              : "توضیحاتی ثبت نشده است"}
          </small>
        </div>
      </div>
    ),
  },
  {
    name: <strong style={{ fontSize: "14px" }}>دسته‌بندی</strong>,
    minWidth: "170px",
    sortable: true,
    selector: (row) => row.newsCatregoryName || "",
    cell: (row) => (
      <span className="text-primary fw-bold">
        {row.newsCatregoryName || "بدون دسته‌بندی"}
      </span>
    ),
  },
  {
    name: <strong style={{ fontSize: "14px" }}>تاریخ ثبت</strong>,
    minWidth: "150px",
    sortable: true,
    selector: (row) => row.insertDate || "",
    cell: (row) => (
      <span>{formatPersianDate(row.insertDate)}</span>
    ),
  },
  {
    name: <strong style={{ fontSize: "14px" }}>بازدید</strong>,
    minWidth: "100px",
    sortable: true,
    selector: (row) => row.currentView || 0,
    cell: (row) => (
      <span>
        {Number(row.currentView || 0).toLocaleString("fa-IR")}
      </span>
    ),
  },
  {
    name: <strong style={{ fontSize: "14px" }}>وضعیت خبر</strong>,
    minWidth: "120px",
    sortable: true,
    selector: (row) => row.active,
    cell: (row) => {
      const isActive =
        row.active === true ||
        row.active === 1 ||
        row.active === "true";

      return (
        <Badge
          color={isActive ? "light-success" : "light-danger"}
          pill
        >
          {isActive ? "فعال" : "غیرفعال"}
        </Badge>
      );
    },
  },
  {
    name: <strong style={{ fontSize: "14px" }}>عملیات</strong>,
    allowOverflow: true,
    minWidth: "140px",
    cell: (row) => (
      <div className="d-flex align-items-center">
        <UncontrolledDropdown>
          <DropdownToggle
            className="pe-1"
            tag="span"
            style={{ cursor: "pointer" }}
          >
            <MoreVertical size={15} />
          </DropdownToggle>

          <DropdownMenu end>
            <DropdownItem
              className="w-100"
              onClick={() => navigate(`/NewsDetails/${row.id}`)}
            >
              <FileText size={15} />
              <span className="align-middle ms-50">
                جزئیات
              </span>
            </DropdownItem>

            <DropdownItem
              className="w-100"
              onClick={() => navigate(`/EditNews/${row.id}`)}
            >
              <Edit size={15} />
              <span className="align-middle ms-50">
                ویرایش
              </span>
            </DropdownItem>

            <DropdownItem
              className="w-100"
              onClick={() => {
                console.log("بایگانی خبر:", row.id);
              }}
            >
              <Archive size={15} />
              <span className="align-middle ms-50">
                بایگانی
              </span>
            </DropdownItem>

            <DropdownItem
              className="w-100 text-danger"
              onClick={() => {
                console.log("حذف خبر:", row.id);
              }}
            >
              <Trash size={15} />
              <span className="align-middle ms-50">
                حذف
              </span>
            </DropdownItem>
          </DropdownMenu>
        </UncontrolledDropdown>

        <Edit
          size={15}
          style={{ cursor: "pointer" }}
          onClick={() => navigate(`/EditNews/${row.id}`)}
        />
      </div>
    ),
  },
];

export default getColumns;
