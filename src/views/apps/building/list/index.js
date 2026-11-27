import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import ReactPaginate from "react-paginate";
import {
  Row,
  Col,
  Card,
  CardBody,
  Button,
  Input,
  Badge,
  Spinner,
  Alert,
  Table,
  Breadcrumb,
  BreadcrumbItem,
  UncontrolledDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
} from "reactstrap";

import { Home, Plus, Search, Eye, MoreVertical } from "react-feather";
import toast from "react-hot-toast";

import { useSkin } from "@hooks/useSkin";
import StatsWithAreaChart from "@components/widgets/stats/StatsWithAreaChart";

import { getBuildings, updateBuildingStatus } from "../store";
import BuildingDetailsModal from "./BuildingDetailsModal";
import EditBuildingModal from "./EditBuildingModal";
import AddBuildingModal from "./AddBuildingModal";
import "@styles/react/libs/tables/react-dataTable-component.scss";

const BuildingsList = () => {
  const dispatch = useDispatch();
  const { skin } = useSkin();

  const { data, loading, error } = useSelector((state) => state.buildings);

  const buildings = Array.isArray(data) ? data : [];

  const cardBackground = skin === "dark" ? "#283046" : "#fff";

  const [addModalOpen, setAddModalOpen] = useState(false);


  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [selectedBuildingId, setSelectedBuildingId] = useState(null);

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editingBuilding, setEditingBuilding] = useState(null);


  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);


  const [changingStatusId, setChangingStatusId] = useState(null);

 useEffect(() => {
  if (data.length === 0) {
    dispatch(getBuildings());
  }
}, [dispatch, data.length]);

  const chartData = [
    buildings.filter((b) => Number(b.floor) === 0).length,
    buildings.filter((b) => Number(b.floor) === 1).length,
    buildings.filter((b) => Number(b.floor) === 2).length,
    buildings.filter((b) => Number(b.floor) === 3).length,
    buildings.filter((b) => Number(b.floor) === 4).length,
    buildings.filter((b) => Number(b.floor) === 5).length,
    buildings.filter(
      (b) => Number.isFinite(Number(b.floor)) && Number(b.floor) >= 6,
    ).length,
  ];

  const handleToggleStatus = async (building) => {
    const newStatus = !building.active;

    try {
      setChangingStatusId(building.id);

      await dispatch(
        updateBuildingStatus({
          id: building.id,
          active: newStatus,
        }),
      ).unwrap();

      await dispatch(getBuildings()).unwrap();

      toast.success(
        newStatus
          ? "ساختمان با موفقیت فعال شد"
          : "ساختمان با موفقیت غیرفعال شد",
      );
    } catch (error) {
      toast.error(
        typeof error === "string" ? error : "خطا در تغییر وضعیت ساختمان",
      );

      dispatch(getBuildings());
    } finally {
      setChangingStatusId(null);
    }
  };


  const filteredBuildings = buildings.filter((building) =>
    building.buildingName?.toLowerCase().includes(search.toLowerCase()),
  );


  const totalPages = Math.max(
    1,
    Math.ceil(filteredBuildings.length / rowsPerPage),
  );

  const paginatedBuildings = filteredBuildings.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage,
  );

  return (
    <div className="app-building-list" dir="rtl">

<div className="d-flex align-items-center flex-wrap gap-1 mb-2">
  <h3
    className="mb-0"
    style={{
      paddingLeft: "20px",
      marginLeft: "10px",
      borderLeft: "1px solid",
      borderColor: skin === "dark" ? "#3B4253" : "#DBDADE",
    }}
  >
    مدیریت ساختمان‌ها
  </h3>

  <Breadcrumb className="mb-0">
    <BreadcrumbItem>
      <Link to="/home">خانه</Link>
    </BreadcrumbItem>

    <BreadcrumbItem active>
      مدیریت ساختمان‌ها
    </BreadcrumbItem>
  </Breadcrumb>
</div>


      <Row>
        {/* کارت آمار ساختمان‌ها */}
        <Col xl="3" lg="4" md="12">
          <StatsWithAreaChart
            icon={<Home size={21} />}
            color="primary"
            stats={buildings.length.toLocaleString("fa-IR")}
            statTitle="تعداد کل ساختمان‌ها"
            cardBackground={cardBackground}
            series={[
              {
                name: "تعداد ساختمان‌ها بر اساس طبقات",
                data: chartData,
              },
            ]}
            type="area"
            height="110"
          />

          <Button
            color="primary"
            className="w-100"
            onClick={() => setAddModalOpen(true)}
          >
            <Plus size={17} className="me-50" />
            افزودن ساختمان
          </Button>
        </Col>

        {/* جدول ساختمان‌ها */}
        <Col xl="9" lg="8" md="12">
          <Card style={{ backgroundColor: cardBackground }}>
            <CardBody>
              {/* فیلترها */}
              <div className="d-flex justify-content-between align-items-center flex-wrap gap-1 mb-2">
                <div className="d-flex align-items-center gap-1">
                  <span>نمایش</span>

                  <Input
                    type="select"
                    value={rowsPerPage}
                    style={{ width: "80px" }}
                    onChange={(e) => {
                      setRowsPerPage(Number(e.target.value));
                      setCurrentPage(1);
                    }}
                  >
                    <option value={10}>10</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                  </Input>

                  <span>ردیف</span>
                </div>

                <div className="d-flex align-items-center gap-1">
                  <Search size={17} />

                  <Input
                    type="text"
                    placeholder="جستجوی ساختمان..."
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setCurrentPage(1);
                    }}
                  />
                </div>
              </div>

              {loading ? (
                <div className="text-center py-3">
                  <Spinner color="primary" />
                </div>
              ) : error ? (
                <Alert color="danger">{error}</Alert>
              ) : (
               <Table
  responsive
  style={{
    "--bs-table-bg": cardBackground,
    "--bs-table-accent-bg": "transparent",
    backgroundColor: cardBackground,
  }}
>
                  <thead>
                    <tr>
                      <th>ساختمان</th>
                      <th>موقعیت ساختمان</th>
                      <th>وضعیت</th>
                      <th>عملیات</th>
                    </tr>
                  </thead>

                  <tbody>
                    {paginatedBuildings.map((building) => {
                      const lat = building.latitude;
                      const lng = building.longitude;

                      const validLocation =
                        lat != null &&
                        lng != null &&
                        String(lat).trim() !== "" &&
                        String(lng).trim() !== "" &&
                        Number.isFinite(Number(lat)) &&
                        Number.isFinite(Number(lng)) &&
                        Number(lat) >= -90 &&
                        Number(lat) <= 90 &&
                        Number(lng) >= -180 &&
                        Number(lng) <= 180;

                      return (
<tr
  key={building.id}
  style={{
    backgroundColor: cardBackground,
  }}
>
                  
                          <td>{building.buildingName || "نامشخص"}</td>

                          <td>
                            {validLocation ? (
                              <a
                                href={`https://www.google.com/maps?q=${lat},${lng}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary"
                              >
                                مشاهده روی نقشه
                              </a>
                            ) : (
                              <span className="text-muted">نامشخص</span>
                            )}
                          </td>
                          <td>
                            <Badge
                              color={
                                building.active
                                  ? "light-success"
                                  : "light-secondary"
                              }
                              pill
                            >
                              {building.active ? "فعال" : "غیرفعال"}
                            </Badge>
                          </td>
                          <td>
                            <div className="d-flex align-items-center gap-1">
                              <Eye
                                size={17}
                                className="cursor-pointer"
                                onClick={() => {
                                  setSelectedBuildingId(building.id);
                                  setDetailsModalOpen(true);
                                }}
                              />
                              <UncontrolledDropdown>
                               <DropdownToggle
  tag="span"
  className="cursor-pointer hide-arrow"
  style={{
    border: "none",
    background: "transparent",
    display: "inline-flex",
    alignItems: "center",
    opacity: changingStatusId !== null ? 0.5 : 1,
    pointerEvents: changingStatusId !== null ? "none" : "auto",
  }}
>
  <MoreVertical size={17} />
</DropdownToggle>

                                <DropdownMenu end>
                                  <DropdownItem
                                    className="w-100"
                                    disabled={changingStatusId !== null}
                                    onClick={() => handleToggleStatus(building)}
                                  >
                                    {changingStatusId === building.id
                                      ? "در حال تغییر وضعیت..."
                                      : building.active
                                      ? "غیرفعال کردن"
                                      : "فعال کردن"}
                                  </DropdownItem>
                                </DropdownMenu>
                              </UncontrolledDropdown>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </Table>
              )}

              {!loading && !error && filteredBuildings.length === 0 && (
                <p className="text-center text-muted mt-2">
                  ساختمانی یافت نشد.
                </p>
              )}
              <div className="d-flex justify-content-end mt-2">
                <ReactPaginate
                  previousLabel=""
                  nextLabel=""
                  pageCount={totalPages}
                  activeClassName="active"
                  forcePage={Math.min(currentPage - 1, totalPages - 1)}
                  onPageChange={({ selected }) => setCurrentPage(selected + 1)}
                  pageClassName="page-item"
                  pageLinkClassName="page-link"
                  previousClassName="page-item prev"
                  previousLinkClassName="page-link"
                  nextClassName="page-item next"
                  nextLinkClassName="page-link"
                  containerClassName="pagination react-paginate justify-content-end my-2 pe-1"
                />
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>

      <AddBuildingModal
        isOpen={addModalOpen}
        toggle={() => setAddModalOpen(false)}
      />
      <BuildingDetailsModal
        isOpen={detailsModalOpen}
        buildingId={selectedBuildingId}
        toggle={() => setDetailsModalOpen(false)}
        onEdit={(building) => {
          setEditingBuilding(building);
          setDetailsModalOpen(false);
          setEditModalOpen(true);
        }}
      />
      <EditBuildingModal
        isOpen={editModalOpen}
        building={editingBuilding}
        toggle={() => {
          setEditModalOpen(false);
          setEditingBuilding(null);
        }}
      />
    </div>
  );
};

export default BuildingsList;
