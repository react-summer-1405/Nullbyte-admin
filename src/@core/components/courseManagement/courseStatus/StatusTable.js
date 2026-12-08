
import { useCallback, useEffect, useMemo, useState } from "react";
import { useSkin } from "@hooks/useSkin";
import { ChevronDown, Plus } from "react-feather";
import DataTable from "react-data-table-component";
import ReactPaginate from "react-paginate";

import {
  Card,
  CardHeader,
  CardTitle,
  Row,
  Col,
  Input,
  Label,
  Button,
} from "reactstrap";

import { getStatusColumns } from "./statusData";
import SubscribersGained from "./SubscribersGained";
import AddStatusModal from "./AddStatusModal";
import EditStatusModal from "./EditStatusModal";

import {
  getStatuses,
  addStatus,
  updateStatus,
} from "../../../services/statusService";

const StatusTable = () => {
  const { skin } = useSkin();

  const [data, setData] = useState([]);
  const [updating, setUpdating] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [selectedStatus, setSelectedStatus] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const fetchStatuses = useCallback(async () => {
    try {
      setLoading(true);

      const response = await getStatuses();

      setData(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error(
        "خطا در دریافت وضعیت‌ها:",
        error.response?.data || error.message
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStatuses();
  }, [fetchStatuses]);

  const handleEdit = useCallback((status) => {
    setSelectedStatus(status);
    setIsEditModalOpen(true);
  }, []);

  const handleUpdate = async (formData) => {
    try {
      setUpdating(true);

      const dataToSend = {
        id: formData.id,
        statusName: formData.statusName,
        describe: formData.describe,
        statusNumber: Number(formData.statusNumber),
      };

      console.log("داده ارسالی برای ویرایش:", dataToSend);

      await updateStatus(dataToSend);

      await fetchStatuses();

      setIsEditModalOpen(false);
      setSelectedStatus(null);
    } catch (error) {
      console.error(
        "خطا در ویرایش وضعیت:",
        error.response?.data || error.message
      );
    } finally {
      setUpdating(false);
    }
  };

  const handleAdd = async (formData) => {
    try {
      setUpdating(true);

      const dataToSend = {
        statusName: formData.statusName,
        describe: formData.describe,
        statusNumber: Number(formData.statusNumber),
      };

      console.log("داده ارسالی برای ثبت:", dataToSend);

      await addStatus(dataToSend);

      await fetchStatuses();

      setCurrentPage(0);
      setIsAddModalOpen(false);
    } catch (error) {
      console.error(
        "خطا در ثبت وضعیت:",
        error.response?.data || error.message
      );
    } finally {
      setUpdating(false);
    }
  };

  const handleFilter = (e) => {
    setSearchValue(e.target.value);
    setCurrentPage(0);
  };

  const handlePagination = (page) => {
    setCurrentPage(page.selected);
  };

  const handleRowsPerPage = (e) => {
    setRowsPerPage(Number(e.target.value));
    setCurrentPage(0);
  };

  const filteredData = useMemo(() => {
    const search = searchValue.trim().toLowerCase();

    if (!search) return data;

    return data.filter((item) =>
      `${item.statusName || ""} ${item.iconAddress || ""}`
        .toLowerCase()
        .includes(search)
    );
  }, [data, searchValue]);

  const totalCount = filteredData.length;
  const pageCount = Math.ceil(totalCount / rowsPerPage);

  const paginatedData = useMemo(() => {
    const startIndex = currentPage * rowsPerPage;

    return filteredData.slice(
      startIndex,
      startIndex + rowsPerPage
    );
  }, [filteredData, currentPage, rowsPerPage]);

  const columns = useMemo(
    () => getStatusColumns(handleEdit),
    [handleEdit]
  );

  const customStyles = useMemo(
    () => ({
      table: {
        style: {
          backgroundColor: skin === "dark" ? "#283046" : "#fff",
        },
      },
      headRow: {
        style: {
          backgroundColor: skin === "dark" ? "#343d55" : "#f3f2f7",
        },
      },
      headCells: {
        style: {
          backgroundColor: skin === "dark" ? "#343d55" : "#f3f2f7",
          color: skin === "dark" ? "#d0d2d6" : "#5e5873",
        },
      },
      rows: {
        style: {
          backgroundColor: skin === "dark" ? "#283046" : "#fff",
          color: skin === "dark" ? "#d0d2d6" : "#6e6b7b",
          borderBottomColor: skin === "dark" ? "#3b4253" : "#ebe9f1",
        },
      },
      cells: {
        style: {
          backgroundColor: skin === "dark" ? "#283046" : "#fff",
          color: skin === "dark" ? "#d0d2d6" : "#6e6b7b",
        },
      },
      noData: {
        style: {
          backgroundColor: skin === "dark" ? "#283046" : "#fff",
          color: skin === "dark" ? "#d0d2d6" : "#6e6b7b",
        },
      },
    }),
    [skin]
  );

  return (
    <>
      <Row className="match-height">
        <Col lg="3" md="4" xs="12">
          <SubscribersGained count={data.length} />

          <Button
            color="primary"
            className="w-100"
            onClick={() => setIsAddModalOpen(true)}
          >
            <Plus size={15} />
            <span className="align-middle ms-50">
              افزودن وضعیت
            </span>
          </Button>
        </Col>

        <Col lg="9" md="8" xs="12">
          <Card
            style={{
              backgroundColor: skin === "dark" ? "#283046" : "#fff",
            }}
          >
            {/* <CardHeader>
              <CardTitle tag="h4">
                مدیریت وضعیت دوره‌ ها
              </CardTitle>
            </CardHeader> */}

            <Row className="align-items-end justify-content-between mx-0 mb-1">
              <Col
                md="5"
                sm="12"
                className="d-flex align-items-end gap-1 mt-1"
              >
                <div className="d-flex align-items-center gap-1 flex-grow-1">
                  <Label for="status-search">
                    جست‌وجو
                  </Label>

                  <Input
                    id="status-search"
                    type="text"
                    bsSize="sm"
                    placeholder="جست‌وجوی وضعیت..."
                    value={searchValue}
                    onChange={handleFilter}
                  />
                </div>
              </Col>

              <Col
                md="2"
                sm="12"
                className="d-flex align-items-center gap-1 mt-1"
              >
                <Label for="status-rows-per-page">
                  نمایش
                </Label>

                <Input
                  id="status-rows-per-page"
                  type="select"
                  bsSize="md"
                  className="form-select"
                  value={rowsPerPage}
                  onChange={handleRowsPerPage}
                >
                  <option value={10}>10</option>
                  <option value={25}>25</option>
                  <option value={50}>50</option>
                  <option value={100}>100</option>
                </Input>
              </Col>
            </Row>

            <div className="react-dataTable">
              <DataTable
                noHeader
                data={paginatedData}
                columns={columns}
                customStyles={customStyles}
                className="react-dataTable"
                sortIcon={<ChevronDown size={10} />}
                // progressPending={loading}
                progressComponent={
                  <div className="p-2">در حال دریافت اطلاعات...</div>
                }
                noDataComponent="اطلاعاتی برای نمایش وجود ندارد"
              />
            </div>

            <Row className="align-items-end mx-0 my-1">
              <Col className="d-flex justify-content-end">
                <ReactPaginate
                  previousLabel=""
                  nextLabel=""
                  forcePage={
                    pageCount > 0
                      ? Math.min(currentPage, pageCount - 1)
                      : 0
                  }
                  onPageChange={handlePagination}
                  pageCount={pageCount}
                  breakLabel="..."
                  pageRangeDisplayed={2}
                  marginPagesDisplayed={2}
                  activeClassName="active"
                  pageClassName="page-item"
                  breakClassName="page-item"
                  nextLinkClassName="page-link"
                  pageLinkClassName="page-link"
                  breakLinkClassName="page-link"
                  previousLinkClassName="page-link"
                  nextClassName="page-item next-item"
                  previousClassName="page-item prev-item"
                  containerClassName="pagination react-paginate separated-pagination pagination-sm justify-content-start ps-1"
                />
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>

      <AddStatusModal
        isOpen={isAddModalOpen}
        toggle={() => setIsAddModalOpen(false)}
        onSave={handleAdd}
        loading={updating}
      />

      <EditStatusModal
        isOpen={isEditModalOpen}
        toggle={() => setIsEditModalOpen(false)}
        status={selectedStatus}
        onSave={handleUpdate}
        loading={updating}
      />
    </>
  );
};

export default StatusTable;
