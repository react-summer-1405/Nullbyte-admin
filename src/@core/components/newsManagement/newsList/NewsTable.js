
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSkin } from "@hooks/useSkin";
import ReactPaginate from "react-paginate";
import DataTable from "react-data-table-component";
import {
  Activity,
  BookOpen,
  ChevronDown,
  Plus,
  Slash,
} from "react-feather";
import {
  Button,
  Card,
  CardBody,
  CardText,
  CardTitle,
  Col,
  Input,
  Label,
  Row,
} from "reactstrap";

import { getNews } from "../../../services/newsService";
import { getColumns } from "./newsData";

const PAGE_SIZE_FOR_STATS = 100;

const isNewsActive = (news) =>
  news.active === true ||
  news.active === 1 ||
  news.active === "true";

const getTableStyles = (skin) => {
  const isDark = skin === "dark";
  const backgroundColor = isDark ? "#283046" : "#fff";
  const headerBackground = isDark ? "#343d55" : "#f3f2f7";
  const textColor = isDark ? "#d0d2d6" : "#6e6b7b";

  return {
    table: {
      style: { backgroundColor },
    },
    headRow: {
      style: { backgroundColor: headerBackground },
    },
    headCells: {
      style: {
        backgroundColor: headerBackground,
        color: isDark ? "#d0d2d6" : "#5e5873",
      },
    },
    rows: {
      style: {
        backgroundColor,
        color: textColor,
        borderBottomColor: isDark ? "#3b4253" : "#ebe9f1",
      },
    },
    cells: {
      style: { backgroundColor, color: textColor },
    },
    noData: {
      style: { backgroundColor, color: textColor },
    },
  };
};

const NewsStatCard = ({ title, value, icon: Icon, style }) => (
  <Card style={style}>
    <CardBody className="d-flex align-items-center justify-content-between">
      <div className="avatar bg-light-primary">
        <div className="avatar-content">
          <Icon size={20} className="text-primary" />
        </div>
      </div>

      <div dir="ltr">
        <CardText className="fw-bolder fs-3 mb-0 text-body">
          {value.toLocaleString("fa-IR")}
        </CardText>
        <CardTitle tag="h6" className="mb-1 text-muted">
          {title}
        </CardTitle>
      </div>
    </CardBody>
  </Card>
);

const NewsTable = () => {
  const { skin } = useSkin();
  const navigate = useNavigate();

  const [news, setNews] = useState([]);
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

  const columns = getColumns(navigate);
  const customStyles = getTableStyles(skin);

  const cardStyle = {
    backgroundColor: skin === "dark" ? "#283046" : "#fff",
    height: "90px",
  };

  useEffect(() => {
    let isMounted = true;

    const loadNews = async () => {
      setLoading(true);

      try {
        const response = await getNews(
          currentPage + 1,
          rowsPerPage,
          searchValue
        );

        if (!isMounted) return;

        setNews(response.data.news || []);
        setTotalCount(response.data.totalCount || 0);
      } catch (error) {
        console.error("خطا در دریافت اخبار:", error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadNews();

    return () => {
      isMounted = false;
    };
  }, [currentPage, rowsPerPage, searchValue]);

  useEffect(() => {
    let isMounted = true;

    const loadNewsStats = async () => {
      try {
        const firstResponse = await getNews(
          1,
          PAGE_SIZE_FOR_STATS,
          ""
        );

        const firstNews = firstResponse.data.news || [];
        const total = firstResponse.data.totalCount || 0;
        const pageCount = Math.ceil(
          total / PAGE_SIZE_FOR_STATS
        );

        const requests = [];

        for (let page = 2; page <= pageCount; page++) {
          requests.push(
            getNews(page, PAGE_SIZE_FOR_STATS, "")
          );
        }

        const responses = await Promise.all(requests);

        const allNews = [
          ...firstNews,
          ...responses.flatMap(
            (response) => response.data.news || []
          ),
        ];

        const active = allNews.filter(isNewsActive).length;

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

    loadNewsStats();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleSearch = (event) => {
    setSearchValue(event.target.value);
    setCurrentPage(0);
  };

  const handleRowsPerPageChange = (event) => {
    setRowsPerPage(Number(event.target.value));
    setCurrentPage(0);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page.selected);
  };

  const CustomPagination = () => (
    <ReactPaginate
      previousLabel=""
      nextLabel=""
      forcePage={currentPage}
      onPageChange={handlePageChange}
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
      <Row>
        <Col md="4" sm="12">
          <NewsStatCard
            title="مجموع اخبار و مقالات"
            value={newsStats.total}
            icon={BookOpen}
            style={cardStyle}
          />
        </Col>

        <Col md="4" sm="12">
          <NewsStatCard
            title="اخبار و مقالات فعال"
            value={newsStats.active}
            icon={Activity}
            style={cardStyle}
          />
        </Col>

        <Col md="4" sm="12">
          <NewsStatCard
            title="اخبار و مقالات غیرفعال"
            value={newsStats.inactive}
            icon={Slash}
            style={cardStyle}
          />
        </Col>
      </Row>

      <Card
        style={{
          backgroundColor: skin === "dark" ? "#283046" : "#fff",
        }}
      >
        <Row className="align-items-end justify-content-between mx-0 mb-1">
          <Col
            md="4"
            sm="12"
            className="d-flex align-items-end gap-1 mt-1"
          >
            <div className="d-flex align-items-center gap-1 flex-grow-1">
              <Label for="search-input">جست‌وجو</Label>

              <Input
                id="search-input"
                type="text"
                bsSize="sm"
                placeholder="جست‌وجوی مقاله..."
                value={searchValue}
                onChange={handleSearch}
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
              onChange={handleRowsPerPageChange}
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
            data={news}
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
