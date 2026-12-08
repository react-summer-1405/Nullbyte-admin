
import { Fragment, useState, useEffect, useMemo } from 'react'

import classnames from 'classnames'
import { Row, Col } from 'reactstrap'

import Calendar from './Calendar'
import SidebarLeft from './SidebarLeft'
import AddEventSidebar from './AddEventSidebar'

import { useRTL } from '@hooks/useRTL'
import { useSelector, useDispatch } from 'react-redux'

import apiClient from '../../../services/apiClient'

import {
  fetchCourses,
  fetchAdminSchedules,
  fetchCourseGroups,
  clearCourseGroups,
  selectEvent,
  updateEvent,
  updateFilter,
  updateAllFilters,
  addEvent,
  removeEvent
} from './store'

import '@styles/react/apps/app-calendar.scss'

const calendarsColor = {
  Business: 'primary',
  Holiday: 'success',
  Personal: 'danger',
  Family: 'warning',
  ETC: 'info'
}

const USERS_PAGE_SIZE = 20

const formatDate = date => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

const getInitialRange = () => {
  const today = new Date()

  return {
    startDate: formatDate(
      new Date(today.getFullYear(), today.getMonth(), 1)
    ),
    endDate: formatDate(
      new Date(today.getFullYear(), today.getMonth() + 1, 0)
    )
  }
}

const getUsersFromResponse = response => {
  const data = response?.data

  if (!Array.isArray(data?.listUser)) {
    throw new Error('ساختار لیست کاربران معتبر نیست')
  }

  return {
    users: data.listUser
      .filter(user => !user.isDelete)
      .map(user => {
        const firstName = user.fName || user.fname || ''
        const lastName = user.lName || user.lname || ''
        const fullName = `${firstName} ${lastName}`.trim()

        return {
          id: user.id,
          name:
            fullName ||
            user.userName ||
            user.gmail ||
            `کاربر ${user.id}`
        }
      })
      .filter(user => user.id != null),
    count: data.listUser.length,
    totalCount: Number(data.totalCount) || 0
  }
}

const mapSchedule = schedule => {
  const date = schedule.startDate?.substring(0, 10)
  const title =
    schedule.coursegroup?.groupName ||
    schedule.groupName ||
    'جلسه آموزشی'

  let end = `${date}T${schedule.endTime}:00`

  if (
    schedule.startTime &&
    schedule.endTime &&
    schedule.endTime <= schedule.startTime
  ) {
    const nextDay = new Date(`${date}T12:00:00`)
    nextDay.setDate(nextDay.getDate() + 1)
    end = `${formatDate(nextDay)}T${schedule.endTime}:00`
  }

  return {
    id: schedule.id,
    title,
    start: schedule.startDate,
    end,
    allDay: false,
    extendedProps: {
      calendar: 'Business',
      courseGroupId: schedule.courseGroupId,
      AP: schedule.AP
    }
  }
}

const CalendarComponent = ({ mode = 'admin' }) => {
  const dispatch = useDispatch()
  const store = useSelector(state => state.calendar)

  const [calendarApi, setCalendarApi] = useState(null)
  const [addSidebarOpen, setAddSidebarOpen] = useState(false)
  const [leftSidebarOpen, setLeftSidebarOpen] = useState(false)

  const [isRtl] = useRTL()

  const [filters, setFilters] = useState({
    courseId: '',
    studentId: '',
    startDate: '',
    endDate: ''
  })

  const [visibleRange, setVisibleRange] = useState(getInitialRange)
  const [modeSchedules, setModeSchedules] = useState([])
  const [modeLoading, setModeLoading] = useState(false)
  const [modeError, setModeError] = useState('')
  const [scheduleReload, setScheduleReload] = useState(0)

  const [users, setUsers] = useState([])
  const [usersQuery, setUsersQuery] = useState('')
  const [usersPage, setUsersPage] = useState(1)
  const [usersHasMore, setUsersHasMore] = useState(false)
  const [loadingUsers, setLoadingUsers] = useState(false)
  const [loadingMoreUsers, setLoadingMoreUsers] = useState(false)
  const [usersError, setUsersError] = useState('')
  const [usersReload, setUsersReload] = useState(0)
  const [selectedUserInfo, setSelectedUserInfo] = useState(null)

  const handleAddEventSidebar = () => {
    setAddSidebarOpen(prev => !prev)
  }

  const toggleSidebar = value => {
    setLeftSidebarOpen(value)
  }

  const handleFiltersChange = updates => {
    setFilters(prev => ({
      ...prev,
      ...updates
    }))
  }

  const clearModeFilters = () => {
    setFilters({
      courseId: '',
      studentId: '',
      startDate: '',
      endDate: ''
    })

    setSelectedUserInfo(null)
  }

  const handleUsersQueryChange = value => {
    setUsersQuery(value)
    setUsersPage(1)
    setUsers([])
    setUsersHasMore(false)
    setUsersError('')
  }

  const handleSelectUser = user => {
    setSelectedUserInfo(user)

    handleFiltersChange({
      studentId: String(user.id)
    })
  }

  const handleLoadMoreUsers = () => {
    if (
      loadingUsers ||
      loadingMoreUsers ||
      !usersHasMore ||
      usersError
    ) {
      return
    }

    setUsersPage(prev => prev + 1)
  }

  const handleRetryUsers = () => {
    setUsersPage(1)
    setUsersReload(prev => prev + 1)
  }

  const handleScheduleSaved = () => {
    if (mode === 'teacher' || mode === 'student') {
      setScheduleReload(prev => prev + 1)
    }
  }

  const blankEvent = {
    title: '',
    start: '',
    end: '',
    allDay: false,
    url: '',
    extendedProps: {
      calendar: '',
      guests: [],
      location: '',
      description: ''
    }
  }

  const refetchEvents = () => {
    if (calendarApi !== null) {
      calendarApi.refetchEvents()
    }
  }

  useEffect(() => {
    setCalendarApi(null)
    setAddSidebarOpen(false)
    setLeftSidebarOpen(false)
    setModeSchedules([])
    setModeError('')
    setFilters({
      courseId: '',
      studentId: '',
      startDate: '',
      endDate: ''
    })
    setSelectedUserInfo(null)
    setVisibleRange(getInitialRange())
  }, [mode])

  useEffect(() => {
    if (mode === 'admin' || mode === 'teacher') {
      dispatch(fetchCourses())
    }

    if (mode === 'admin') {
      dispatch(fetchAdminSchedules())
    }
  }, [dispatch, mode])

  useEffect(() => {
    if (!calendarApi) return

    const handleDatesSet = info => {
      const start = info.start
      const end = new Date(info.end.getTime() - 1000)

      setVisibleRange(prev => {
        const next = {
          startDate: formatDate(start),
          endDate: formatDate(end)
        }

        if (
          prev.startDate === next.startDate &&
          prev.endDate === next.endDate
        ) {
          return prev
        }

        return next
      })
    }

    calendarApi.on('datesSet', handleDatesSet)

    const view = calendarApi.view

    if (view?.activeStart && view?.activeEnd) {
      handleDatesSet({
        start: view.activeStart,
        end: view.activeEnd
      })
    }

    return () => {
      calendarApi.off('datesSet', handleDatesSet)
    }
  }, [calendarApi])

  useEffect(() => {
    if (mode !== 'student') return

    let cancelled = false

    if (usersPage === 1) {
      setLoadingUsers(true)
      setLoadingMoreUsers(false)
      setUsers([])
    } else {
      setLoadingMoreUsers(true)
    }

    setUsersError('')

    const timer = setTimeout(async () => {
      try {
        const response = await apiClient.get(
          '/User/UserMannage',
          {
            params: {
              PageNumber: usersPage,
              RowsOfPage: USERS_PAGE_SIZE,
              ...(usersQuery.trim()
                ? { Query: usersQuery.trim() }
                : {})
            }
          }
        )

        const result = getUsersFromResponse(response)

        if (cancelled) return

        setUsers(prev => {
          const combined =
            usersPage === 1
              ? result.users
              : [...prev, ...result.users]

          return combined.filter(
            (user, index, array) =>
              array.findIndex(
                item => String(item.id) === String(user.id)
              ) === index
          )
        })

        setUsersHasMore(
          result.count >= USERS_PAGE_SIZE &&
          (
            result.totalCount === 0 ||
            usersPage * USERS_PAGE_SIZE < result.totalCount
          )
        )
      } catch (error) {
        if (cancelled) return

        setUsersError(
          error.response?.data?.message ||
          error.message ||
          'خطا در دریافت کاربران'
        )

        setUsersHasMore(false)
      } finally {
        if (!cancelled) {
          setLoadingUsers(false)
          setLoadingMoreUsers(false)
        }
      }
    }, usersPage === 1 ? 400 : 0)

    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [mode, usersQuery, usersPage, usersReload])

  const startDate = filters.startDate || visibleRange.startDate
  const endDate = filters.endDate || visibleRange.endDate

  useEffect(() => {
    if (mode === 'admin') return

    if (mode === 'student' && !filters.studentId) {
      setModeSchedules([])
      setModeError('')
      setModeLoading(false)
      return
    }

    if (!startDate || !endDate || startDate > endDate) {
      setModeSchedules([])
      return
    }

    let cancelled = false

    const fetchModeSchedules = async () => {
      setModeLoading(true)
      setModeError('')
      setModeSchedules([])

      try {
        const params = {
          startDate: `${startDate}T00:00:00`,
          endDate: `${endDate}T23:59:59`
        }

        const url =
          mode === 'teacher'
            ? '/Schedual/GetTeacherScheduals'
            : '/Schedual/GetStudentScheduals'

        if (mode === 'student') {
          params.StudentId = filters.studentId
        }

        const response = await apiClient.get(url, { params })

        if (!Array.isArray(response.data)) {
          throw new Error('ساختار پاسخ زمان‌بندی معتبر نیست')
        }

        if (!cancelled) {
          setModeSchedules(response.data)
        }
      } catch (error) {
        if (!cancelled) {
          setModeSchedules([])
          setModeError(
            error.response?.data?.message ||
            error.message ||
            'خطا در دریافت جلسات'
          )
        }
      } finally {
        if (!cancelled) {
          setModeLoading(false)
        }
      }
    }

    fetchModeSchedules()

    return () => {
      cancelled = true
    }
  }, [
    mode,
    startDate,
    endDate,
    filters.studentId,
    scheduleReload
  ])

  useEffect(() => {
    if (
      mode === 'admin' ||
      !filters.startDate ||
      !calendarApi
    ) {
      return
    }

    calendarApi.gotoDate(
      new Date(`${filters.startDate}T12:00:00`)
    )
  }, [mode, filters.startDate, calendarApi])

  const filteredModeSchedules = useMemo(() => {
    if (mode === 'admin') return []

    return modeSchedules.filter(schedule => {
      const date = schedule.startDate?.substring(0, 10)

      return Boolean(
        date &&
        date >= startDate &&
        date <= endDate
      )
    })
  }, [mode, modeSchedules, startDate, endDate])

  const displaySchedules = useMemo(() => {
    return filteredModeSchedules.map(schedule => ({
      ...schedule,
      coursegroup: schedule.coursegroup || {
        groupName:
          schedule.groupName || 'جلسه آموزشی'
      }
    }))
  }, [filteredModeSchedules])

  const displayStore = useMemo(() => {
    if (mode === 'admin') return store

    return {
      ...store,
      events: displaySchedules.map(mapSchedule),
      adminSchedules: displaySchedules
    }
  }, [mode, store, displaySchedules])

  const sidebarProps = {
    mode,
    store,
    dispatch,
    toggleSidebar,
    updateFilter,
    updateAllFilters,
    handleAddEventSidebar,
    filters,
    onFiltersChange: handleFiltersChange,
    onClearModeFilters: clearModeFilters,
    users,
    usersQuery,
    onUsersQueryChange: handleUsersQueryChange,
    loadingUsers,
    loadingMoreUsers,
    usersHasMore,
    usersError,
    onRetryUsers: handleRetryUsers,
    onLoadMoreUsers: handleLoadMoreUsers,
    onSelectUser: handleSelectUser,
    selectedUserInfo
  }

  return (
    <Fragment>
      <div className='app-calendar overflow-hidden border'>
        <Row className='g-0'>
          <Col
            id='app-calendar-sidebar'
            className={classnames(
              'col app-calendar-sidebar flex-grow-0 overflow-hidden d-flex flex-column',
              { show: leftSidebarOpen }
            )}
          >
            <SidebarLeft {...sidebarProps} />
          </Col>

          <Col className='position-relative'>
            {mode !== 'admin' && modeError && (
              <div
                className='text-danger p-1'
                style={{ direction: 'rtl' }}
              >
                {modeError}
              </div>
            )}

            {mode !== 'admin' && modeLoading && (
              <div
                className='text-muted px-1 pt-1'
                style={{
                  direction: 'rtl',
                  fontSize: '12px'
                }}
              >
                در حال دریافت زمان‌بندی...
              </div>
            )}

            <Calendar
              key={mode}
              mode={mode}
              isRtl={isRtl}
              store={displayStore}
              dispatch={dispatch}
              blankEvent={blankEvent}
              calendarApi={calendarApi}
              selectEvent={selectEvent}
              updateEvent={updateEvent}
              toggleSidebar={toggleSidebar}
              calendarsColor={calendarsColor}
              setCalendarApi={setCalendarApi}
              handleAddEventSidebar={handleAddEventSidebar}
            />
          </Col>

          <div
            className={classnames('body-content-overlay', {
              show: leftSidebarOpen
            })}
            onClick={() => toggleSidebar(false)}
          />
        </Row>
      </div>

      <AddEventSidebar
        mode={mode}
        store={store}
        dispatch={dispatch}
        addEvent={addEvent}
        open={addSidebarOpen}
        selectEvent={selectEvent}
        updateEvent={updateEvent}
        removeEvent={removeEvent}
        calendarApi={calendarApi}
        refetchEvents={refetchEvents}
        calendarsColor={calendarsColor}
        handleAddEventSidebar={handleAddEventSidebar}
        fetchCourseGroups={fetchCourseGroups}
        clearCourseGroups={clearCourseGroups}
        onScheduleSaved={handleScheduleSaved}
      />
    </Fragment>
  )
}

export default CalendarComponent
