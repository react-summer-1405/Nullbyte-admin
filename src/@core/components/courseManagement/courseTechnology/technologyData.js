import Avatar from "@components/avatar";
import { MoreVertical, Edit, Trash } from "react-feather";
import {
  UncontrolledDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
} from "reactstrap";

export const getTechnologyColumns = (onEdit) => [
  {
    name: <strong style={{ fontSize: "14px" }}>نام تکنولوژی</strong>,
    width: "200px",
    maxWidth: "200px",
    sortable: true,
    selector: (row) => row.techName,
    cell: (row) => (
      <div className="d-flex align-items-center">
        {row.iconAddress ? (
          <Avatar img={row.iconAddress} />
        ) : (
          <Avatar
            color="light-primary"
            content={row.techName?.charAt(0) || "T"}
            initials
          />
        )}

        <span className="fw-bold text-primary ms-1">
          {row.techName || "بدون نام"}
        </span>
      </div>
    ),
  },
  {
    name: <strong style={{ fontSize: "14px" }}>توضیحات</strong>,
    minWidth: "650px",
    selector: (row) => row.describe || "",
    cell: (row) => (
      <span>{row.describe || "توضیحاتی ثبت نشده است"}</span>
    ),
  },
  {
    name: <strong style={{ fontSize: "14px" }}>عملیات</strong>,
    allowOverflow: true,
    cell: (row) => (
      <div className="d-flex align-items-center gap-1">
        <UncontrolledDropdown>
          <DropdownToggle className="pe-1" tag="span">
            <MoreVertical size={15} />
          </DropdownToggle>

          <DropdownMenu end>
            <DropdownItem
              className="w-100"
              onClick={() => onEdit(row)}
            >
              <Edit size={15} />
              <span className="align-middle ms-50">ویرایش</span>
            </DropdownItem>

            <DropdownItem className="w-100">
              <Trash size={15} />
              <span className="align-middle ms-50">حذف</span>
            </DropdownItem>
          </DropdownMenu>
        </UncontrolledDropdown>
      </div>
    ),
  },
];