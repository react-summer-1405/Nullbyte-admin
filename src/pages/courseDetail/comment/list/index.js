// ** React Imports
import { useState, useMemo } from "react";

// ** Third Party Components
import ReactPaginate from "react-paginate";
import { ChevronDown } from "react-feather";
import DataTable from "react-data-table-component";
import { useMutation, useQuery } from "@tanstack/react-query";

// ** Reactstrap Imports
import { Input, Row, Col, Card, Spinner } from "reactstrap";

// ** Styles
import "@styles/react/apps/app-invoice.scss";
import "@styles/react/libs/tables/react-dataTable-component.scss";
import { getCourseComment } from "../../../../core/Get";
import { acceptComment } from "../../../../core/Post";

const CustomHeader = ({
  handleFilter,
  value,
  handlePerPage,
  rowsPerPage,
  title,
  customComponent,
}) => (
  <div className="invoice-list-table-header w-100 py-2">
    <Row>
      <Col lg="8" className="d-flex align-items-center px-0 px-lg-1">
        <div
          dir="rtl"
          className="d-flex justify-content-start align-items-center"
        >
          <label className="font-bold text-[16px]" htmlFor="search-invoice">
            جستجو
          </label>
          <Input
            id="search-invoice"
            className="ms-50 me-2 w-100"
            type="text"
            value={value}
            onChange={(e) => handleFilter(e.target.value)}
            placeholder={`جستجو ${title} ...`}
          />
          {customComponent}
        </div>
      </Col>
      <Col
        lg="4"
        className="actions-right d-flex align-items-center justify-content-lg-end flex-lg-nowrap flex-wrap mt-lg-0 mt-1 pe-lg-1 p-0"
      >
        <div dir="rtl" className="d-flex align-items-center me-2">
          <label className="font-bold text-[14px]" htmlFor="rows-per-page">
            نمایش
          </label>
          <Input
            type="select"
            id="rows-per-page"
            value={rowsPerPage}
            onChange={handlePerPage}
            className="form-control ms-50 pe-3"
          >
            <option value="10">10</option>
            <option value="25">25</option>
            <option value="50">50</option>
          </Input>
        </div>
      </Col>
    </Row>
  </div>
);

const LoadingComponent = (isLoading = Boolean) => {
  return <Spinner color="primary" />;
};
const InvoiceList = ({
  columns,
  service,
  id,
  title,
  text,
  customComponent,
}) => {
  const [value, setValue] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const { mutateAcceptComment } = useMutation({
    mutationFn: acceptComment,
  });

  const { data, isLoading, error } = useQuery({
    queryKey: [text, id],
    queryFn: service,
  });

  const allData = data ?? [];

  const filtered = useMemo(() => {
    const q = value.trim().toLowerCase();
    if (!q) return allData;
    return allData.filter((item) =>
      JSON.stringify(item).toLowerCase().includes(q),
    );
  }, [allData, value]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / rowsPerPage));
  const pageData = filtered.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage,
  );

  const handleFilter = (val) => {
    setValue(val);
    setCurrentPage(1);
  };

  const handlePerPage = (e) => {
    setRowsPerPage(parseInt(e.target.value));
    setCurrentPage(1);
  };

  const CustomPagination = () => (
    <ReactPaginate
      nextLabel=""
      breakLabel="..."
      previousLabel=""
      pageCount={pageCount}
      activeClassName="active"
      breakClassName="page-item"
      pageClassName="page-item"
      breakLinkClassName="page-link"
      nextLinkClassName="page-link"
      pageLinkClassName="page-link"
      nextClassName="page-item next"
      previousLinkClassName="page-link"
      previousClassName="page-item prev"
      onPageChange={(page) => setCurrentPage(page.selected + 1)}
      forcePage={currentPage - 1}
      containerClassName="pagination react-paginate justify-content-end p-1"
    />
  );

  return (
    <div className="invoice-list-wrapper rounded-2xl">
      <Card>
        <div className="invoice-list-dataTable react-dataTable">
          <DataTable
            noHeader
            pagination
            paginationServer
            progressPending={isLoading}
            progressComponent={<Spinner color="primary" />}
            subHeader
            columns={columns}
            responsive
            data={pageData}
            sortIcon={<ChevronDown />}
            className="react-dataTable"
            paginationDefaultPage={currentPage}
            paginationComponent={CustomPagination}
            subHeaderComponent={
              <CustomHeader
                value={value}
                rowsPerPage={rowsPerPage}
                handleFilter={handleFilter}
                handlePerPage={handlePerPage}
                title={title}
                customComponent={customComponent}
              />
            }
          />
        </div>
      </Card>
    </div>
  );
};

export default InvoiceList;
