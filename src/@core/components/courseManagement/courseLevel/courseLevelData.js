import { Layers, Edit } from "react-feather";
import { Button } from "reactstrap";

export const getCourseLevelColumns = (onEdit) => [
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
        <strong style={{ fontSize: "14px" }}>نام سطح دوره</strong>
      </div>
    ),
    grow: 1,
    width: "30%",
    center: true,
    sortable: true,
    selector: (row) => row.levelName,
    cell: (row) => (
      <span className="fw-bold">
        {row.levelName || "بدون نام"}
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
          onClick={() => onEdit?.(row)}
        >
          <Edit size={16} />
        </Button>
      </div>
    ),
  },
];