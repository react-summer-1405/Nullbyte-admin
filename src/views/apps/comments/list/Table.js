
import { Fragment, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Select from "react-select";
import ReactPaginate from "react-paginate";
import DataTable from "react-data-table-component";
import toast from "react-hot-toast";
import { useSkin } from "@hooks/useSkin";

import {
  Row,
  Col,
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  Input,
  Label,
  Badge,
  Spinner,
} from "reactstrap";

import { Eye, Check, ChevronDown, Send } from "react-feather";
import { selectThemeColors } from "@utils";

import {
  getCourseComments,
  getNewsComments,
  acceptCourseComment,
} from "../store";

import apiClient from "../../../../services/apiClient";
import CommentDetailsModal from "./CommentDetailsModal";
import CommentReplyModal from "./CommentReplyModal";

import "@styles/react/libs/react-select/_react-select.scss";
import "@styles/react/libs/tables/react-dataTable-component.scss";

const getCurrentUserId = () => {
  try {
    const storedToken = localStorage.getItem("accessToken");

    if (!storedToken) return null;

    let token = storedToken;

    try {
      const parsed = JSON.parse(storedToken);
      if (typeof parsed === "string") token = parsed;
    } catch {}

    token = token.trim().replace(/^Bearer\s+/i, "");

    const payloadPart = token.split(".")[1];

    if (!payloadPart) return null;

    const normalized = payloadPart
      .replace(/-/g, "+")
      .replace(/_/g, "/");

    const payload = JSON.parse(
      atob(
        normalized.padEnd(
          Math.ceil(normalized.length / 4) * 4,
          "="
        )
      )
    );

    const id = Number(payload.accounts?.[0]?.id);

    return Number.isSafeInteger(id) && id > 0 ? id : null;
  } catch {
    return null;
  }
};

const Table = () => {
  const dispatch = useDispatch();
  const { skin } = useSkin();
  const cardBackground = skin === "dark" ? "#283046" : "#fff";

  const {
    courseComments,
    newsComments,
    courseTotalCount,
    courseLoading,
    newsLoading,
    courseError,
    newsError,
  } = useSelector((state) => state.comments);

  const [currentType, setCurrentType] = useState({
    value: "course",
    label: "دوره‌ها",
  });

  const [currentStatus, setCurrentStatus] = useState({
    value: "",
    label: "همه وضعیت‌ها",
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [replyComment, setReplyComment] = useState(null);
  const [selectedComment, setSelectedComment] = useState(null);
  const [approvingId, setApprovingId] = useState(null);

  const [currentTeacher, setCurrentTeacher] = useState({
    value: "",
    label: "همه استادها",
  });

  const [teacherOptions, setTeacherOptions] = useState([
    { value: "", label: "همه استادها" },
  ]);

  const [teachersLoading, setTeachersLoading] = useState(false);

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        setTeachersLoading(true);

        const response = await apiClient.get("/User/UserMannage", {
          params: {
            PageNumber: 1,
            RowsOfPage: 100,
            roleId: 2,
          },
        });

        const body = response.data;

        const users = Array.isArray(body)
          ? body
          : body?.listUser ?? body?.users ?? body?.data ?? [];

        const teachers = (Array.isArray(users) ? users : []).map((user) => ({
          value: String(user.id),
          label:
            [user.fName, user.lName].filter(Boolean).join(" ") ||
            user.userName ||
            `استاد ${user.id}`,
        }));

        setTeacherOptions([
          { value: "", label: "همه استادها" },
          ...teachers,
        ]);
      } catch (error) {
        console.error("Error fetching teachers:", error);
        toast.error("خطا در دریافت لیست استادها");
      } finally {
        setTeachersLoading(false);
      }
    };

    fetchTeachers();
  }, []);

  const typeOptions = [
    { value: "course", label: "دوره‌ها" },
    { value: "news", label: "اخبار" },
  ];

  const statusOptions = [
    { value: "", label: "همه وضعیت‌ها" },
    { value: "true", label: "تأیید شده" },
    { value: "false", label: "در انتظار تأیید" },
  ];

  const isCourse = currentType.value === "course";

  useEffect(() => {
    if (isCourse) {
      dispatch(
        getCourseComments({
          page: currentPage,
          perPage: rowsPerPage,
          search: searchTerm,
          accept: currentStatus.value,
          teacherId: currentTeacher.value,
        })
      );
    }
  }, [
    dispatch,
    isCourse,
    currentPage,
    rowsPerPage,
    searchTerm,
    currentStatus.value,
    currentTeacher.value,
  ]);

  const filteredNews = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) return newsComments;

    return newsComments.filter((comment) =>
      [
        comment.title,
        comment.describe,
        comment.authorName,
        comment.sourceTitle,
      ].some((value) =>
        String(value ?? "").toLowerCase().includes(query)
      )
    );
  }, [newsComments, searchTerm]);

  const newsPageData = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return filteredNews.slice(start, start + rowsPerPage);
  }, [filteredNews, currentPage, rowsPerPage]);

  const data = isCourse ? courseComments : newsPageData;
  const total = isCourse ? courseTotalCount : filteredNews.length;
  const loading = isCourse ? courseLoading : newsLoading;
  const error = isCourse ? courseError : newsError;

  const handleFilter = (value) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const handlePerPage = (event) => {
    setRowsPerPage(Number(event.target.value));
    setCurrentPage(1);
  };

  const handlePagination = (page) => {
    setCurrentPage(page.selected + 1);
  };

  const handleApprove = async (comment) => {
    if (comment.accept === true || approvingId) return;

    const confirmed = window.confirm(
      "آیا از تأیید این دیدگاه اطمینان دارید؟"
    );

    if (!confirmed) return;

    setApprovingId(comment.id);

    try {
      await dispatch(acceptCourseComment(comment.id)).unwrap();

      toast.success("درخواست تأیید دیدگاه انجام شد");

      await dispatch(
        getCourseComments({
          page: currentPage,
          perPage: rowsPerPage,
          search: searchTerm,
          accept: currentStatus.value,
          teacherId: currentTeacher.value,
        })
      ).unwrap();
    } catch (error) {
      toast.error(String(error || "خطا در تأیید دیدگاه"));
    } finally {
      setApprovingId(null);
    }
  };

  const columns = [
    {
      name: "نویسنده",
      width: "20%",
      cell: (row) => {
        const name =
          row.authorName &&
          row.authorName.trim().toLowerCase() !== "null null"
            ? row.authorName
            : "کاربر نامشخص";

        return (
          <div
            className="d-flex align-items-center py-50 w-100"
            style={{
              minWidth: 0,
              overflow: "hidden",
            }}
          >
            {row.pictureAddress ? (
              <img
                src={row.pictureAddress}
                alt=""
                className="rounded-circle me-1"
                style={{
                  width: 32,
                  height: 32,
                  objectFit: "cover",
                  flexShrink: 0,
                }}
              />
            ) : (
              <div
                className="rounded-circle bg-light-primary text-primary d-flex align-items-center justify-content-center me-1"
                style={{
                  width: 32,
                  height: 32,
                  flexShrink: 0,
                  fontWeight: 600,
                }}
              >
                {name.charAt(0)}
              </div>
            )}

            <span
              className="fw-medium text-body text-truncate"
              style={{
                minWidth: 0,
                flex: 1,
                overflow: "hidden",
                whiteSpace: "nowrap",
                textOverflow: "ellipsis",
              }}
              title={name}
            >
              {name}
            </span>
          </div>
        );
      },
    },
    {
      name: "عنوان دیدگاه",
      width: "20%",
      cell: (row) => {
        const title = row.title || "بدون عنوان";

        return (
          <span
            className="text-body"
            title={title}
            style={{
              display: "block",
              width: "100%",
              minWidth: 0,
              overflow: "hidden",
              whiteSpace: "nowrap",
              textOverflow: "ellipsis",
            }}
          >
            {title.length > 25
              ? `${title.slice(0, 25)}...`
              : title}
          </span>
        );
      },
    },
    {
      name: "متن دیدگاه",
      width: "35%",
      cell: (row) => {
        const text = row.describe || "متنی ثبت نشده";

        return (
          <span
            className="text-muted"
            title={text}
            style={{
              display: "block",
              width: "100%",
              minWidth: 0,
              overflow: "hidden",
              whiteSpace: "nowrap",
              textOverflow: "ellipsis",
            }}
          >
            {text.length > 55
              ? `${text.slice(0, 55)}...`
              : text}
          </span>
        );
      },
    },
    {
      name: "وضعیت",
      width: "13%",
      center: true,
      cell: (row) => {
        if (row.accept == null) {
          return (
            <Badge
              color="light-secondary"
              pill
              className="px-1 py-50"
            >
              نامشخص
            </Badge>
          );
        }

        return (
          <Badge
            color={row.accept ? "light-success" : "light-warning"}
            pill
            className="px-1 py-50"
          >
            {row.accept ? "تأیید شده" : "در انتظار تأیید"}
          </Badge>
        );
      },
    },
    {
      name: "عملیات",
      width: "12%",
      center: true,
      cell: (row) => (
        <div className="d-flex align-items-center justify-content-center gap-1">
          <Eye
            size={17}
            className="cursor-pointer text-primary"
            title="مشاهده جزئیات"
            onClick={() => setSelectedComment(row)}
          />

          <Send
            size={17}
            className="cursor-pointer text-primary"
            title="ارسال پاسخ"
            onClick={() => setReplyComment(row)}
          />

          {row.type === "course" && row.accept === false ? (
            approvingId === row.id ? (
              <Spinner size="sm" color="success" />
            ) : (
              <Check
                size={17}
                className="cursor-pointer text-success"
                title="تأیید دیدگاه"
                onClick={() => handleApprove(row)}
              />
            )
          ) : (
            <Check
              size={17}
              className={
                row.accept === true
                  ? "text-success"
                  : "text-muted"
              }
              style={{ opacity: 0.45 }}
              title={
                row.accept === true
                  ? "تأیید شده"
                  : "تأیید در دسترس نیست"
              }
            />
          )}
        </div>
      ),
    },
  ];

  const CustomHeader = () => (
    <div className="invoice-list-table-header w-100 me-1 ms-50 mt-2 mb-75">
      <Row className="align-items-center w-100">
        <Col xl="6" className="d-flex align-items-center p-0">
          <div className="d-flex align-items-center">
            <label htmlFor="comments-per-page" className="mb-0">
              نمایش
            </label>

            <Input
              type="select"
              id="comments-per-page"
              className="mx-50"
              value={rowsPerPage}
              onChange={handlePerPage}
              style={{ width: "5rem" }}
            >
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
            </Input>

            <label htmlFor="comments-per-page" className="mb-0">
              ردیف
            </label>
          </div>
        </Col>

        <Col
          xl="6"
          className="d-flex align-items-center justify-content-xl-end justify-content-start p-0 mt-xl-0 mt-1"
        >
          <div className="d-flex align-items-center">
            <label htmlFor="search-comments" className="mb-0">
              جستجو:
            </label>

            <Input
              id="search-comments"
              className="ms-50"
              type="text"
              value={searchTerm}
              onChange={(e) => handleFilter(e.target.value)}
              placeholder="جستجوی دیدگاه..."
              style={{ width: "200px" }}
            />
          </div>
        </Col>
      </Row>
    </div>
  );

  const CustomPagination = () => {
    const pageCount = Math.ceil(total / rowsPerPage);

    return (
      <ReactPaginate
        previousLabel=""
        nextLabel=""
        pageCount={pageCount || 1}
        activeClassName="active"
        forcePage={Math.min(
          currentPage - 1,
          Math.max(pageCount - 1, 0)
        )}
        onPageChange={handlePagination}
        pageClassName="page-item"
        nextLinkClassName="page-link"
        nextClassName="page-item next"
        previousClassName="page-item prev"
        previousLinkClassName="page-link"
        pageLinkClassName="page-link"
        containerClassName="pagination react-paginate justify-content-end my-2 pe-1"
      />
    );
  };

  return (
    <Fragment>
      <Card>
        <CardHeader>
          <CardTitle tag="h4">فیلترها</CardTitle>
        </CardHeader>

        <CardBody>
          <Row>
            <Col md="4">
              <Label>استاد</Label>

              <Select
                theme={selectThemeColors}
                styles={{
                  menuList: (provided) => ({
                    ...provided,
                    scrollbarColor:
                      skin === "dark"
                        ? "#676D7D #283046"
                        : "#B9B9C3 #FFFFFF",
                  }),
                }}
                isClearable={false}
                isDisabled={!isCourse}
                isLoading={teachersLoading}
                className="react-select"
                classNamePrefix="select"
                options={teacherOptions}
                value={currentTeacher}
                onChange={(option) => {
                  setCurrentTeacher(option);
                  setCurrentPage(1);
                }}
              />
            </Col>

            <Col md="4" className="mt-md-0 mt-1">
              <Label>نوع دیدگاه</Label>

              <Select
                theme={selectThemeColors}
                isClearable={false}
                className="react-select"
                classNamePrefix="select"
                options={typeOptions}
                value={currentType}
                onChange={(option) => {
                  setCurrentType(option);
                  setCurrentTeacher(teacherOptions[0]);
                  setCurrentStatus(statusOptions[0]);
                  setSearchTerm("");
                  setCurrentPage(1);

                  if (option.value === "news") {
                    dispatch(getNewsComments());
                  }
                }}
              />
            </Col>

            <Col md="4" className="mt-md-0 mt-1">
              <Label>وضعیت دیدگاه</Label>

              <Select
                theme={selectThemeColors}
                isClearable={false}
                isDisabled={!isCourse}
                className="react-select"
                classNamePrefix="select"
                options={statusOptions}
                value={currentStatus}
                onChange={(option) => {
                  setCurrentStatus(option);
                  setCurrentPage(1);
                }}
              />
            </Col>
          </Row>
        </CardBody>
      </Card>

      <Card className="overflow-hidden">
        <div className="react-dataTable">
          <DataTable
            noHeader
            subHeader
            subHeaderComponent={<CustomHeader />}
            pagination
            noDataComponent="هیچ دیدگاهی یافت نشد"
            columns={columns}
            sortIcon={<ChevronDown />}
            className="react-dataTable"
            paginationServer
            paginationComponent={CustomPagination}
            data={data}
            progressPending={loading}
            progressComponent={
              <div
                className="d-flex align-items-center justify-content-center gap-1 w-100"
                style={{
                  backgroundColor: cardBackground,
                  minHeight: "110px",
                }}
              >
                <Spinner color="primary" size="sm" />
                <span>در حال دریافت دیدگاه‌ها...</span>
              </div>
            }
            customStyles={{
              progress: {
                style: {
                  backgroundColor: cardBackground,
                  color:
                    skin === "dark" ? "#d0d2d6" : "#6e6b7b",
                },
              },
            }}
          />
        </div>
      </Card>

      <CommentDetailsModal
        comment={selectedComment}
        onClose={() => setSelectedComment(null)}
      />

      <CommentReplyModal
        comment={replyComment}
        onClose={() => setReplyComment(null)}
        onSent={() => {
          if (replyComment?.type === "course") {
            dispatch(
              getCourseComments({
                page: currentPage,
                perPage: rowsPerPage,
                search: searchTerm,
                accept: currentStatus.value,
                teacherId: currentTeacher.value,
              })
            );
          } else {
            dispatch(getNewsComments());
          }
        }}
        currentUserId={getCurrentUserId()}
        userIpAddress="127.0.0.1"
      />

      {error && (
        <div className="text-danger mb-2">
          {String(error)}
        </div>
      )}
    </Fragment>
  );
};

export default Table;
