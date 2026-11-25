import { Edit, Layers } from "react-feather";
import { Button } from "reactstrap";

export const statusList = [
  {
    id: "13d0b915-0288-4698-b077-8846d0bc3082",
    iconAddress: "feature",
    statusName: "پیش فروش",
  },
  {
    id: "568202d9-20a6-4fef-8116-9a7e48dd7cc3",
    iconAddress: "feature",
    statusName: "درحال برگذاری",
  },
  {
    id: "1f6db1fd-a2d2-46e9-a856-f452e0b3d807",
    iconAddress: "feature",
    statusName: "تمام شده",
  },
  {
    id: "244625f6-fa5a-436d-8ffe-ed9eeb77b632",
    iconAddress: "feature",
    statusName: "منقضی شده",
  },
  {
    id: "a0b1781c-49e3-4a2c-ab2e-9f2f957c8c6a",
    iconAddress: "feature",
    statusName: "درحال اتمام",
  },
];

export const getStatusColumns = (onEdit) => [
  {
    name: (
      <div style={{ width: "100%", textAlign: "right" }}>
        <strong style={{ fontSize: "14px" }}>آیکون</strong>
      </div>
    ),
    grow: 1,
    width: "20%",
    cell: () => (
      <div className="d-flex align-items-center justify-content-start w-100">
        <div
          className="d-flex align-items-center justify-content-center rounded-circle"
          style={{
            width: "34px",
            height: "34px",
            backgroundColor: "rgba(115, 103, 240, 0.15)",
            color: "#7367f0",
          }}
        >
          <Layers size={17} />
        </div>
      </div>
    ),
  },
  {
    name: (
      <div style={{ width: "100%", textAlign: "center" }}>
        <strong style={{ fontSize: "14px" }}>نام وضعیت</strong>
      </div>
    ),
    grow: 1,
    width: "30%",
    center: true,
    sortable: true,
    selector: (row) => row.statusName,
    cell: (row) => (
      <span className="fw-bold">
        {row.statusName || "بدون نام"}
      </span>
    ),
  },
  {
    name: (
      <div
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "flex-end",
          textAlign: "left",
        }}
      >
        <strong style={{ fontSize: "14px" }}>عملیات</strong>
      </div>
    ),
    grow: 1,
    width: "20%",
    cell: (row) => (
      <div className="d-flex align-items-center justify-content-end w-100">
        <Button
          color="flat-primary"
          size="sm"
          onClick={() => onEdit(row)}
        >
          <Edit size={15} />
        </Button>
      </div>
    ),
  },
];