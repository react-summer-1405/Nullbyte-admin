
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSkin } from "@hooks/useSkin";
import { getColumns } from "./newsData";

import ReactPaginate from "react-paginate";
import {
  ChevronDown,
  Plus,
  BookOpen,
  Activity,
  Slash,
} from "react-feather";

import DataTable from "react-data-table-component";

import {
  Card,
  CardBody,
  CardTitle,
  CardText,
  Row,
  Col,
  Input,
  Label,
  Button,
} from "reactstrap";

import { getNews } from "../../../services/newsService";

const NewsTable = () => {
  const { skin } = useSkin();
  const navigate = useNavigate();
  const columns = getColumns(navigate);

  const [data, setData] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [loading, setLoading] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const [newsStats, setNewsStats] = useState({
    total: 0,
    active: 0,
    inactive: 0,
  });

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
    noData: {
      style: {
        backgroundColor: skin === "dark" ? "#283046" : "#fff",
        color: skin === "dark" ? "#d0d2d6" : "#6e6b7b",
      },
    },
  };

  const statCardStyle = {
    backgroundColor: skin === "dark" ? "#283046" : "#fff",
    height: "90px",
  };

  useEffect(() => {
    let isMounted = true;

    const fetchNews = async () => {
      try {
        setLoading(true);

        const response = await getNews(
          currentPage + 1,
          rowsPerPage,
          searchValue
        );

        if (!isMounted) return;

        setData(response.data.news || []);
        setTotalCount(response.data.totalCount || 0);
      } catch (error) {
        console.error("خطا در دریافت اخبار:", error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchNews();

    return () => {
      isMounted = false;
    };
  }, [currentPage, rowsPerPage, searchValue]);

  useEffect(() => {
    let isMounted = true;

    const fetchNewsStats = async () => {
      try {
        const pageSize = 100;

        const firstResponse = await getNews(1, pageSize, "");
        const firstPageNews = firstResponse.data.news || [];
        const total = firstResponse.data.totalCount || 0;

        const totalPages = Math.ceil(total / pageSize);

        const remainingRequests = [];

        for (let page = 2; page <= totalPages; page++) {
          remainingRequests.push(getNews(page, pageSize, ""));
        }

        const remainingResponses = await Promise.all(remainingRequests);

        const allNews = [
          ...firstPageNews,
          ...remainingResponses.flatMap(
            (response) => response.data.news || []
          ),
        ];

        const active = allNews.filter(
          (news) =>
            news.active === true ||
            news.active === 1 ||
            news.active === "true"
        ).length;

        if (isMounted) {
          setNewsStats({
            total,
            active,
            inactive: total - active,
          });
        }
      } catch (error) {
        console.error("خطا در دریافت آمار اخبار:", error);
      }
    };

    fetchNewsStats();

    return () => {
      isMounted = false;
    };
  }, []);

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
    <>
      <Row className="">
        <Col md="4" sm="12">
          <Card style={statCardStyle}>
            <CardBody className="d-flex align-items-center justify-content-between">
              <div className="avatar bg-light-primary">
                <div className="avatar-content">
                  <BookOpen size={20} className="text-primary" />
                </div>
              </div>
              <div dir="ltr">
                <CardText className="fw-bolder fs-3 mb-0 text-body">
                  {newsStats.total.toLocaleString("fa-IR")}
                </CardText>
                <CardTitle tag="h6" className="mb-1 text-muted">
                  مجموع اخبار و مقالات
                </CardTitle>
              </div>
            </CardBody>
          </Card>
        </Col>

        <Col md="4" sm="12">
          <Card style={statCardStyle}>
            <CardBody className="d-flex align-items-center justify-content-between">
              <div className="avatar bg-light-primary">
                <div className="avatar-content">
                  <Activity size={20} className="text-primary" />
                </div>
              </div>
              <div dir="ltr">
                <CardText className="fw-bolder fs-3 mb-0 text-body">
                  {newsStats.active.toLocaleString("fa-IR")}
                </CardText>
                <CardTitle tag="h5" className="mb-1 text-muted">
                  اخبار و مقالات فعال
                </CardTitle>
              </div>
            </CardBody>
          </Card>
        </Col>

        <Col md="4" sm="12">
          <Card style={statCardStyle}>
            <CardBody className="d-flex align-items-center justify-content-between">
              <div className="avatar bg-light-primary">
                <div className="avatar-content">
                  <Slash size={20} className="text-primary" />
                </div>
              </div>
              <div dir="ltr">
                <CardText className="fw-bolder fs-3 mb-0 text-body">
                  {newsStats.inactive.toLocaleString("fa-IR")}
                </CardText>
                <CardTitle tag="h5" className="mb-1 text-muted">
                  اخبار و مقالات غیرفعال
                </CardTitle>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>

      <Card
        style={{
          backgroundColor: skin === "dark" ? "#283046" : "#fff",
        }}
      >
        <Row className="align-items-end justify-content-between mx-0 mb-1">
          <Col md="4" sm="12" className="d-flex align-items-end gap-1 mt-1">
            <div className="d-flex align-items-center gap-1 flex-grow-1">
              <Label for="search-input">جست‌وجو</Label>

              <Input
                id="search-input"
                type="text"
                bsSize="sm"
                placeholder="جست‌وجوی مقاله..."
                value={searchValue}
                onChange={handleFilter}
              />
            </div>

            <Button
              color="primary"
              className="text-nowrap"
              onClick={() => navigate("/AddNews")}
            >
              <Plus size={15} />
              <span className="align-middle ms-50">
                افزودن مقاله
              </span>
            </Button>
          </Col>

          <Col
            md="2"
            sm="12"
            className="d-flex align-items-center gap-1 mt-1"
          >
            <Label for="rows-per-page">نمایش</Label>

            <Input
              id="rows-per-page"
              type="select"
              bsSize="md"
              className="form-select"
              value={rowsPerPage}
              onChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setCurrentPage(0);
              }}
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
    </>
  );
};

export default NewsTable;
