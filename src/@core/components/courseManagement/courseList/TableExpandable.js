
import { useEffect, useState } from "react";
import { useSkin } from "@hooks/useSkin";
import ExpandableTable, { columns } from "./courseData";

import ReactPaginate from "react-paginate";
import { ChevronDown, Plus } from "react-feather";
import DataTable from "react-data-table-component";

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

import { getCourses } from "../../../services/courseService";

const DataTableWithButtons = () => {
  const { skin } = useSkin();

  const [data, setData] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [loading, setLoading] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const customStyles = {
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
    expanderRow: {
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
  };

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);

        const response = await getCourses(
          currentPage + 1,
          rowsPerPage,
          searchValue
        );

        console.log("Courses API Response:", response.data);

        setData(response.data.courseDtos || []);
        setTotalCount(response.data.totalCount || 0);
      } catch (error) {
        console.error("خطا در دریافت دوره‌ها:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [currentPage, rowsPerPage, searchValue]);

  const handleFilter = (e) => {
    setSearchValue(e.target.value);
    setCurrentPage(0);
  };

  const handlePagination = (page) => {
    setCurrentPage(page.selected);
  };

  const CustomPagination = () => (
    <ReactPaginate
      previousLabel=""
      nextLabel=""
      forcePage={currentPage}
      onPageChange={handlePagination}
      pageCount={Math.ceil(totalCount / rowsPerPage)}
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
      containerClassName="pagination react-paginate separated-pagination pagination-sm justify-content-end pe-1"
    />
  );

  return (
    <Card
      style={{
        backgroundColor: skin === "dark" ? "#283046" : "#fff",
      }}
    >
      {/* <CardHeader>
        <CardTitle tag="h4">مدیریت دوره‌ها</CardTitle>
      </CardHeader> */}

      <Row className="align-items-end justify-content-between mx-0 mb-1">
        <Col md="4" sm="12" className="d-flex align-items-end gap-1 mt-1">
          <div className="d-flex align-items-center gap-1 flex-grow-1">
            <Label for="search-input">جست‌وجو</Label>
            <Input
              id="search-input"
              type="text"
              bsSize="sm"
              placeholder="جستو جوی دوره ها..."
              value={searchValue}
              onChange={handleFilter}
            />
          </div>

         
<Button
  color="primary"
  className="d-inline-flex align-items-center justify-content-center gap-1 text-nowrap"
>
  <Plus size={16} className="flex-shrink-0" />
  <span>افزودن دوره</span>
</Button>

        </Col>

        <Col md="2" sm="12" className="d-flex align-items-center gap-1">
          <Label for="rows-per-page"> نمایش</Label>
          <Input
            id="rows-per-page"
            type="select"
            bsSize="md"
            className="form-select"
            value={rowsPerPage}
            onChange={(e) => setRowsPerPage(Number(e.target.value))}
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
          data={data}
          columns={columns}
          customStyles={customStyles}
          expandableRows
          expandOnRowClicked
          expandableRowsComponent={ExpandableTable}
          expandableRowsHideExpander
          className="react-dataTable"
          sortIcon={<ChevronDown size={10} />}
          pagination
          paginationServer
          paginationComponent={CustomPagination}
          paginationDefaultPage={currentPage + 1}
          paginationTotalRows={totalCount}
          paginationPerPage={rowsPerPage}
          onChangePage={(page) => setCurrentPage(page - 1)}
        />
      </div>
    </Card>
  );
};

export default DataTableWithButtons;
