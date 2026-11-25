
import { Edit } from "react-feather";

export const getNewsCategoryColumns = (onEdit) => [
  {
    name: (
      <strong style={{ fontSize: "14px" }}>
        نام دسته بندی
      </strong>
    ),
    minWidth: "200px",
    sortable: true,
    selector: (row) => row.categoryName || "",
    cell: (row) => (
      <span className="fw-bold text-primary">
        {row.categoryName || "بدون نام"}
      </span>
    ),
  },
  {
    name: (
      <strong style={{ fontSize: "14px" }}>
        عنوان گوگل(SEO)
      </strong>
    ),
    minWidth: "250px",
    sortable: true,
    selector: (row) => row.googleTitle || "",
    cell: (row) => (
      <span>
        {row.googleTitle || "عنوانی ثبت نشده است"}
      </span>
    ),
  },
//   {
//     name: (
//       <strong style={{ fontSize: "14px" }}>
//         توضیحات گوگل
//       </strong>
//     ),
//     minWidth: "350px",
//     sortable: true,
//     selector: (row) => row.GoogleDescribe || "",
//     cell: (row) => (
//       <span>
//         {row.GoogleDescribe || "توضیحاتی ثبت نشده است"}
//       </span>
//     ),
//   },
  {
    name: (
      <strong style={{ fontSize: "14px" }}>
        عملیات
      </strong>
    ),
    width: "100px",
    allowOverflow: true,
    button: true,
    cell: (row) => (
      <button
        type="button"
        className="btn btn-sm btn-icon text-primary"
        onClick={() => onEdit(row)}
        title="ویرایش دسته‌بندی"
      >
        <Edit size={16} />
      </button>
    ),
  },
];
