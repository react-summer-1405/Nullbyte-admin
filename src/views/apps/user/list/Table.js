import { Fragment, useState, useEffect } from "react";
import toast from "react-hot-toast";
import Sidebar from "./Sidebar";
import { columns } from "./columns";
import { getAllData, getData } from "../store";
import UserAccessModal from "./UserAccessModal";
import UserAnnouncementModal from "./UserAnnouncementModal";
import UserDeleteModal from "./UserDeleteModal";

import { useDispatch, useSelector } from "react-redux";
import Select from "react-select";
import ReactPaginate from "react-paginate";
import DataTable from "react-data-table-component";
import {
  ChevronDown,
  Share,
  Printer,
  FileText,
  File,
  Grid,
  Copy,
} from "react-feather";

import { selectThemeColors } from "@utils";

import {
  Row,
  Col,
  Card,
  Input,
  Label,
  Button,
  CardBody,
  CardTitle,
  CardHeader,
  DropdownMenu,
  DropdownItem,
  DropdownToggle,
  UncontrolledDropdown,
} from "reactstrap";

import "@styles/react/libs/react-select/_react-select.scss";
import "@styles/react/libs/tables/react-dataTable-component.scss";
import * as XLSX from "xlsx";

const CustomHeader = ({
  store,
  toggleSidebar,
  handlePerPage,
  rowsPerPage,
  handleFilter,
  searchTerm,
}) => {
  const convertArrayOfObjectsToCSV = (users) => {
    const headers = [
      "ID",
      "Full Name",
      "Username",
      "Email",
      "Role",
      "Registration Date",
      "Status",
    ];

    const rows = users.map((user) => [
      user.id,
      user.fullName,
      user.username,
      user.email,
      user.role,
      user.insertDate,
      user.status,
    ]);

    const escapeCSV = (value) => {
      const text = String(value ?? "");
      return `"${text.replace(/"/g, '""')}"`;
    };

    return [headers, ...rows]
      .map((row) => row.map(escapeCSV).join(","))
      .join("\r\n");
  };
  const downloadCSV = (users) => {
    if (!users?.length) return;

    const csv = convertArrayOfObjectsToCSV(users);

    const blob = new Blob(["\uFEFF", csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "users.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  const downloadExcel = (users) => {
    if (!users?.length) return;

    const excelData = users.map((user) => ({
      ID: user.id,
      "Full Name": user.fullName,
      Username: user.username,
      Email: user.email,
      Role: user.role,
      "Registration Date": user.insertDate
        ? new Date(user.insertDate).toLocaleDateString("en-US")
        : "-",
      Status: user.status,
    }));

    const worksheet = XLSX.utils.json_to_sheet(excelData);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Users");
    XLSX.writeFile(workbook, "users.xlsx");
  };

  const downloadPDF = async (users) => {
    if (!users?.length) return;

    const html2pdf = (await import("html2pdf.js")).default;

    const container = document.createElement("div");

    container.style.cssText = `
    width: 1000px;
    padding: 24px;
    background: white;
    color: #222;
    font-family: Tahoma, Arial, sans-serif;
  `;

    const title = document.createElement("h2");
    title.textContent = "Users List";
    container.appendChild(title);

    const table = document.createElement("table");
    table.style.cssText = `
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
  `;

    const headers = [
      "ID",
      "Full Name",
      "Email",
      "Role",
      "Registration Date",
      "Status",
    ];

    const rows = users.map((user) => [
      user.id,
      user.fullName,
      user.email,
      user.role,
      user.insertDate
        ? new Date(user.insertDate).toLocaleDateString("en-US")
        : "-",
      user.status,
    ]);

    const addRow = (values, isHeader = false) => {
      const tr = document.createElement("tr");

      values.forEach((value) => {
        const cell = document.createElement(isHeader ? "th" : "td");
        cell.textContent = String(value ?? "-");
        cell.dir = "auto";
        cell.style.cssText = `
        border: 1px solid #ddd;
        padding: 10px;
        text-align: left;
        overflow-wrap: anywhere;
        ${isHeader ? "background: #eee; font-weight: bold;" : ""}
      `;
        tr.appendChild(cell);
      });

      table.appendChild(tr);
    };

    addRow(headers, true);
    rows.forEach((row) => addRow(row));

    container.appendChild(table);

    const options = {
      margin: 8,
      filename: "users.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: {
        scale: 2,
        backgroundColor: "#ffffff",
      },
      jsPDF: {
        unit: "mm",
        format: "a4",
        orientation: "landscape",
      },
      pagebreak: {
        mode: ["css"],
        avoid: ["tr"],
      },
    };

    await document.fonts.ready;
    await html2pdf().set(options).from(container).save();
  };

  const printUsers = (users) => {
    if (!users?.length) return;

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      alert("Please allow pop-ups to print.");
      return;
    }

    const escapeHTML = (value) =>
      String(value ?? "-").replace(
        /[&<>"']/g,
        (char) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          }[char]),
      );

    const rows = users
      .map(
        (user) => `
    <tr>
      <td>${escapeHTML(user.id)}</td>
      <td dir="auto">${escapeHTML(user.fullName)}</td>
      <td>${escapeHTML(user.email)}</td>
      <td>${escapeHTML(user.role)}</td>
      <td>${escapeHTML(
        user.insertDate
          ? new Date(user.insertDate).toLocaleDateString("en-US")
          : "-",
      )}</td>
      <td>${escapeHTML(user.status)}</td>
    </tr>
  `,
      )
      .join("");

    printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8" />
        <title>Users List</title>
        <style>
          body { font-family: Tahoma, Arial, sans-serif; padding: 24px; }
          table { border-collapse: collapse; width: 100%; }
          th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
          th { background: #eee; }
          @page { size: A4 landscape; margin: 12mm; }
        </style>
      </head>
      <body>
        <h2>Users List</h2>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Registration Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </body>
    </html>
  `);

    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  const copyUsers = async (users) => {
    if (!users?.length) return;

    const headers = [
      "ID",
      "Full Name",
      "Email",
      "Role",
      "Registration Date",
      "Status",
    ];

    const rows = users.map((user) => [
      user.id,
      user.fullName,
      user.email,
      user.role,
      user.insertDate
        ? new Date(user.insertDate).toLocaleDateString("en-US")
        : "-",
      user.status,
    ]);

    const text = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => String(value ?? "").replace(/\t|\r?\n/g, " "))
          .join("\t"),
      )
      .join("\n");

    try {
      await navigator.clipboard.writeText(text);
      toast.success("Users copied successfully!");
    } catch (error) {
      console.error("Copy failed:", error);
      toast.error("Failed to copy users");
    }
  };

  return (
    <div className="invoice-list-table-header w-100 me-1 ms-50 mt-2 mb-75">
      <Row>
        <Col xl="6" className="d-flex align-items-center p-0">
          <div className="d-flex align-items-center w-100">
            <label htmlFor="rows-per-page">نمایش</label>
            <Input
              className="mx-50"
              type="select"
              id="rows-per-page"
              value={rowsPerPage}
              onChange={handlePerPage}
              style={{ width: "5rem" }}
            >
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
            </Input>
            <label htmlFor="rows-per-page">ردیف</label>
          </div>
        </Col>
        <Col
          xl="6"
          className="d-flex align-items-sm-center justify-content-xl-end justify-content-start flex-xl-nowrap flex-wrap flex-sm-row flex-column pe-xl-1 p-0 mt-xl-0 mt-1"
        >
          <div className="d-flex align-items-center mb-sm-0 mb-1 me-1">
            <label className="mb-0" htmlFor="search-invoice">
              جستجو:
            </label>
            <Input
              id="search-invoice"
              className="ms-50 w-100"
              type="text"
              value={searchTerm}
              onChange={(e) => handleFilter(e.target.value)}
            />
          </div>

          <div className="d-flex align-items-center table-header-actions">
            <UncontrolledDropdown className="me-1">
              <DropdownToggle color="secondary" caret outline>
                <Share className="font-small-4 me-50" />
                <span className="align-middle">خروجی</span>
              </DropdownToggle>
              <DropdownMenu>
                <DropdownItem
                  className="w-100"
                  onClick={() => printUsers(store.data)}
                >
                  <Printer className="font-small-4 me-50" />
                  <span className="align-middle">چاپ</span>
                </DropdownItem>
                <DropdownItem
                  className="w-100"
                  onClick={() => downloadCSV(store.data)}
                >
                  <FileText className="font-small-4 me-50" />
                  <span className="align-middle">CSV</span>
                </DropdownItem>
                <DropdownItem
                  className="w-100"
                  onClick={() => downloadExcel(store.data)}
                >
                  <File className="font-small-4 me-50" />
                  <span className="align-middle">اکسل</span>
                </DropdownItem>
                <DropdownItem
                  className="w-100"
                  onClick={() => downloadPDF(store.data)}
                >
                  <FileText className="font-small-4 me-50" />
                  <span className="align-middle">PDF</span>
                </DropdownItem>

                <DropdownItem
                  className="w-100"
                  onClick={() => copyUsers(store.data)}
                >
                  <Copy className="font-small-4 me-50" />
                  <span className="align-middle">کپی</span>
                </DropdownItem>
              </DropdownMenu>
            </UncontrolledDropdown>

            <Button
              className="add-new-user"
              color="primary"
              onClick={toggleSidebar}
            >
              افزودن کاربر جدید
            </Button>
          </div>
        </Col>
      </Row>
    </div>
  );
};

const UsersList = () => {
  const dispatch = useDispatch();
  const store = useSelector((state) => state.users);

  const [announcementUser, setAnnouncementUser] = useState(null);
  const [deleteModalUser, setDeleteModalUser] = useState(null);
  const [accessUser, setAccessUser] = useState(null);
  const [sort, setSort] = useState("desc");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortColumn, setSortColumn] = useState("id");
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentRole, setCurrentRole] = useState({
    value: "",
    label: "انتخاب نقش",
  });
  const [currentDelete, setCurrentDelete] = useState({
    value: "",
    label: "انتخاب وضعیت حذف",
  });
  const [currentStatus, setCurrentStatus] = useState({
    value: "",
    label: "انتخاب وضعیت",
    number: 0,
  });
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  useEffect(() => {
    dispatch(
      getData({
        sort,
        sortColumn,
        q: searchTerm,
        page: currentPage,
        perPage: rowsPerPage,
        role: currentRole.value,
        status: currentStatus.value,
        isDelete: currentDelete.value,
      }),
    );
  }, [
    dispatch,
    sort,
    sortColumn,
    currentPage,
    rowsPerPage,
    searchTerm,
    currentRole.value,
    currentStatus.value,
    currentDelete.value,
  ]);
  const roleOptions = [
    { value: "", label: "انتخاب نقش" },
    { value: "1", label: "مدیر" },
    { value: "2", label: "مدرس" },
    { value: "3", label: "دانشجو" },
    { value: "10", label: "مدیر ارشد" },
  ];
  const deleteOptions = [
    { value: "", label: "انتخاب وضعیت حذف" },
    { value: "true", label: "حذف‌شده" },
    { value: "false", label: "حذف‌نشده" },
  ];

  const statusOptions = [
    { value: "", label: "انتخاب وضعیت" },
    { value: "active", label: "فعال" },
    { value: "inactive", label: "غیرفعال" },
  ];

  const handlePagination = (page) => {
    setCurrentPage(page.selected + 1);
  };

  const handlePerPage = (e) => {
    const value = Number(e.target.value);
    setRowsPerPage(value);
    setCurrentPage(1);
  };
  const handleFilter = (val) => {
    setSearchTerm(val);
    setCurrentPage(1);
  };
  const CustomPagination = () => {
    const count = Number(Math.ceil(store.total / rowsPerPage));

    return (
      <ReactPaginate
        previousLabel={""}
        nextLabel={""}
        pageCount={count || 1}
        activeClassName="active"
        forcePage={currentPage !== 0 ? currentPage - 1 : 0}
        onPageChange={(page) => handlePagination(page)}
        pageClassName={"page-item"}
        nextLinkClassName={"page-link"}
        nextClassName={"page-item next"}
        previousClassName={"page-item prev"}
        previousLinkClassName={"page-link"}
        pageLinkClassName={"page-link"}
        containerClassName={
          "pagination react-paginate justify-content-end my-2 pe-1"
        }
      />
    );
  };

  // ** Table data to render
  const dataToRender = () => {
    return store.data;
  };

  const handleSort = (column, sortDirection) => {
    setSort(sortDirection);
    setSortColumn(column.sortField);
    setCurrentPage(1);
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
              <Label for="role-select">نقش</Label>
              <Select
                isClearable={false}
                value={currentRole}
                options={roleOptions}
                className="react-select"
                classNamePrefix="select"
                theme={selectThemeColors}
                onChange={(data) => {
                  setCurrentRole(data);
                  setCurrentPage(1);
                }}
              />
            </Col>
            <Col className="my-md-0 my-1" md="4">
              <Label for="delete-select"> وضعیت حذف</Label>
              <Select
                isClearable={false}
                className="react-select"
                classNamePrefix="select"
                options={deleteOptions}
                value={currentDelete}
                onChange={(data) => {
                  setCurrentDelete(data);
                  setCurrentPage(1);
                }}
              />
            </Col>
            <Col md="4">
              <Label for="status-select">وضعیت</Label>
              <Select
                theme={selectThemeColors}
                isClearable={false}
                className="react-select"
                classNamePrefix="select"
                options={statusOptions}
                value={currentStatus}
                onChange={(data) => {
                  setCurrentStatus(data);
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
            sortServer
            pagination
            responsive
            noDataComponent="هیچ کاربری یافت نشد"
            paginationServer
            columns={columns(
              (row) => setAccessUser(row),
              (row) => setAnnouncementUser(row),
               setDeleteModalUser
            )}
            onSort={handleSort}
            sortIcon={<ChevronDown />}
            className="react-dataTable"
            paginationComponent={CustomPagination}
            data={dataToRender()}
            subHeaderComponent={
              <CustomHeader
                store={store}
                searchTerm={searchTerm}
                rowsPerPage={rowsPerPage}
                handleFilter={handleFilter}
                handlePerPage={handlePerPage}
                toggleSidebar={toggleSidebar}
              />
            }
          />
        </div>
      </Card>

      <Sidebar open={sidebarOpen} toggleSidebar={toggleSidebar} />

      <UserAccessModal
        user={accessUser}
        onClose={() => setAccessUser(null)}
        onUpdated={() =>
          dispatch(
            getData({
              sort,
              sortColumn,
              q: searchTerm,
              page: currentPage,
              perPage: rowsPerPage,
              role: currentRole.value,
              status: currentStatus.value,
              isDelete: currentDelete.value,
            }),
          )
        }
      />

      <UserAnnouncementModal
  user={announcementUser}
  onClose={() => setAnnouncementUser(null)}
/>

<UserDeleteModal
  user={deleteModalUser}
  onClose={() => setDeleteModalUser(null)}
  onDeleted={() =>
    dispatch(
      getData({
        sort,
        sortColumn,
        q: searchTerm,
        page: currentPage,
        perPage: rowsPerPage,
        role: currentRole.value,
        status: currentStatus.value,
        isDelete: currentDelete.value,
      })
    )
  }
/>
    </Fragment>
  );
};

export default UsersList;
