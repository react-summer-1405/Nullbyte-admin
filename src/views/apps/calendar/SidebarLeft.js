
import { Fragment, useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'

import { Card, CardBody, Button, Input, Label } from 'reactstrap'
import { ChevronDown, Search } from 'react-feather'
import toast from 'react-hot-toast'

import DatePicker from 'react-multi-date-picker'
import persian from 'react-date-object/calendars/persian'
import persian_fa from 'react-date-object/locales/persian_fa'

import {
  fetchCourseGroups,
  setScheduleFilters,
  clearScheduleFilters
} from './store'

const SidebarLeft = props => {
  const {
    mode = 'admin',
    handleAddEventSidebar,
    toggleSidebar,
    store,
    dispatch,
    filters = {},
    onFiltersChange,
    onClearModeFilters,
    users = [],
    usersQuery = '',
    onUsersQueryChange,
    loadingUsers = false,
    loadingMoreUsers = false,
    usersHasMore = false,
    usersError = '',
    onRetryUsers,
    onLoadMoreUsers,
    onSelectUser,
    selectedUserInfo
  } = props

  const isAdmin = mode === 'admin'
  const isStudent = mode === 'student'

  const [userDropdownOpen, setUserDropdownOpen] = useState(false)
  const [dropdownPosition, setDropdownPosition] = useState(null)

  const dropdownButtonRef = useRef(null)
  const dropdownMenuRef = useRef(null)
  const searchInputRef = useRef(null)

  const courses = Array.isArray(store?.courses)
    ? store.courses
    : []

  const currentFilters = isAdmin
    ? store?.scheduleFilters || {}
    : filters

  const {
    courseId: selectedCourse = '',
    studentId: selectedStudent = '',
    startDate = '',
    endDate = ''
  } = currentFilters

  const selectedUser =
    selectedUserInfo &&
    String(selectedUserInfo.id) === String(selectedStudent)
      ? selectedUserInfo
      : users.find(
          user => String(user.id) === String(selectedStudent)
        )

  const updateDropdownPosition = () => {
    if (!dropdownButtonRef.current) return

    const rect = dropdownButtonRef.current.getBoundingClientRect()
    const spaceBelow = window.innerHeight - rect.bottom
    const spaceAbove = rect.top
    const openAbove = spaceBelow < 290 && spaceAbove > spaceBelow

    const availableSpace = openAbove
      ? spaceAbove - 12
      : spaceBelow - 12

    const height = Math.max(
      80,
      Math.min(280, availableSpace)
    )

    setDropdownPosition({
      top: openAbove
        ? rect.top - height - 4
        : rect.bottom + 4,
      left: Math.max(8, rect.left),
      width: rect.width,
      maxHeight: height
    })
  }

  useEffect(() => {
    if (!userDropdownOpen) return

    const handleOutsideClick = event => {
      if (
        !dropdownButtonRef.current?.contains(event.target) &&
        !dropdownMenuRef.current?.contains(event.target)
      ) {
        setUserDropdownOpen(false)
      }
    }

    const handleKeyDown = event => {
      if (event.key === 'Escape') {
        setUserDropdownOpen(false)
        dropdownButtonRef.current?.focus()
      }
    }

    const handlePositionChange = event => {
      if (dropdownMenuRef.current?.contains(event.target)) {
        return
      }

      updateDropdownPosition()
    }

    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handlePositionChange)
    window.addEventListener('scroll', handlePositionChange, true)

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handlePositionChange)
      window.removeEventListener('scroll', handlePositionChange, true)
    }
  }, [userDropdownOpen])

  useEffect(() => {
    if (userDropdownOpen) {
      searchInputRef.current?.focus()
    }
  }, [userDropdownOpen])

  const toggleUserDropdown = () => {
    if (userDropdownOpen) {
      setUserDropdownOpen(false)
      return
    }

    updateDropdownPosition()
    setUserDropdownOpen(true)
  }

  const handleSelectUser = user => {
    onSelectUser(user)
    setUserDropdownOpen(false)
  }


const handleAddEventClick = () => {
  if (mode === 'student') {
    toast.error('ثبت زمان‌بندی دانشجو از این بخش پشتیبانی نمی‌شود')
    return
  }

  toggleSidebar(false)
  handleAddEventSidebar()
}

  const handleCourseChange = e => {
    const courseId = e.target.value

    if (!isAdmin) {
      onFiltersChange({ courseId })
      return
    }

    dispatch(setScheduleFilters({ courseId }))

    if (!courseId) return

    const course = courses.find(
      item => String(item.courseId) === String(courseId)
    )

    if (!course) return

    dispatch(
      fetchCourseGroups({
        TeacherId: String(course.teacherId),
        CourseId: course.courseId
      })
    )
  }

  const updateFilters = updates => {
    if (isAdmin) {
      dispatch(setScheduleFilters(updates))
    } else {
      onFiltersChange(updates)
    }
  }

  const handleStartDateChange = value => {
    updateFilters({
      startDate: value,
      ...(endDate && value && value > endDate
        ? { endDate: '' }
        : {})
    })
  }

  const handleEndDateChange = value => {
    updateFilters({
      endDate: value
    })
  }

  const formatGregorianDate = date => {
    if (!date) return ''

    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')

    return `${year}-${month}-${day}`
  }

  const fieldStyle = {
    height: '42px',
    borderRadius: '5px',
    fontSize: '13px'
  }

  const labelStyle = {
    fontSize: '13px',
    fontWeight: 600,
    marginBottom: '9px'
  }

  const selectStyle = {
    ...fieldStyle,
    direction: 'rtl',
    textAlign: 'right',
    paddingRight: '12px',
    paddingLeft: '32px',
    appearance: 'none',
    WebkitAppearance: 'none',
    backgroundImage: 'none'
  }

  const hasFilters = Boolean(
    selectedCourse ||
    selectedStudent ||
    startDate ||
    endDate
  )

  const handleClearFilters = () => {
    setUserDropdownOpen(false)

    if (isAdmin) {
      dispatch(clearScheduleFilters())
    } else {
      onClearModeFilters()
    }
  }

  return (
    <Fragment>
      <Card
        className='sidebar-wrapper shadow-none border-0 mb-0 rounded-0'
        dir='rtl'
        style={{ textAlign: 'right' }}
      >
        <CardBody style={{ padding: '22px 18px 8px' }}>
          <Button
            color='primary'
            block
            onClick={handleAddEventClick}
            style={{
              height: '42px',
              fontSize: '14px',
              fontWeight: 600,
              borderRadius: '5px'
            }}
          >
            افزودن زمان‌بندی
          </Button>
        </CardBody>

        <CardBody
          style={{
            direction: 'rtl',
            padding: '13px 18px 18px'
          }}
        >
          {mode !== 'teacher' && (
            <div style={{ marginBottom: '24px' }}>
              <Label
                for='schedule-selection'
                className='form-label d-block w-100'
                style={{
                  ...labelStyle,
                  textAlign: 'right'
                }}
              >
                {isStudent ? 'انتخاب کاربر' : 'انتخاب دوره'}
              </Label>

              <div style={{ position: 'relative' }}>
                {isStudent ? (
                  <button
                    ref={dropdownButtonRef}
                    id='schedule-selection'
                    type='button'
                    className='form-control'
                    onClick={toggleUserDropdown}
                    aria-expanded={userDropdownOpen}
                    aria-haspopup='listbox'
                    style={{
                      ...selectStyle,
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      cursor: 'pointer',
                      color: selectedUser
                        ? 'inherit'
                        : '#999'
                    }}
                  >
                    <span
                      style={{
                        overflow: 'hidden',
                        whiteSpace: 'nowrap',
                        textOverflow: 'ellipsis'
                      }}
                    >
                      {selectedUser?.name || 'انتخاب کاربر'}
                    </span>

                    <ChevronDown size={17} />
                  </button>
                ) : (
                  <>
                    <Input
                      id='schedule-selection'
                      type='select'
                      value={selectedCourse}
                      onChange={handleCourseChange}
                      style={selectStyle}
                    >
                      <option value=''>انتخاب دوره</option>

                      {courses.map(course => (
                        <option
                          key={course.id ?? course.courseId}
                          value={course.id ?? course.courseId}
                        >
                          {course.title ?? course.name}
                        </option>
                      ))}
                    </Input>

                    <ChevronDown
                      size={17}
                      style={{
                        position: 'absolute',
                        left: '12px',
                        top: '21px',
                        transform: 'translateY(-50%)',
                        pointerEvents: 'none'
                      }}
                    />
                  </>
                )}
              </div>

              {isStudent && usersError && !userDropdownOpen && (
                <div
                  className='text-danger mt-1'
                  style={{ fontSize: '12px' }}
                >
                  {usersError}
                </div>
              )}
            </div>
          )}

          <div style={{ marginBottom: '24px' }}>
            <Label
              for='schedule-start-date'
              className='form-label d-block w-100'
              style={{
                ...labelStyle,
                textAlign: 'right'
              }}
            >
              زمان شروع
            </Label>

            <DatePicker
              id='schedule-start-date'
              className='schedule-date-picker'
              calendar={persian}
              locale={persian_fa}
              format='YYYY/MM/DD'
              value={
                startDate
                  ? new Date(`${startDate}T12:00:00`)
                  : ''
              }
              maxDate={
                endDate
                  ? new Date(`${endDate}T12:00:00`)
                  : undefined
              }
              onChange={date => {
                handleStartDateChange(
                  date ? formatGregorianDate(date.toDate()) : ''
                )
              }}
              placeholder='انتخاب تاریخ شروع'
              inputClass='form-control'
              containerStyle={{ width: '100%' }}
              style={{
                ...fieldStyle,
                width: '100%',
                direction: 'rtl',
                textAlign: 'right',
                paddingRight: '12px'
              }}
              calendarPosition='bottom-right'
              portal
              zIndex={9999}
              fixMainPosition
            />
          </div>

          <div style={{ marginBottom: '4px' }}>
            <Label
              for='schedule-end-date'
              className='form-label d-block w-100'
              style={{
                ...labelStyle,
                textAlign: 'right'
              }}
            >
              زمان پایان
            </Label>

            <DatePicker
              id='schedule-end-date'
              className='schedule-date-picker'
              calendar={persian}
              locale={persian_fa}
              format='YYYY/MM/DD'
              value={
                endDate
                  ? new Date(`${endDate}T12:00:00`)
                  : ''
              }
              minDate={
                startDate
                  ? new Date(`${startDate}T12:00:00`)
                  : undefined
              }
              onChange={date => {
                handleEndDateChange(
                  date ? formatGregorianDate(date.toDate()) : ''
                )
              }}
              placeholder='انتخاب تاریخ پایان'
              inputClass='form-control'
              containerStyle={{ width: '100%' }}
              style={{
                ...fieldStyle,
                width: '100%',
                direction: 'rtl',
                textAlign: 'right',
                paddingRight: '12px'
              }}
              calendarPosition='bottom-right'
              portal
              zIndex={9999}
              fixMainPosition
            />
          </div>

          {hasFilters && (
            <Button
              color='secondary'
              outline
              block
              className='mt-2'
              onClick={handleClearFilters}
              style={{
                height: '38px',
                fontSize: '12px',
                borderRadius: '5px'
              }}
            >
              پاک کردن فیلترها
            </Button>
          )}
        </CardBody>
      </Card>

      {isStudent &&
        userDropdownOpen &&
        dropdownPosition &&
        createPortal(
          <div
            ref={dropdownMenuRef}
              className='schedule-user-dropdown'
            dir='rtl'
            style={{
              position: 'fixed',
              top: dropdownPosition.top,
              left: dropdownPosition.left,
              width: dropdownPosition.width,
              maxHeight: dropdownPosition.maxHeight,
              display: 'flex',
              flexDirection: 'column',
              background: 'var(--bs-body-bg, white)',
              border: '1px solid var(--bs-border-color, #ddd)',
              borderRadius: '6px',
              boxShadow: '0 6px 20px rgba(0,0,0,0.12)',
              zIndex: 1100,
              overflow: 'hidden'
            }}
          >
            <div
              style={{
                padding: '8px',
                position: 'relative',
                flexShrink: 0
              }}
            >
              <Input
                innerRef={searchInputRef}
                type='text'
                value={usersQuery}
                onChange={e => onUsersQueryChange(e.target.value)}
                placeholder='جست‌وجوی کاربر...'
                style={{
                  fontSize: '12px',
                  height: '36px',
                  paddingRight: '32px',
                  direction: 'rtl'
                }}
              />

              <Search
                size={15}
                style={{
                  position: 'absolute',
                  right: '17px',
                  top: '18px',
                  color: '#999',
                  pointerEvents: 'none'
                }}
              />
            </div>

            <div
              role='listbox'
              style={{
                overflowY: 'auto',
                overscrollBehavior: 'contain',
                flex: '1 1 auto',
                minHeight: 0,
                maxHeight: '230px'
              }}
            >
              {loadingUsers ? (
                <div
                  className='text-muted'
                  style={{
                    padding: '15px',
                    textAlign: 'center',
                    fontSize: '12px'
                  }}
                >
                  در حال جست‌وجو...
                </div>
              ) : usersError ? (
                <div
                  style={{
                    padding: '10px',
                    textAlign: 'center',
                    fontSize: '12px'
                  }}
                >
                  <div className='text-danger mb-1'>
                    {usersError}
                  </div>

                  <Button
                    color='primary'
                    outline
                    size='sm'
                    onClick={onRetryUsers}
                  >
                    تلاش مجدد
                  </Button>
                </div>
              ) : users.length === 0 ? (
                <div
                  className='text-muted'
                  style={{
                    padding: '12px',
                    textAlign: 'center',
                    fontSize: '12px'
                  }}
                >
                  کاربری پیدا نشد
                </div>
              ) : (
                <>
                  {users.map(user => (
                    <button
                      key={user.id}
                      type='button'
                      role='option'
                      aria-selected={
                        String(selectedStudent) === String(user.id)
                      }
                      onClick={() => handleSelectUser(user)}
                      style={{
                        display: 'block',
                        width: '100%',
                        textAlign: 'right',
                        padding: '9px 12px',
                        fontSize: '12px',
                        cursor: 'pointer',
                        border: 0,
                        borderBottom:
                          '1px solid var(--bs-border-color, #eee)',
                        background:
                          String(selectedStudent) === String(user.id)
                            ? 'rgba(115,103,240,0.12)'
                            : 'transparent',
                        color: 'inherit',
                        overflowWrap: 'anywhere'
                      }}
                    >
                      {user.name}
                    </button>
                  ))}

                  {usersHasMore && (
                    <button
                      type='button'
                      disabled={loadingMoreUsers}
                      onClick={onLoadMoreUsers}
                      style={{
                        display: 'block',
                        width: '100%',
                        padding: '12px',
                        border: 0,
                        background: 'rgba(115,103,240,0.06)',
                        color: '#7367f0',
                        cursor: loadingMoreUsers
                          ? 'default'
                          : 'pointer',
                        fontSize: '12px',
                        textAlign: 'center'
                      }}
                    >
                      {loadingMoreUsers
                        ? 'در حال دریافت...'
                        : 'نمایش کاربران بیشتر'}
                    </button>
                  )}
                </>
              )}
            </div>
          </div>,
          document.body
        )}
    </Fragment>
  )
}

export default SidebarLeft
