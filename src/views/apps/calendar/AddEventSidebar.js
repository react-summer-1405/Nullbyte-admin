
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import DatePicker from 'react-multi-date-picker'
import persian from 'react-date-object/calendars/persian'
import persian_fa from 'react-date-object/locales/persian_fa'
import Flatpickr from 'react-flatpickr'
import '@styles/react/libs/flatpickr/flatpickr.scss'

import {
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  Label,
  Input,
  Form,
  Row,
  Col
} from 'reactstrap'

const formatDate = date => {
  if (!date) return ''

  const d = new Date(date)
  if (Number.isNaN(d.getTime())) return ''

  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

const formatTime = date => {
  if (!date) return ''

  const d = new Date(date)
  if (Number.isNaN(d.getTime())) return ''

  return `${String(d.getHours()).padStart(2, '0')}:${String(
    d.getMinutes()
  ).padStart(2, '0')}`
}

const AddEventSidebar = props => {
  const {
    open,
    store,
    dispatch,
    addEvent,
    updateEvent,
    selectEvent,
    handleAddEventSidebar,
    fetchCourseGroups,
    clearCourseGroups
  } = props

  const [courseId, setCourseId] = useState('')
  const [groupId, setGroupId] = useState('')
  const [startDate, setStartDate] = useState('')
  const [startTime, setStartTime] = useState('')
  const [endTime, setEndTime] = useState('')
  const [weekCount, setWeekCount] = useState('')
  const [sessionsPerWeek, setSessionsPerWeek] = useState('')

  const {
    courses = [],
    groups = [],
    loadingCourses = false,
    loadingGroups = false,
    coursesError = null,
    groupsError = null,
    savingEvent = false
  } = store || {}

  const selectedEvent = store?.selectedEvent || {}
  const isEditing = Boolean(selectedEvent.id && selectedEvent.title)

  const selectedCourse = courses.find(
    course => String(course.courseId) === String(courseId)
  )

  useEffect(() => {
    if (!open || !courseId || !selectedCourse) return

    dispatch(
      fetchCourseGroups({
        TeacherId: String(selectedCourse.teacherId),
        CourseId: selectedCourse.courseId
      })
    )
  }, [
    open,
    courseId,
    selectedCourse?.courseId,
    selectedCourse?.teacherId,
    dispatch,
    fetchCourseGroups
  ])

  const resetFields = () => {
    setCourseId('')
    setGroupId('')
    setStartDate('')
    setStartTime('')
    setEndTime('')
    setWeekCount('')
    setSessionsPerWeek('')

    dispatch(clearCourseGroups())
    dispatch(selectEvent({}))
  }


const loadSelectedEvent = () => {
  const event = selectedEvent
  const details = event.extendedProps || {}
  const selectedStart = event.start ? new Date(event.start) : null
  const selectedEnd = event.end ? new Date(event.end) : null

  setCourseId(String(details.courseId ?? ''))
  setGroupId(String(details.groupId ?? ''))
  setStartDate(selectedStart ? formatDate(selectedStart) : '')
  setStartTime(selectedStart && !event.allDay ? formatTime(selectedStart) : '')
  setEndTime(selectedEnd && !event.allDay ? formatTime(selectedEnd) : '')
  setWeekCount(String(details.weekCount ?? ''))
  setSessionsPerWeek(String(details.sessionsPerWeek ?? ''))
}


  const sessionsError =
    sessionsPerWeek !== '' &&
    (
      !Number.isInteger(Number(sessionsPerWeek)) ||
      Number(sessionsPerWeek) < 1 ||
      Number(sessionsPerWeek) > 7
    )

  const handleSave = async e => {
    e.preventDefault()

    if (savingEvent) return

    if (!courseId || !groupId || !startDate) {
      toast.error('دوره، گروه و تاریخ شروع را انتخاب کنید')
      return
    }

    if (
      !groups.some(
        group => String(group.groupId) === String(groupId)
      )
    ) {
      toast.error('گروه انتخاب‌شده معتبر نیست')
      return
    }

    const weeks = Number(weekCount)
    const sessions = Number(sessionsPerWeek)

    if (!Number.isInteger(weeks) || weeks < 1) {
      toast.error('تعداد هفته‌ها باید حداقل ۱ باشد')
      return
    }

    if (
      !Number.isInteger(sessions) ||
      sessions < 1 ||
      sessions > 7
    ) {
      toast.error('تعداد جلسات در هفته باید بین ۱ تا ۷ باشد')
      return
    }

    const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/

    if (
      !timePattern.test(startTime) ||
      !timePattern.test(endTime)
    ) {
      toast.error('ساعت را به فرمت 09:00 وارد کنید')
      return
    }

    const start = new Date(`${startDate}T${startTime}:00`)
    const end = new Date(`${startDate}T${endTime}:00`)

    if (
      Number.isNaN(start.getTime()) ||
      Number.isNaN(end.getTime()) ||
      end <= start
    ) {
      toast.error('زمان پایان باید بعد از زمان شروع باشد')
      return
    }

    const eventData = {
      ...(isEditing ? { id: selectedEvent.id } : {}),
      title: selectedCourse?.title || 'زمان‌بندی دوره',
      start,
      end,
      allDay: false,
      display: 'block',
      extendedProps: {
        ...selectedEvent.extendedProps,
        calendar:
          selectedEvent.extendedProps?.calendar || 'Business',
        courseId,
        groupId,
        startDate,
        startTime,
        endTime,
        weekCount: weeks,
        sessionsPerWeek: sessions
      }
    }

    try {
      await dispatch(
        isEditing
          ? updateEvent(eventData)
          : addEvent(eventData)
      ).unwrap()

      handleAddEventSidebar()

      toast.success(
        isEditing
          ? 'زمان‌بندی ویرایش شد'
          : 'زمان‌بندی با موفقیت ثبت شد'
      )
    } catch (error) {
      toast.error(
        typeof error === 'string'
          ? error
          : error?.message || 'خطا در ثبت زمان‌بندی'
      )
    }
  }

  const fieldStyle = {
    height: '38px',
    fontSize: '13px',
    direction: 'rtl',
    textAlign: 'right',
    borderRadius: '4px'
  }

  const labelStyle = {
    fontSize: '12px',
    marginBottom: '6px',
    textAlign: 'right',
    display: 'block',
    width: '100%'
  }

  return (
    <Modal
      isOpen={open}
      toggle={handleAddEventSidebar}
      className='modal-dialog-centered'
      style={{ maxWidth: '450px' }}
      onOpened={loadSelectedEvent}
      onClosed={resetFields}
    >
      <ModalHeader
        toggle={handleAddEventSidebar}
        className='border-0 pb-0'
      >
        {isEditing
          ? 'ویرایش زمان‌بندی'
          : 'افزودن زمان‌بندی'}
      </ModalHeader>

      <ModalBody
        style={{
          direction: 'rtl',
          textAlign: 'right',
          padding: '12px 20px 20px'
        }}
      >
        <Form onSubmit={handleSave}>
          <div className='mb-2'>
            <Label
              for='modal-course'
              style={labelStyle}
            >
              انتخاب دوره
            </Label>

            <Input
              id='modal-course'
              type='select'
              value={courseId}
              required
              disabled={loadingCourses || savingEvent}
              style={fieldStyle}
              onChange={e => {
                setCourseId(e.target.value)
                setGroupId('')
                dispatch(clearCourseGroups())
              }}
            >
              <option value=''>
                {loadingCourses
                  ? 'در حال دریافت دوره‌ها...'
                  : 'انتخاب دوره'}
              </option>

              {courses.map(course => (
                <option
                  key={course.courseId}
                  value={course.courseId}
                >
                  {course.title}
                </option>
              ))}
            </Input>

            {coursesError && (
              <small className='text-danger'>
                {coursesError}
              </small>
            )}
          </div>

          <div className='mb-2'>
            <Label
              for='modal-group'
              style={labelStyle}
            >
              انتخاب گروه
            </Label>

            <Input
              id='modal-group'
              type='select'
              value={groupId}
              required
              disabled={
                !courseId ||
                loadingGroups ||
                !selectedCourse ||
                savingEvent
              }
              style={fieldStyle}
              onChange={e => setGroupId(e.target.value)}
            >
              <option value=''>
                {loadingGroups
                  ? 'در حال دریافت گروه‌ها...'
                  : 'انتخاب گروه'}
              </option>

              {groups.map(group => (
                <option
                  key={group.groupId}
                  value={group.groupId}
                >
                  {group.groupName}
                </option>
              ))}
            </Input>

            {groupsError && (
              <small className='text-danger'>
                {groupsError}
              </small>
            )}

            {!loadingGroups &&
              courseId &&
              !groupsError &&
              groups.length === 0 && (
                <small className='text-muted'>
                  گروهی برای این دوره پیدا نشد.
                </small>
              )}
          </div>

          <div className='mb-2'>
            <Label
              for='modal-start-date'
              style={labelStyle}
            >
              تاریخ شروع
            </Label>

            <DatePicker
              id='modal-start-date'
              calendar={persian}
              locale={persian_fa}
              format='YYYY/MM/DD'
              value={
                startDate
                  ? new Date(`${startDate}T12:00:00`)
                  : ''
              }
              onChange={date =>
                setStartDate(
                  date ? formatDate(date.toDate()) : ''
                )
              }
              placeholder='انتخاب تاریخ شروع'
              inputClass='form-control'
              containerStyle={{ width: '100%' }}
              style={{
                ...fieldStyle,
                width: '100%'
              }}
              calendarPosition='bottom-right'
              zIndex={1200}
              disabled={savingEvent}
            />
          </div>

        
<Row className='mb-2'>
  <Col xs='6'>
    <Label
      for='modal-start-time'
      style={labelStyle}
    >
      زمان شروع
    </Label>

    <Flatpickr
      id='modal-start-time'
      className='form-control'
      placeholder='انتخاب زمان شروع'
      value={startTime}
      disabled={savingEvent}
      options={{
        enableTime: true,
        noCalendar: true,
        dateFormat: 'H:i',
        time_24hr: true,
        minuteIncrement: 5,
        disableMobile: true,
        static: true
      }}
      onReady={(dates, dateStr, instance) => {
        const calendar = instance.calendarContainer

        calendar.style.direction = 'ltr'
        calendar.style.width = '100%'
        calendar.style.maxWidth = '100%'

        const timeContainer = calendar.querySelector('.flatpickr-time')

        if (timeContainer) {
          timeContainer.style.direction = 'ltr'
          timeContainer.style.display = 'flex'
          timeContainer.style.flexDirection = 'row'
        }
      }}
      onChange={(dates, dateStr) => {
        setStartTime(dateStr)
      }}
      style={{
        ...fieldStyle,
        direction: 'ltr',
        textAlign: 'center',
        width: '100%'
      }}
    />
  </Col>

  <Col xs='6'>
    <Label
      for='modal-end-time'
      style={labelStyle}
    >
      زمان پایان
    </Label>

    <Flatpickr
      id='modal-end-time'
      className='form-control'
      placeholder='انتخاب زمان پایان'
      value={endTime}
      disabled={savingEvent}
      options={{
        enableTime: true,
        noCalendar: true,
        dateFormat: 'H:i',
        time_24hr: true,
        minuteIncrement: 5,
        disableMobile: true,
        static: true
      }}
      onReady={(dates, dateStr, instance) => {
        const calendar = instance.calendarContainer

        calendar.style.direction = 'ltr'
        calendar.style.width = '100%'
        calendar.style.maxWidth = '100%'

        const timeContainer = calendar.querySelector('.flatpickr-time')

        if (timeContainer) {
          timeContainer.style.direction = 'ltr'
          timeContainer.style.display = 'flex'
          timeContainer.style.flexDirection = 'row'
        }
      }}
      onChange={(dates, dateStr) => {
        setEndTime(dateStr)
      }}
      style={{
        ...fieldStyle,
        direction: 'ltr',
        textAlign: 'center',
        width: '100%'
      }}
    />
  </Col>
</Row>


          <Row className='mb-2'>
            <Col xs='6'>
              <Label
                for='modal-week-count'
                style={labelStyle}
              >
                تعداد هفته‌ها
              </Label>

              <Input
                id='modal-week-count'
                type='number'
                min='1'
                step='1'
                placeholder='تعداد هفته‌ها'
                value={weekCount}
                required
                disabled={savingEvent}
                style={fieldStyle}
                onChange={e =>
                  setWeekCount(e.target.value)
                }
              />
            </Col>

            <Col xs='6'>
              <Label
                for='modal-sessions'
                style={labelStyle}
              >
                تعداد جلسات در هفته
              </Label>

              <Input
                id='modal-sessions'
                type='number'
                min='1'
                max='7'
                step='1'
                placeholder='تعداد جلسات'
                value={sessionsPerWeek}
                required
                disabled={savingEvent}
                invalid={sessionsError}
                style={fieldStyle}
                onChange={e =>
                  setSessionsPerWeek(e.target.value)
                }
              />

              {sessionsError && (
                <div
                  className='text-danger mt-50'
                  style={{
                    fontSize: '11px',
                    lineHeight: '1.6',
                    textAlign: 'right'
                  }}
                >
                  تعداد جلسات در هفته باید بین ۱ تا ۷ باشد.
                </div>
              )}
            </Col>
          </Row>

          <div className='d-flex justify-content-between align-items-center mt-2'>
            <Button
              type='submit'
              color='primary'
              size='sm'
              disabled={savingEvent}
            >
              {savingEvent
                ? 'در حال ثبت...'
                : isEditing
                  ? 'ویرایش زمان‌بندی'
                  : 'افزودن زمان‌بندی'}
            </Button>

            <Button
              type='button'
              color='secondary'
              outline
              size='sm'
              disabled={savingEvent}
              onClick={handleAddEventSidebar}
            >
              انصراف
            </Button>
          </div>
        </Form>
      </ModalBody>
    </Modal>
  )
}

export default AddEventSidebar
