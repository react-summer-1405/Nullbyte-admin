
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import { useSkin } from "@hooks/useSkin";
import { ChevronDown, Plus } from "react-feather";

import DataTable from "react-data-table-component";
import ReactPaginate from "react-paginate";

import {
  Card,
  Row,
  Col,
  Input,
  Label,
  Alert,
  Spinner,
  Button,
} from "reactstrap";

import NewsCategoryStats from "./NewsCategoryStats";
import { getNewsCategoryColumns } from "./newsCategoryData";
import AddNewsCategoryModal from "./AddNewsCategoryModal";
import EditNewsCategoryModal from "./EditNewsCategoryModal";

import {
  getNewsCategories,
  createNewsCategory,
  updateNewsCategory,
} from "../../../services/newsService";

const NewsCategoryTable = () => {
  const { skin } = useSkin();

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchValue, setSearchValue] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const fetchNewsCategories = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getNewsCategories();

      setData(
        Array.isArray(response.data)
          ? response.data
          : []
      );
    } catch (error) {
      console.error(
        "خطا در دریافت دسته‌بندی اخبار:",
        error.response?.data || error.message
      );

      setError(
        "دریافت دسته‌بندی اخبار با خطا مواجه شد."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNewsCategories();
  }, [fetchNewsCategories]);

  const handleEdit = useCallback((category) => {
    setSelectedCategory(category);
    setIsEditModalOpen(true);
  }, []);

  const handleAdd = async (formData) => {
    try {
      setLoading(true);
      setError("");

      const dataToSend = new FormData();

      dataToSend.append(
        "CategoryName",
        formData.categoryName || ""
      );

      dataToSend.append(
        "GoogleTitle",
        formData.googleTitle || ""
      );

      dataToSend.append(
        "GoogleDescribe",
        formData.googleDescribe || ""
      );

      await createNewsCategory(dataToSend);

      await fetchNewsCategories();

      setCurrentPage(0);
      setIsAddModalOpen(false);

      return true;
    } catch (error) {
      console.error(
        "خطا در افزودن دسته‌بندی:",
        error.response?.data || error.message
      );

      setError(
        error.response?.data?.message ||
          "افزودن دسته‌بندی با خطا مواجه شد."
      );

      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (formData) => {
    try {
      setLoading(true);
      setError("");

      await updateNewsCategory(formData);

      await fetchNewsCategories();

      setIsEditModalOpen(false);
      setSelectedCategory(null);

      return true;
    } catch (error) {
      console.error(
        "خطا در ویرایش دسته‌بندی:",
        error.response?.data || error.message
      );

      setError(
        error.response?.data?.message ||
          "ویرایش دسته‌بندی با خطا مواجه شد."
      );

      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = (event) => {
    setSearchValue(event.target.value);
    setCurrentPage(0);
  };

  const handleRowsPerPage = (event) => {
    setRowsPerPage(Number(event.target.value));
    setCurrentPage(0);
  };

  const handlePagination = (page) => {
    setCurrentPage(page.selected);
  };

  const filteredData = useMemo(() => {
    const search = searchValue.trim().toLowerCase();

    if (!search) {
      return data;
    }

    return data.filter((item) => {
      const categoryName = item.categoryName || "";
      const googleTitle = item.googleTitle || "";
      const googleDescribe = item.GoogleDescribe || "";

      return `${categoryName} ${googleTitle} ${googleDescribe}`
        .toLowerCase()
        .includes(search);
    });
  }, [data, searchValue]);

  const totalCount = filteredData.length;

  const pageCount = Math.ceil(
    totalCount / rowsPerPage
  );

  const paginatedData = useMemo(() => {
    const startIndex = currentPage * rowsPerPage;

    return filteredData.slice(
      startIndex,
      startIndex + rowsPerPage
    );
  }, [filteredData, currentPage, rowsPerPage]);

  const columns = useMemo(
    () => getNewsCategoryColumns(handleEdit),
    [handleEdit]
  );

  const customStyles = useMemo(
    () => ({
      table: {
        style: {
          backgroundColor:
            skin === "dark" ? "#283046" : "#fff",
        },
      },
      headRow: {
        style: {
          backgroundColor:
            skin === "dark" ? "#343d55" : "#f3f2f7",
        },
      },
      headCells: {
        style: {
          backgroundColor:
            skin === "dark" ? "#343d55" : "#f3f2f7",
          color:
            skin === "dark" ? "#d0d2d6" : "#5e5873",
        },
      },
      rows: {
        style: {
          backgroundColor:
            skin === "dark" ? "#283046" : "#fff",
          color:
            skin === "dark" ? "#d0d2d6" : "#6e6b7b",
          borderBottomColor:
            skin === "dark" ? "#3b4253" : "#ebe9f1",
        },
      },
      cells: {
        style: {
          backgroundColor:
            skin === "dark" ? "#283046" : "#fff",
          color:
            skin === "dark" ? "#d0d2d6" : "#6e6b7b",
        },
      },
      noData: {
        style: {
          backgroundColor:
            skin === "dark" ? "#283046" : "#fff",
          color:
            skin === "dark" ? "#d0d2d6" : "#6e6b7b",
        },
      },
    }),
    [skin]
  );

  return (
    <>
      <Row className="match-height">
        <Col lg="3" md="4" xs="12">
          <NewsCategoryStats totalCount={data.length} />

          <Button
            color="primary"
            className="w-100"
            onClick={() => {
              setError("");
              setIsAddModalOpen(true);
            }}
            disabled={loading}
          >
            <Plus size={15} />
            <span className="align-middle ms-50">
              افزودن دسته‌بندی
            </span>
          </Button>
        </Col>

        <Col lg="9" md="8" xs="12">
          <Card
            style={{
              backgroundColor:
                skin === "dark" ? "#283046" : "#fff",
            }}
          >
            <Row className="align-items-end justify-content-between mx-0 mb-1">
              <Col
                md="5"
                sm="12"
                className="d-flex align-items-end gap-1 mt-1"
              >
                <div className="d-flex align-items-center gap-1 flex-grow-1">
                  <Label for="news-category-search">
                    جست‌وجو
                  </Label>

                  <Input
                    id="news-category-search"
                    type="text"
                    bsSize="sm"
                    placeholder="جست‌وجوی دسته‌بندی..."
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
                <Label for="news-category-rows">
                  نمایش
                </Label>

                <Input
                  id="news-category-rows"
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

            {error && (
              <Alert color="danger" className="mx-1">
                {error}
              </Alert>
            )}

            {loading ? (
              <div className="d-flex justify-content-center align-items-center py-3">
                <Spinner color="primary" />
              </div>
            ) : (
              <>
                <div className="react-dataTable">
                  <DataTable
                    noHeader
                    data={paginatedData}
                    columns={columns}
                    customStyles={customStyles}
                    className="react-dataTable"
                    sortIcon={<ChevronDown size={10} />}
                    noDataComponent="دسته‌بندی‌ای برای نمایش وجود ندارد"
                  />
                </div>

                <Row className="align-items-center mx-0 my-1">
                  <Col
                    xs="12"
                    md="6"
                    className="mb-1 mb-md-0"
                  >
                    <span className="text-muted">
                      تعداد دسته‌بندی‌ها: {totalCount}
                    </span>
                  </Col>

                  <Col
                    xs="12"
                    md="6"
                    className="d-flex justify-content-md-end"
                  >
                    {pageCount > 1 && (
                      <ReactPaginate
                        previousLabel=""
                        nextLabel=""
                        forcePage={Math.min(
                          currentPage,
                          pageCount - 1
                        )}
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
                    )}
                  </Col>
                </Row>
              </>
            )}
          </Card>
        </Col>
      </Row>

      <AddNewsCategoryModal
        isOpen={isAddModalOpen}
        toggle={() => setIsAddModalOpen(false)}
        onSave={handleAdd}
        loading={loading}
      />

      <EditNewsCategoryModal
        isOpen={isEditModalOpen}
        toggle={() => {
          setIsEditModalOpen(false);
          setSelectedCategory(null);
        }}
        category={selectedCategory}
        onSave={handleUpdate}
        loading={loading}
      />
    </>
  );
};

export default NewsCategoryTable;
