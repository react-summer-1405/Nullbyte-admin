
import { useEffect, useMemo, useState } from "react";

import {
  Row,
  Col,
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Button,
  Table,
  Spinner,
  Input,
  Label,
  Badge,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "reactstrap";

import {
  Video,
  Calendar,
  Plus,
  Clock,
  MessageCircle,
  Trash2,
  Users,
} from "react-feather";

import toast from "react-hot-toast";

import {
  getMeetings,
  deleteMeeting,
  startMeeting,
} from "@src/services/meetingService";

import "./MeetingRoom.css";

import SidebarNewMeeting from "./SidebarNewMeeting";
import MeetingChatModal from "./MeetingChatModal";

const MeetingManagement = () => {
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [chatOpen, setChatOpen] = useState(false);
  const [selectedMeeting, setSelectedMeeting] = useState(null);

  const [deletingId, setDeletingId] = useState(null);
  const [startingId, setStartingId] = useState(null);

  const [courseFilter, setCourseFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // مودال تأیید حذف
  const [meetingToDelete, setMeetingToDelete] = useState(null);

  // ========================================
  // Load Meetings
  // ========================================

  const loadMeetings = async () => {
    try {
      const data = await getMeetings();
      setMeetings(data || []);
    } catch (error) {
      console.error("LOAD MEETINGS ERROR:", error);
      toast.error("دریافت جلسات با خطا مواجه شد");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMeetings();
  }, []);

  // ========================================
  // Meeting Status
  // ========================================

  const getMeetingStatus = (meeting) => {
    if (meeting.isEnded === true) {
      return {
        value: "finished",
        label: "پایان یافته",
        color: "light-secondary",
      };
    }

    if (meeting.isStarted === true) {
      return {
        value: "ongoing",
        label: "در حال برگزاری",
        color: "light-success",
      };
    }

    return {
      value: "upcoming",
      label: "شروع نشده",
      color: "light-warning",
    };
  };

  // ========================================
  // Start / Join Meeting
  // ========================================

  const handleJoinMeeting = async (meeting) => {
    if (!meeting?.$id) return;

    if (startingId === meeting.$id) return;

    if (meeting.isEnded === true) {
      toast.error("این جلسه به پایان رسیده است");
      return;
    }

    const newTab = window.open("about:blank", "_blank");

    if (!newTab) {
      toast.error("مرورگر اجازه باز کردن تب جدید را نداد");
      return;
    }

    try {
      setStartingId(meeting.$id);

      if (meeting.isStarted !== true) {
        await startMeeting(meeting.$id);

        setMeetings((previous) =>
          previous.map((item) =>
            item.$id === meeting.$id
              ? {
                  ...item,
                  isStarted: true,
                  isEnded: false,
                }
              : item
          )
        );

        toast.success("جلسه با موفقیت شروع شد");
      } else {
        toast.success("در حال ورود مجدد به جلسه...");
      }

      newTab.location.href = `/meeting-room/${meeting.$id}`;

      await loadMeetings();
    } catch (error) {
      console.error("START / JOIN MEETING ERROR:", error);

      newTab.close();

      toast.error("ورود یا شروع جلسه با خطا مواجه شد");
    } finally {
      setStartingId(null);
    }
  };

  // ========================================
  // Sidebar
  // ========================================

  const toggleSidebar = () => {
    setIsSidebarOpen((previous) => !previous);
  };

  // ========================================
  // Chat
  // ========================================

  const handleOpenChat = (meeting) => {
    if (!meeting?.$id) return;

    setSelectedMeeting(meeting);
    setChatOpen(true);
  };

  const handleCloseChat = () => {
    setChatOpen(false);
  };

  const handleChatClosed = () => {
    setSelectedMeeting(null);
  };

  // ========================================
  // Date & Time
  // ========================================

  const formatDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "—";

    return parsedDate.toLocaleDateString("fa-IR");
  };

  const formatTime = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "—";

    return parsedDate.toLocaleTimeString("fa-IR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // ========================================
  // Delete Meeting
  // ========================================

  // باز کردن مودال تأیید حذف
  const handleDeleteMeeting = (meeting) => {
    if (!meeting?.$id || deletingId) return;

    setMeetingToDelete(meeting);
  };

  // بستن مودال
  const handleCloseDeleteModal = () => {
    if (deletingId) return;

    setMeetingToDelete(null);
  };

  // تأیید و حذف جلسه
  const confirmDeleteMeeting = async () => {
    if (!meetingToDelete || deletingId) return;

    const meeting = meetingToDelete;

    try {
      setDeletingId(meeting.$id);

      await deleteMeeting(meeting.$id);

      setMeetings((previous) =>
        previous.filter((item) => item.$id !== meeting.$id)
      );

      toast.success("جلسه با موفقیت حذف شد");

      if (selectedMeeting?.$id === meeting.$id) {
        handleCloseChat();
      }

      setMeetingToDelete(null);
    } catch (error) {
      console.error("DELETE MEETING ERROR:", error);
      toast.error("خطا در حذف جلسه");
    } finally {
      setDeletingId(null);
    }
  };

  // ========================================
  // Sorted Meetings
  // ========================================

  const sortedMeetings = useMemo(() => {
    return [...meetings].sort((a, b) => {
      if (a.isStarted === true && a.isEnded !== true) return -1;
      if (b.isStarted === true && b.isEnded !== true) return 1;

      return (
        new Date(a.startAt).getTime() -
        new Date(b.startAt).getTime()
      );
    });
  }, [meetings]);

  // ========================================
  // Statistics
  // ========================================

  const stats = useMemo(() => {
    const today = new Date();

    const todayStart = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate()
    ).getTime();

    const tomorrowStart = todayStart + 24 * 60 * 60 * 1000;

    let todayCount = 0;
    let ongoingCount = 0;
    let upcomingCount = 0;

    meetings.forEach((meeting) => {
      const start = new Date(meeting.startAt).getTime();
      const status = getMeetingStatus(meeting);

      if (start >= todayStart && start < tomorrowStart) {
        todayCount++;
      }

      if (status.value === "ongoing") {
        ongoingCount++;
      }

      if (status.value === "upcoming") {
        upcomingCount++;
      }
    });

    return {
      todayCount,
      ongoingCount,
      upcomingCount,
      totalCount: meetings.length,
    };
  }, [meetings]);

  // ========================================
  // Next Meeting
  // ========================================

  const nextMeeting = useMemo(() => {
    const activeMeeting = sortedMeetings.find(
      (meeting) =>
        meeting.isStarted === true &&
        meeting.isEnded !== true
    );

    if (activeMeeting) return activeMeeting;

    return (
      sortedMeetings.find(
        (meeting) => meeting.isEnded !== true
      ) || null
    );
  }, [sortedMeetings]);

  // ========================================
  // Filters
  // ========================================

  const filteredMeetings = useMemo(() => {
    return sortedMeetings.filter((meeting) => {
      const status = getMeetingStatus(meeting);

      const matchesCourse =
        !courseFilter ||
        String(meeting.courseId) === String(courseFilter);

      const matchesStatus =
        statusFilter === "all" ||
        status.value === statusFilter;

      return matchesCourse && matchesStatus;
    });
  }, [sortedMeetings, courseFilter, statusFilter]);

  // ========================================
  // Course Options
  // ========================================

  const courseOptions = useMemo(() => {
    return [
      ...new Set(
        meetings
          .map((meeting) => meeting.courseId)
          .filter(Boolean)
      ),
    ];
  }, [meetings]);

  // ========================================
  // Render
  // ========================================

  return (
    <div className="meeting-management" dir="rtl">

      {/* Page Header */}

      <div className="d-flex flex-wrap justify-content-between align-items-center mb-2">
        <div>
          <h3 className="mb-1">
            مدیریت جلسات آنلاین
          </h3>

          <p className="text-muted mb-0">
            مدیریت، مشاهده و پیگیری جلسات آنلاین دوره‌ها
          </p>
        </div>

        <Button
          color="primary"
          onClick={toggleSidebar}
          className="mt-1"
        >
          <Plus size={16} className="me-1" />
          افزودن جلسه جدید
        </Button>
      </div>

      {/* Statistics */}

      <Row className="mb-2">

        <Col xl="3" sm="6">
          <Card className="meeting-card">
            <CardBody className="d-flex align-items-center">
              <div className="avatar bg-light-primary rounded me-2 p-1">
                <Calendar size={22} className="text-primary" />
              </div>

              <div>
                <h4 className="mb-0">{stats.todayCount}</h4>
                <small className="text-muted">جلسات امروز</small>
              </div>
            </CardBody>
          </Card>
        </Col>

        <Col xl="3" sm="6">
          <Card className="meeting-card">
            <CardBody className="d-flex align-items-center">
              <div className="avatar bg-light-success rounded me-2 p-1">
                <Video size={22} className="text-success" />
              </div>

              <div>
                <h4 className="mb-0">{stats.ongoingCount}</h4>
                <small className="text-muted">جلسات در حال برگزاری</small>
              </div>
            </CardBody>
          </Card>
        </Col>

        <Col xl="3" sm="6">
          <Card className="meeting-card">
            <CardBody className="d-flex align-items-center">
              <div className="avatar bg-light-warning rounded me-2 p-1">
                <Clock size={22} className="text-warning" />
              </div>

              <div>
                <h4 className="mb-0">{stats.upcomingCount}</h4>
                <small className="text-muted">جلسات شروع نشده</small>
              </div>
            </CardBody>
          </Card>
        </Col>

        <Col xl="3" sm="6">
          <Card className="meeting-card">
            <CardBody className="d-flex align-items-center">
              <div className="avatar bg-light-info rounded me-2 p-1">
                <Users size={22} className="text-info" />
              </div>

              <div>
                <h4 className="mb-0">{stats.totalCount}</h4>
                <small className="text-muted">مجموع جلسات</small>
              </div>
            </CardBody>
          </Card>
        </Col>

      </Row>

      <Row>

        {/* Meetings Table */}

        <Col xl="8" lg="7">
          <Card className="meeting-card">

            <CardHeader className="d-flex justify-content-between align-items-center flex-wrap">
              <CardTitle tag="h4" className="mb-0">
                فهرست جلسات
              </CardTitle>

              <Badge color="light-primary">
                {filteredMeetings.length} جلسه
              </Badge>
            </CardHeader>

            <CardBody>

              {/* Filters */}

              <Row className="mb-2">

                <Col md="6" className="mb-1">
                  <Label for="courseFilter">
                    فیلتر بر اساس دوره
                  </Label>

                  <Input
                    id="courseFilter"
                    type="select"
                    value={courseFilter}
                    onChange={(event) =>
                      setCourseFilter(event.target.value)
                    }
                  >
                    <option value="">همه دوره‌ها</option>

                    {courseOptions.map((courseId) => (
                      <option key={courseId} value={courseId}>
                        {courseId}
                      </option>
                    ))}
                  </Input>
                </Col>

                <Col md="6" className="mb-1">
                  <Label for="statusFilter">
                    فیلتر بر اساس وضعیت
                  </Label>

                  <Input
                    id="statusFilter"
                    type="select"
                    value={statusFilter}
                    onChange={(event) =>
                      setStatusFilter(event.target.value)
                    }
                  >
                    <option value="all">همه وضعیت‌ها</option>
                    <option value="upcoming">شروع نشده</option>
                    <option value="ongoing">در حال برگزاری</option>
                    <option value="finished">پایان یافته</option>
                  </Input>
                </Col>

              </Row>

              {/* Table */}

              {loading ? (
                <div className="text-center py-4">
                  <Spinner color="primary" />
                </div>
              ) : filteredMeetings.length === 0 ? (
                <div className="text-center py-4 text-muted">
                  جلسه‌ای برای نمایش وجود ندارد.
                </div>
              ) : (
                <div className="table-responsive">
                  <Table hover className="text-nowrap meeting-table">

                    <thead>
                      <tr>
                        <th>عنوان جلسه</th>
                        <th>دوره</th>
                        <th>تاریخ</th>
                        <th>ساعت آغاز</th>
                        <th>وضعیت</th>
                        <th>عملیات</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredMeetings.map((meeting) => {
                        const status = getMeetingStatus(meeting);

                        const isFinished =
                          meeting.isEnded === true;

                        const isStarting =
                          startingId === meeting.$id;

                        return (
                          <tr key={meeting.$id}>

                            <td>
                              <strong>{meeting.title}</strong>
                            </td>

                            <td>{meeting.courseId}</td>

                            <td>{formatDate(meeting.startAt)}</td>

                            <td>{formatTime(meeting.startAt)}</td>

                            <td>
                              <Badge color={status.color}>
                                {status.label}
                              </Badge>
                            </td>

                            <td>
                              <div className="d-flex align-items-center gap-1">

                                <Button
                                  color="flat-primary"
                                  size="sm"
                                  onClick={() =>
                                    handleOpenChat(meeting)
                                  }
                                  title="گفتگوی جلسه"
                                >
                                  <MessageCircle size={16} />
                                </Button>

                                <Button
                                  color="flat-success"
                                  size="sm"
                                  disabled={isFinished || isStarting}
                                  onClick={() =>
                                    handleJoinMeeting(meeting)
                                  }
                                  title={
                                    isFinished
                                      ? "این جلسه پایان یافته است"
                                      : meeting.isStarted
                                      ? "ورود مجدد به جلسه"
                                      : "شروع جلسه در هر زمان"
                                  }
                                >
                                  {isStarting ? (
                                    <Spinner size="sm" />
                                  ) : (
                                    <Video size={16} />
                                  )}
                                </Button>

                                <Button
                                  color="flat-danger"
                                  size="sm"
                                  disabled={
                                    deletingId === meeting.$id
                                  }
                                  onClick={() =>
                                    handleDeleteMeeting(meeting)
                                  }
                                  title="حذف جلسه"
                                >
                                  {deletingId === meeting.$id ? (
                                    <Spinner size="sm" />
                                  ) : (
                                    <Trash2 size={16} />
                                  )}
                                </Button>

                              </div>
                            </td>

                          </tr>
                        );
                      })}
                    </tbody>

                  </Table>
                </div>
              )}

            </CardBody>
          </Card>
        </Col>

        {/* Next Meeting */}

        <Col xl="4" lg="5">
          <Card className="meeting-card">

            <CardHeader>
              <CardTitle tag="h4" className="mb-0">
                جلسه بعدی / فعال
              </CardTitle>
            </CardHeader>

            <CardBody>

              {!nextMeeting ? (
                <div className="text-center py-3 text-muted">
                  جلسه فعالی وجود ندارد.
                </div>
              ) : (
                <>

                  <div className="d-flex align-items-center mb-2">

                    <div className="avatar bg-light-primary rounded me-1 p-1">
                      <Video size={22} className="text-primary" />
                    </div>

                    <div>
                      <h5 className="mb-0">
                        {nextMeeting.title}
                      </h5>

                      <small className="text-muted">
                        شناسه دوره: {nextMeeting.courseId}
                      </small>
                    </div>

                  </div>

                  <div className="border rounded p-2 mb-2 meeting-info-box">

                    <div className="d-flex justify-content-between mb-1">
                      <span className="text-muted">تاریخ برنامه‌ریزی‌شده</span>
                      <strong>
                        {formatDate(nextMeeting.startAt)}
                      </strong>
                    </div>

                    <div className="d-flex justify-content-between mb-1">
                      <span className="text-muted">ساعت برنامه‌ریزی‌شده</span>
                      <strong>
                        {formatTime(nextMeeting.startAt)}
                      </strong>
                    </div>

                    <div className="d-flex justify-content-between">
                      <span className="text-muted">پایان برنامه‌ریزی‌شده</span>
                      <strong>
                        {formatTime(nextMeeting.endAt)}
                      </strong>
                    </div>

                  </div>

                  <div className="mb-2">
                    <Badge color={getMeetingStatus(nextMeeting).color}>
                      {getMeetingStatus(nextMeeting).label}
                    </Badge>
                  </div>

                  <Button
                    color="primary"
                    block
                    onClick={() => handleOpenChat(nextMeeting)}
                  >
                    <MessageCircle size={16} className="me-1" />
                    مشاهده گفتگوی جلسه
                  </Button>

                  <Button
                    color="outline-primary"
                    block
                    className="mt-1"
                    disabled={
                      nextMeeting.isEnded === true ||
                      startingId === nextMeeting.$id
                    }
                    onClick={() =>
                      handleJoinMeeting(nextMeeting)
                    }
                  >
                    {startingId === nextMeeting.$id ? (
                      <Spinner size="sm" />
                    ) : (
                      <Video size={16} className="me-1" />
                    )}

                    {nextMeeting.isStarted
                      ? "ورود مجدد به جلسه"
                      : "شروع جلسه در هر زمان"}
                  </Button>

                </>
              )}

            </CardBody>
          </Card>
        </Col>

      </Row>

      {/* Add Meeting Sidebar */}

      <SidebarNewMeeting
        open={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        onSuccess={loadMeetings}
      />

      {/* Meeting Chat Modal */}

      <MeetingChatModal
        open={chatOpen}
        toggle={handleCloseChat}
        onClosed={handleChatClosed}
        meeting={selectedMeeting}
      />

      {/* Delete Meeting Confirmation Modal */}

      <Modal
        isOpen={!!meetingToDelete}
        toggle={handleCloseDeleteModal}
        centered
        className="meeting-delete-modal"
        backdrop={deletingId ? "static" : true}
        keyboard={!deletingId}
      >
        <ModalHeader toggle={handleCloseDeleteModal}>
          تأیید حذف جلسه
        </ModalHeader>

        <ModalBody>
          <div className="text-center py-2">

            <div className="mb-3">
              <Trash2 size={38} className="text-danger" />
            </div>

            <h5 className="mb-2">
              آیا از حذف این جلسه مطمئنی؟
            </h5>

            <p className="text-muted mb-0">
              جلسه «{meetingToDelete?.title}» حذف خواهد شد.
              این عملیات قابل بازگشت نیست.
            </p>

          </div>
        </ModalBody>

        <ModalFooter className="justify-content-center gap-1">

          <Button
            color="secondary"
            outline
            disabled={!!deletingId}
            onClick={handleCloseDeleteModal}
          >
            انصراف
          </Button>

          <Button
            color="danger"
            disabled={!!deletingId}
            onClick={confirmDeleteMeeting}
          >
            {deletingId ? (
              <>
                <Spinner size="sm" className="me-1" />
                در حال حذف...
              </>
            ) : (
              <>
                <Trash2 size={15} className="me-1" />
                بله، حذف شود
              </>
            )}
          </Button>

        </ModalFooter>
      </Modal>

    </div>
  );
};

export default MeetingManagement;
