
import { useCallback, useEffect, useMemo, useState } from "react";
import { useSkin } from "@hooks/useSkin";
import { ChevronDown, Plus } from "react-feather";
import DataTable from "react-data-table-component";
import ReactPaginate from "react-paginate";
import { kFormatter } from "@utils";
import SubscribersGained from "./SubscribersGained";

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

import { getTechnologyColumns } from "./technologyData";
import EditTechnologyModal from "./EditTechnologyModal";
import AddTechnologyModal from "./AddTechnologyModal";

import {
  getTechnologies,
  addTechnology,
  updateTechnology,
} from "../../../services/technologyService";

const TechnologyTable = () => {
  const { skin } = useSkin();

  const [data, setData] = useState([]);
  const [updating, setUpdating] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [selectedTechnology, setSelectedTechnology] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const fetchTechnologies = useCallback(async () => {
    try {
      const response = await getTechnologies();
      setData(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error(
        "خطا در دریافت تکنولوژی‌ها:",
        error.response?.data || error.message
      );
    }
  }, []);

  useEffect(() => {
    fetchTechnologies();
  }, [fetchTechnologies]);

  const handleEdit = useCallback((technology) => {
    setSelectedTechnology(technology);
    setIsEditModalOpen(true);
  }, []);

  const handleUpdate = async (formData) => {
    try {
      setUpdating(true);

      await updateTechnology(formData);

      await fetchTechnologies();

      setIsEditModalOpen(false);
      setSelectedTechnology(null);
    } catch (error) {
      console.error(
        "خطا در ویرایش تکنولوژی:",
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
        techName: formData.techName,
        parentId: Number(formData.parentId),
        describe: formData.describe,
        iconAddress: "",
      };

      console.log("داده ارسالی به API:", dataToSend);

      const response = await addTechnology(dataToSend);

      console.log("پاسخ API:", response.data);

      await fetchTechnologies();

      setCurrentPage(0);
      setIsAddModalOpen(false);
    } catch (error) {
      console.error(
        "خطا در ثبت تکنولوژی:",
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
      `${item.techName || ""} ${item.describe || ""}`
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
    () => getTechnologyColumns(handleEdit),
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
          <SubscribersGained kFormatter={kFormatter} />

          <Button
            color="primary"
            className="w-100"
            onClick={() => setIsAddModalOpen(true)}
          >
            <Plus size={15} />
            <span className="align-middle ms-50">
              افزودن تکنولوژی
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
                مدیریت تکنولوژی‌ها
              </CardTitle>
            </CardHeader> */}

            <Row className="align-items-end justify-content-between mx-0 mb-1">
              <Col
                md="5"
                sm="12"
                className="d-flex align-items-end gap-1 mt-1"
              >
                <div className="d-flex align-items-center gap-1 flex-grow-1">
                  <Label for="technology-search">
                    جست‌وجو
                  </Label>

                  <Input
                    id="technology-search"
                    type="text"
                    bsSize="sm"
                    placeholder="جست‌وجوی تکنولوژی..."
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
                <Label for="technology-rows-per-page">
                  نمایش
                </Label>

                <Input
                  id="technology-rows-per-page"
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

      <AddTechnologyModal
        isOpen={isAddModalOpen}
        toggle={() => setIsAddModalOpen(false)}
        onSave={handleAdd}
        loading={updating}
      />

      <EditTechnologyModal
        isOpen={isEditModalOpen}
        toggle={() => setIsEditModalOpen(false)}
        technology={selectedTechnology}
        onSave={handleUpdate}
        loading={updating}
      />
    </>
  );
};

export default TechnologyTable;
