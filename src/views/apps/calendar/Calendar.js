
import { useEffect, useRef, useState, memo } from 'react'

import '@fullcalendar/react/dist/vdom'
import FullCalendar from '@fullcalendar/react'
import listPlugin from '@fullcalendar/list'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'
import faLocale from '@fullcalendar/core/locales/fa'

import toast from 'react-hot-toast'
import { Menu, UploadCloud, Eye } from 'react-feather'

import {
  Card,
  CardBody,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Row,
  Col,
  Input,
  Label,
  Form,
  Table,
  Spinner
} from 'reactstrap'

import {
  fetchScheduleStudents,
  clearScheduleStudents,
  updateAttendanceRestriction,
  fetchAdminSchedules
} from './store'

const Calendar = props => {
  const calendarRef = useRef(null)
  const fileInputRef = useRef(null)

  const [detailsOpen, setDetailsOpen] = useState(false)
  const [selectedSchedule, setSelectedSchedule] = useState(null)

  const [fileModalOpen, setFileModalOpen] = useState(false)
  const [fileTab, setFileTab] = useState('file')
  const [selectedFile, setSelectedFile] = useState(null)
  const [fileUrl, setFileUrl] = useState('')

  const [homeworkModalOpen, setHomeworkModalOpen] = useState(false)
  const [addHomeworkOpen, setAddHomeworkOpen] = useState(false)
  const [homeworkDetailsOpen, setHomeworkDetailsOpen] = useState(false)
  const [selectedHomework, setSelectedHomework] = useState(null)
  const [homeworkTitle, setHomeworkTitle] = useState('')
  const [homeworkDescription, setHomeworkDescription] = useState('')

  const [studentsModalOpen, setStudentsModalOpen] = useState(false)

  const [attendanceModalOpen, setAttendanceModalOpen] = useState(false)
  const [attendanceStatus, setAttendanceStatus] = useState('')

  const {
    store,
    isRtl,
    dispatch,
    calendarsColor,
    calendarApi,
    setCalendarApi,
    handleAddEventSidebar,
    blankEvent,
    toggleSidebar,
    selectEvent
  } = props

  const {
    scheduleStudents = [],
    loadingStudents = false,
    studentsError = null,
    savingAttendance = false
  } = store

  useEffect(() => {
    if (calendarApi === null && calendarRef.current) {
      setCalendarApi(calendarRef.current.getApi())
    }
  }, [calendarApi, setCalendarApi])

  const formatPersianDate = value => {
    if (!value) return '-'

    const datePart = String(value).substring(0, 10)
    const date = new Date(`${datePart}T12:00:00`)

    if (Number.isNaN(date.getTime())) return '-'

    return new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(date)
  }

  const handleEventClick = clickedEvent => {
    const schedules = Array.isArray(store.adminSchedules)
      ? store.adminSchedules
      : []

    const schedule = schedules.find(
      item => String(item.id) === String(clickedEvent.id)
    )

    setSelectedSchedule(
      schedule || {
        id: clickedEvent.id,
        startDate: clickedEvent.start?.toISOString(),
        startTime: clickedEvent.start
          ? `${String(clickedEvent.start.getHours()).padStart(2, '0')}:${String(
              clickedEvent.start.getMinutes()
            ).padStart(2, '0')}`
          : '',
        endTime: clickedEvent.end
          ? `${String(clickedEvent.end.getHours()).padStart(2, '0')}:${String(
              clickedEvent.end.getMinutes()
            ).padStart(2, '0')}`
          : '',
        coursegroup: {
          groupName: clickedEvent.title
        },
        courseGroupId: clickedEvent.extendedProps.courseGroupId
      }
    )

    setDetailsOpen(true)
  }

  const closeDetails = () => {
    setDetailsOpen(false)
  }

  const openFileModal = () => {
    setFileTab('file')
    setSelectedFile(null)
    setFileUrl('')
    setFileModalOpen(true)
  }

  const handleFileSubmit = e => {
    e.preventDefault()

    if (fileTab === 'file' && !selectedFile) {
      toast.error('لطفاً یک فایل انتخاب کنید')
      return
    }

    if (fileTab === 'url') {
      try {
        const url = new URL(fileUrl)

        if (!['http:', 'https:'].includes(url.protocol)) {
          throw new Error('Invalid URL')
        }
      } catch {
        toast.error('آدرس فایل معتبر نیست')
        return
      }
    }

    toast.error('API افزودن فایل هنوز متصل نشده است')
  }

  const openHomeworkModal = () => {
    setHomeworkModalOpen(true)
  }

  const openAddHomework = () => {
    setHomeworkTitle('')
    setHomeworkDescription('')
    setAddHomeworkOpen(true)
  }

  const handleHomeworkSubmit = e => {
    e.preventDefault()

    if (!homeworkTitle.trim()) {
      toast.error('عنوان تکلیف را وارد کنید')
      return
    }

    toast.error('API افزودن تکلیف هنوز متصل نشده است')
  }

  const openHomeworkDetails = homework => {
    setSelectedHomework(homework)
    setHomeworkDetailsOpen(true)
  }

  const openStudentsModal = () => {
    if (!selectedSchedule?.id) {
      toast.error('شناسه جلسه مشخص نیست')
      return
    }

    setStudentsModalOpen(true)
    dispatch(clearScheduleStudents())
    dispatch(fetchScheduleStudents(selectedSchedule.id))
  }

  const closeStudentsModal = () => {
    setStudentsModalOpen(false)
    dispatch(clearScheduleStudents())
  }

  const openAttendanceModal = () => {
    setAttendanceStatus('')
    setAttendanceModalOpen(true)
  }

  const handleAttendanceSubmit = async e => {
    e.preventDefault()

    if (!selectedSchedule?.id) {
      toast.error('شناسه جلسه مشخص نیست')
      return
    }

    if (attendanceStatus === '') {
      toast.error('وضعیت را انتخاب کنید')
      return
    }

    try {
      const result = await dispatch(
        updateAttendanceRestriction({
          id: selectedSchedule.id,
          active: attendanceStatus === 'true'
        })
      ).unwrap()

      toast.success(
        result.message || 'وضعیت با موفقیت تغییر کرد'
      )

      setAttendanceModalOpen(false)

      dispatch(fetchAdminSchedules())
    } catch (error) {
      toast.error(
        typeof error === 'string'
          ? error
          : error?.message || 'خطا در تغییر وضعیت'
      )
    }
  }

  const calendarOptions = {
    events: store.events.length ? store.events : [],

    plugins: [
      interactionPlugin,
      dayGridPlugin,
      timeGridPlugin,
      listPlugin
    ],

    initialView: 'dayGridMonth',
    locale: faLocale,
    firstDay: 6,

    buttonText: {
      today: 'امروز',
      month: 'ماه',
      week: 'هفته',
      day: 'روز',
      list: 'برنامه'
    },

    headerToolbar: {
      start: 'sidebarToggle, prev,next, title',
      end: 'dayGridMonth,timeGridWeek,timeGridDay,listMonth'
    },

    editable: false,
    eventResizableFromStart: false,
    dragScroll: true,
    dayMaxEvents: 2,
    navLinks: true,
    height: 'auto',

    eventClassNames({ event: calendarEvent }) {
      const colorName =
        calendarsColor[calendarEvent.extendedProps.calendar] ||
        'primary'

      return [`bg-light-${colorName}`]
    },

    eventClick({ event: clickedEvent }) {
      handleEventClick(clickedEvent)
    },

    customButtons: {
      sidebarToggle: {
        text: <Menu className='d-xl-none d-block' />,
        click() {
          toggleSidebar(true)
        }
      }
    },

 
dateClick(info) {
  if (props.mode !== 'admin') return

  const isTimeSlot = info.view.type.startsWith('timeGrid')
  const start = new Date(info.date)
  const end = isTimeSlot
    ? new Date(start.getTime() + 60 * 60 * 1000)
    : null

  dispatch(selectEvent({
    ...blankEvent,
    title: '',
    start,
    end,
    allDay: !isTimeSlot,
    extendedProps: {
      ...blankEvent.extendedProps
    }
  }))

  handleAddEventSidebar()
},


    ref: calendarRef,
    direction: isRtl ? 'rtl' : 'ltr'
  }

  const actionButtonStyle = {
    width: '100%',
    minHeight: '37px',
    fontSize: '12px',
    fontWeight: 600,
    borderRadius: '4px',
    marginBottom: '12px'
  }

  const labelStyle = {
    fontSize: '12px',
    fontWeight: 600,
    marginBottom: '7px',
    display: 'block',
    textAlign: 'right'
  }

  const fieldStyle = {
    height: '38px',
    fontSize: '13px',
    direction: 'rtl',
    textAlign: 'right',
    borderRadius: '4px'
  }

  const smallModalStyle = {
    maxWidth: '420px',
    width: '95%'
  }

  const detailTextStyle = {
    fontSize: '12px',
    lineHeight: '2',
    marginBottom: '10px'
  }

  const footerStyle = {
    direction: 'rtl',
    justifyContent: 'space-between',
    paddingTop: '12px'
  }

  const homeworkItems = []

  return (
    <>
      <Card className='shadow-none border-0 mb-0 rounded-0'>
        <CardBody className='pb-0'>
          <FullCalendar {...calendarOptions} />
        </CardBody>
      </Card>

      <Modal
        isOpen={detailsOpen}
        toggle={closeDetails}
        className='modal-dialog-centered'
        style={{
          maxWidth: '520px',
          width: '95%'
        }}
        zIndex={1050}
      >
        <ModalHeader
          toggle={closeDetails}
          className='border-0'
          style={{
            direction: 'rtl',
            textAlign: 'right'
          }}
        >
          جزئیات جلسه
        </ModalHeader>

        <ModalBody
          style={{
            direction: 'rtl',
            textAlign: 'right',
            padding: '18px 20px 20px'
          }}
        >
          <Row>
            <Col md='7' xs='12'>
              <div style={detailTextStyle}>
                عنوان جلسه: {selectedSchedule?.coursegroup?.groupName || 'نامشخص'}
              </div>

              <div style={detailTextStyle}>
                تاریخ جلسه: {formatPersianDate(selectedSchedule?.startDate)}
              </div>

              <div style={detailTextStyle}>
                زمان شروع: {selectedSchedule?.startTime || '-'}
              </div>

              <div style={detailTextStyle}>
                زمان پایان: {selectedSchedule?.endTime || '-'}
              </div>
            </Col>

            <Col md='5' xs='12'>
              <Button
                color='primary'
                style={actionButtonStyle}
                onClick={openFileModal}
              >
                افزودن فایل
              </Button>

              <Button
                color='warning'
                style={{
                  ...actionButtonStyle,
                  color: '#fff'
                }}
                onClick={openHomeworkModal}
              >
                تکالیف
              </Button>

              <Button
                color='info'
                style={{
                  ...actionButtonStyle,
                  color: '#fff'
                }}
                onClick={openStudentsModal}
              >
                دانشجویان کلاس
              </Button>

              <Button
                color='success'
                style={{
                  ...actionButtonStyle,
                  color: '#fff'
                }}
                onClick={openAttendanceModal}
              >
                وضعیت حضور و غیاب
              </Button>
            </Col>
          </Row>
        </ModalBody>
      </Modal>

      <Modal
        isOpen={fileModalOpen}
        toggle={() => setFileModalOpen(false)}
        className='modal-dialog-centered'
        style={smallModalStyle}
        zIndex={1070}
      >
        <ModalHeader
          toggle={() => setFileModalOpen(false)}
          className='border-0'
          style={{ direction: 'rtl' }}
        >
          افزودن فایل
        </ModalHeader>

        <Form onSubmit={handleFileSubmit}>
          <ModalBody
            style={{
              direction: 'rtl',
              textAlign: 'right',
              padding: '12px 18px'
            }}
          >
            <div className='d-flex justify-content-start gap-1 mb-2'>
              <Button
                type='button'
                size='sm'
                color={fileTab === 'file' ? 'primary' : 'secondary'}
                outline={fileTab !== 'file'}
                onClick={() => setFileTab('file')}
              >
                ارسال فایل
              </Button>

              <Button
                type='button'
                size='sm'
                color={fileTab === 'url' ? 'primary' : 'secondary'}
                outline={fileTab !== 'url'}
                onClick={() => setFileTab('url')}
              >
                ارسال آدرس
              </Button>
            </div>

            {fileTab === 'file' ? (
              <div>
                <Label style={labelStyle}>
                  فایل
                </Label>

                <div
                  role='button'
                  tabIndex={0}
                  onClick={() => fileInputRef.current?.click()}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      fileInputRef.current?.click()
                    }
                  }}
                  onDragOver={e => e.preventDefault()}
                  onDrop={e => {
                    e.preventDefault()
                    setSelectedFile(e.dataTransfer.files?.[0] || null)
                  }}
                  style={{
                    border: '2px dashed #7367f0',
                    borderRadius: '5px',
                    padding: '35px 12px',
                    minHeight: '145px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'column',
                    cursor: 'pointer',
                    textAlign: 'center'
                  }}
                >
                  <UploadCloud
                    size={32}
                    color='#7367f0'
                    className='mb-1'
                  />

                  <div
                    style={{
                      fontSize: '12px',
                      fontWeight: 600
                    }}
                  >
                    {selectedFile
                      ? selectedFile.name
                      : 'فایل را اینجا بکشید یا کلیک کنید'}
                  </div>

                  <small className='text-muted mt-1'>
                    فایل خود را انتخاب کنید یا روی کادر کلیک کنید
                  </small>
                </div>

                <input
                  ref={fileInputRef}
                  type='file'
                  style={{ display: 'none' }}
                  onChange={e => {
                    setSelectedFile(e.target.files?.[0] || null)
                  }}
                />
              </div>
            ) : (
              <div>
                <Label
                  for='schedule-file-url'
                  style={labelStyle}
                >
                  آدرس فایل تکلیف
                </Label>

                <Input
                  id='schedule-file-url'
                  type='url'
                  placeholder='آدرس فایل'
                  value={fileUrl}
                  style={fieldStyle}
                  onChange={e => setFileUrl(e.target.value)}
                />
              </div>
            )}
          </ModalBody>

          <ModalFooter style={footerStyle}>
            <Button
              type='submit'
              color='primary'
              size='sm'
            >
              ثبت
            </Button>

            <Button
              type='button'
              color='secondary'
              outline
              size='sm'
              onClick={() => setFileModalOpen(false)}
            >
              انصراف
            </Button>
          </ModalFooter>
        </Form>
      </Modal>

      <Modal
        isOpen={homeworkModalOpen}
        toggle={() => setHomeworkModalOpen(false)}
        className='modal-dialog-centered'
        style={{
          maxWidth: '520px',
          width: '95%'
        }}
        zIndex={1070}
      >
        <ModalHeader
          toggle={() => setHomeworkModalOpen(false)}
          className='border-0'
          style={{ direction: 'rtl' }}
        >
          تکالیف جلسه
        </ModalHeader>

        <ModalBody
          style={{
            direction: 'rtl',
            padding: '10px 15px'
          }}
        >
          <Table
            responsive
            borderless
            size='sm'
            style={{
              textAlign: 'right',
              fontSize: '12px'
            }}
          >
            <thead>
              <tr>
                <th>عنوان تکلیف</th>
                <th>توضیحات تکلیف</th>
                <th>تاریخ ایجاد</th>
                <th>عملیات</th>
              </tr>
            </thead>

            <tbody>
              {homeworkItems.length === 0 ? (
                <tr>
                  <td
                    colSpan='4'
                    className='text-center text-muted'
                    style={{ padding: '25px 10px' }}
                  >
                    اطلاعات تکالیف هنوز از API دریافت نشده است.
                  </td>
                </tr>
              ) : (
                homeworkItems.map(homework => (
                  <tr key={homework.id}>
                    <td>{homework.title}</td>
                    <td>{homework.description}</td>
                    <td>{formatPersianDate(homework.createdAt)}</td>
                    <td>
                      <Button
                        color='flat-primary'
                        size='sm'
                        onClick={() => openHomeworkDetails(homework)}
                      >
                        <Eye size={15} />
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </ModalBody>

        <ModalFooter style={footerStyle}>
          <Button
            color='primary'
            size='sm'
            onClick={openAddHomework}
          >
            افزودن تکلیف
          </Button>

          <Button
            color='secondary'
            outline
            size='sm'
            onClick={() => setHomeworkModalOpen(false)}
          >
            بستن
          </Button>
        </ModalFooter>
      </Modal>

      <Modal
        isOpen={addHomeworkOpen}
        toggle={() => setAddHomeworkOpen(false)}
        className='modal-dialog-centered'
        style={smallModalStyle}
        zIndex={1090}
      >
        <ModalHeader
          toggle={() => setAddHomeworkOpen(false)}
          className='border-0'
          style={{ direction: 'rtl' }}
        >
          افزودن تکلیف
        </ModalHeader>

        <Form onSubmit={handleHomeworkSubmit}>
          <ModalBody
            style={{
              direction: 'rtl',
              textAlign: 'right'
            }}
          >
            <div className='mb-2'>
              <Label
                for='schedule-homework-title'
                style={labelStyle}
              >
                عنوان تکلیف
              </Label>

              <Input
                id='schedule-homework-title'
                value={homeworkTitle}
                placeholder='عنوان تکلیف'
                required
                style={fieldStyle}
                onChange={e => setHomeworkTitle(e.target.value)}
              />
            </div>

            <div>
              <Label
                for='schedule-homework-description'
                style={labelStyle}
              >
                توضیحات تکلیف
              </Label>

              <Input
                id='schedule-homework-description'
                type='textarea'
                rows='3'
                value={homeworkDescription}
                placeholder='توضیحات تکلیف'
                style={{
                  ...fieldStyle,
                  height: 'auto'
                }}
                onChange={e => setHomeworkDescription(e.target.value)}
              />
            </div>
          </ModalBody>

          <ModalFooter style={footerStyle}>
            <Button
              type='submit'
              color='primary'
              size='sm'
            >
              افزودن
            </Button>

            <Button
              color='secondary'
              outline
              size='sm'
              type='button'
              onClick={() => setAddHomeworkOpen(false)}
            >
              انصراف
            </Button>
          </ModalFooter>
        </Form>
      </Modal>

      <Modal
        isOpen={homeworkDetailsOpen}
        toggle={() => setHomeworkDetailsOpen(false)}
        className='modal-dialog-centered'
        style={smallModalStyle}
        zIndex={1090}
      >
        <ModalHeader
          toggle={() => setHomeworkDetailsOpen(false)}
          className='border-0'
          style={{ direction: 'rtl' }}
        >
          جزئیات تکلیف
        </ModalHeader>

        <ModalBody
          style={{
            direction: 'rtl',
            textAlign: 'right',
            fontSize: '13px'
          }}
        >
          <div className='mb-2'>
            <strong>عنوان تکلیف</strong>
            <div>{selectedHomework?.title || '-'}</div>
          </div>

          <div className='mb-2'>
            <strong>توضیحات تکلیف</strong>
            <div>{selectedHomework?.description || '-'}</div>
          </div>

          <div>
            <strong>تاریخ ایجاد</strong>
            <div>
              {formatPersianDate(selectedHomework?.createdAt)}
            </div>
          </div>
        </ModalBody>

        <ModalFooter style={footerStyle}>
          <Button
            color='secondary'
            outline
            size='sm'
            onClick={() => setHomeworkDetailsOpen(false)}
          >
            بستن
          </Button>
        </ModalFooter>
      </Modal>

      <Modal
        isOpen={studentsModalOpen}
        toggle={closeStudentsModal}
        className='modal-dialog-centered'
        style={{
          maxWidth: '480px',
          width: '95%'
        }}
        zIndex={1070}
      >
        <ModalHeader
          toggle={closeStudentsModal}
          className='border-0'
          style={{ direction: 'rtl' }}
        >
          دانشجویان کلاس
        </ModalHeader>

        <ModalBody
          style={{
            direction: 'rtl',
            padding: '10px 15px'
          }}
        >
          {loadingStudents ? (
            <div className='text-center py-3'>
              <Spinner color='primary' size='sm' />
              <div className='mt-1'>
                در حال دریافت دانشجویان...
              </div>
            </div>
          ) : studentsError ? (
            <div className='text-center py-2'>
              <div className='text-danger mb-1'>
                {studentsError}
              </div>
              <Button
                color='primary'
                outline
                size='sm'
                onClick={() => {
                  if (selectedSchedule?.id) {
                    dispatch(fetchScheduleStudents(selectedSchedule.id))
                  }
                }}
              >
                تلاش مجدد
              </Button>
            </div>
          ) : (
            
<Table
  responsive
  borderless
  size='sm'
  dir='rtl'
  style={{
    width: '100%',
    direction: 'rtl',
    textAlign: 'right',
    fontSize: '12px'
  }}
>
  <thead>
    <tr>
      <th className='text-end'>شناسه دانشجو</th>
      <th className='text-end'>ایمیل دانشجو</th>
      <th className='text-end'>شماره تماس</th>
    </tr>
  </thead>

  <tbody>
    {scheduleStudents.length === 0 ? (
      <tr>
        <td
          colSpan='3'
          className='text-center text-muted'
          style={{ padding: '25px 10px' }}
        >
          دانشجویی برای این جلسه پیدا نشد.
        </td>
      </tr>
    ) : (
      scheduleStudents.map(student => (
        <tr key={student.userId}>
          <td className='text-end'>
            {student.userId}
          </td>

          <td className='text-end'>
            <span
              dir='ltr'
              style={{
                display: 'inline-block',
                unicodeBidi: 'isolate'
              }}
            >
              {student.gmail || '-'}
            </span>
          </td>

          <td className='text-end'>
            <span
              dir='ltr'
              style={{
                display: 'inline-block',
                unicodeBidi: 'isolate'
              }}
            >
              {student.phoneNumber || '-'}
            </span>
          </td>
        </tr>
      ))
    )}
  </tbody>
</Table>

          )}
        </ModalBody>

        <ModalFooter style={{ direction: 'rtl' }}>
          <Button
            color='secondary'
            outline
            size='sm'
            onClick={closeStudentsModal}
          >
            بستن
          </Button>
        </ModalFooter>
      </Modal>

      <Modal
        isOpen={attendanceModalOpen}
        toggle={() => {
          if (!savingAttendance) setAttendanceModalOpen(false)
        }}
        className='modal-dialog-centered'
        style={smallModalStyle}
        zIndex={1070}
      >
        <ModalHeader
          toggle={() => {
            if (!savingAttendance) setAttendanceModalOpen(false)
          }}
          className='border-0'
          style={{ direction: 'rtl' }}
        >
          وضعیت حضور و غیاب
        </ModalHeader>

        <Form onSubmit={handleAttendanceSubmit}>
          <ModalBody
            style={{
              direction: 'rtl',
              textAlign: 'right'
            }}
          >
            <div className='mb-2'>
              <Label
                for='schedule-attendance-status'
                style={labelStyle}
              >
                محدودیت شرکت دانشجوی غایب
              </Label>

              <Input
                id='schedule-attendance-status'
                type='select'
                value={attendanceStatus}
                required
                disabled={savingAttendance}
                style={fieldStyle}
                onChange={e => setAttendanceStatus(e.target.value)}
              >
                <option value=''>انتخاب وضعیت</option>
                <option value='true'>فعال</option>
                <option value='false'>غیرفعال</option>
              </Input>

              <small className='text-muted d-block mt-1'>
                در حالت فعال، دانشجوی غایب اجازه مشارکت در حضور و غیاب را ندارد.
              </small>
            </div>

            <Button
              color='primary'
              type='submit'
              size='sm'
              disabled={savingAttendance}
            >
              {savingAttendance
                ? 'در حال ثبت...'
                : 'اعمال وضعیت'}
            </Button>
          </ModalBody>
        </Form>
      </Modal>
    </>
  )
}

export default memo(Calendar)
