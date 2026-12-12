
import Avatar from "@components/avatar";
import { Edit } from "react-feather";

export const getTechnologyColumns = (onEdit) => [
  {
    name: <strong style={{ fontSize: "14px" }}>نام تکنولوژی</strong>,
    minWidth: "150px",
    maxWidth: "200px",
    sortable: true,
    selector: (row) => row.techName,
    cell: (row) => (
      <div className="d-flex align-items-center w-100 overflow-hidden">
        {row.iconAddress ? (
          <Avatar img={row.iconAddress} />
        ) : (
          <Avatar
            color="light-primary"
            content={row.techName?.charAt(0) || "T"}
            initials
          />
        )}

        <span className="fw-bold text-primary ms-1 text-truncate">
          {row.techName || "بدون نام"}
        </span>
      </div>
    ),
  },
 
{
  name: <strong style={{ fontSize: "14px" }}>توضیحات</strong>,
  minWidth: "350px",
  maxWidth: "600px",
  grow: 1,
  sortable: true,
  selector: (row) => row.describe || "",
  cell: (row) => (
    <span
      className="d-block w-100 text-truncate"
      title={row.describe || ""}
    >
      {row.describe || "توضیحاتی ثبت نشده است"}
    </span>
  ),
},

  {
    name: <strong style={{ fontSize: "14px" }}>عملیات</strong>,
    width: "90px",
    allowOverflow: true,
    cell: (row) => (
      <button
        type="button"
        onClick={() => onEdit(row)}
        className="btn btn-flat-primary d-flex align-items-center justify-content-center p-1"
        title="ویرایش تکنولوژی"
        aria-label="ویرایش تکنولوژی"
      >
        <Edit size={16} />
      </button>
    ),
  },
];
