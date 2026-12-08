
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import apiClient from '../../../../services/apiClient'

const mapScheduleToEvent = item => {
  const date = item.startDate.substring(0, 10)

  return {
    id: item.id,
    title: item.coursegroup?.groupName || 'زمان‌بندی',
    start: item.startDate,
    end: `${date}T${item.endTime}:00`,
    allDay: false,
    extendedProps: {
      calendar: 'Business',
      courseGroupId: item.courseGroupId,
      AP: item.AP
    }
  }
}

const getFilteredEvents = (schedules, filters) =>
  schedules
    .filter(item => {
      const date = item.startDate?.substring(0, 10)
      if (!date) return false

      if (
        filters.courseId &&
        !filters.groupIds.includes(item.courseGroupId)
      ) {
        return false
      }

      if (filters.startDate && date < filters.startDate) {
        return false
      }

      if (filters.endDate && date > filters.endDate) {
        return false
      }

      return true
    })
    .map(mapScheduleToEvent)

export const fetchCourses = createAsyncThunk(
  'appCalendar/fetchCourses',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get('/Course/CourseList')
      const courses = response.data?.courseDtos

      if (!Array.isArray(courses)) {
        throw new Error('Invalid courses response')
      }

      return courses
        .filter(course => !course.isDelete)
        .map(course => ({
          courseId: course.courseId,
          title: course.title,
          teacherId: course.teacherId
        }))
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        'خطا در دریافت دوره‌ها'
      )
    }
  }
)

export const fetchCourseGroups = createAsyncThunk(
  'appCalendar/fetchCourseGroups',
  async ({ TeacherId, CourseId }, { rejectWithValue }) => {
    try {
      const response = await apiClient.get(
        '/CourseGroup/GetCourseGroup',
        {
          params: { TeacherId, CourseId }
        }
      )

      if (!Array.isArray(response.data)) {
        throw new Error('Invalid groups response')
      }

      return response.data.map(group => ({
        groupId: group.groupId ?? group.id,
        groupName: group.groupName,
        courseId: group.CourseId,
        teacherId: group.TeacherId
      }))
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        'خطا در دریافت گروه‌ها'
      )
    }
  }
)

export const fetchAdminSchedules = createAsyncThunk(
  'appCalendar/fetchAdminSchedules',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get(
        '/Schedual/GetAdminScheduals'
      )

      if (!Array.isArray(response.data)) {
        throw new Error('Invalid schedules response')
      }

      return response.data
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        'خطا در دریافت زمان‌بندی‌ها'
      )
    }
  }
)

export const fetchTeacherSchedules = createAsyncThunk(
  'appCalendar/fetchTeacherSchedules',
  async ({ startDate, endDate }, { rejectWithValue }) => {
    try {
      const response = await apiClient.get(
        '/Schedual/GetTeacherScheduals',
        {
          params: {
            startDate,
            endDate
          }
        }
      )

      return response.data
    } catch (error) {
      const data = error.response?.data

      return rejectWithValue(
        typeof data === 'string'
          ? data
          : data?.message ||
            error.message ||
            'خطا در دریافت زمان‌بندی استاد'
      )
    }
  }
)

export const fetchStudentSchedules = createAsyncThunk(
  'appCalendar/fetchStudentSchedules',
  async ({ startDate, endDate, studentId }, { rejectWithValue }) => {
    try {
      const response = await apiClient.get(
        '/Schedual/GetStudentScheduals',
        {
          params: {
            startDate,
            endDate,
            StudentId: studentId
          }
        }
      )

      return response.data
    } catch (error) {
      const data = error.response?.data

      return rejectWithValue(
        typeof data === 'string'
          ? data
          : data?.message ||
            error.message ||
            'خطا در دریافت زمان‌بندی دانشجو'
      )
    }
  }
)

export const fetchEvents = createAsyncThunk(
  'appCalendar/fetchEvents',
  async (_, { dispatch, rejectWithValue }) => {
    try {
      return await dispatch(fetchAdminSchedules()).unwrap()
    } catch (error) {
      return rejectWithValue(error)
    }
  }
)

export const addEvent = createAsyncThunk(
  'appCalendar/addEvent',
  async (event, { dispatch, rejectWithValue }) => {
    try {
      const {
        courseId,
        groupId,
        startDate,
        startTime,
        endTime,
        weekCount,
        sessionsPerWeek
      } = event.extendedProps

      const date = event.start instanceof Date
        ? event.start
        : new Date(`${startDate}T${startTime}:00`)

      if (Number.isNaN(date.getTime())) {
        throw new Error('تاریخ شروع معتبر نیست')
      }

      const response = await apiClient.post(
        '/Schedual/AddSchedualSingle',
        {
          courseGroupId: groupId,
          startDate: date.toISOString(),
          startTime,
          endTime,
          weekNumber: Number(weekCount),
          rowEffect: Number(sessionsPerWeek)
        },
        {
          params: { currentCurseId: courseId }
        }
      )

      await dispatch(fetchAdminSchedules()).unwrap()
      return response.data
    } catch (error) {
      const data = error.response?.data

      return rejectWithValue(
        typeof data === 'string'
          ? data
          : data?.message ||
            error.message ||
            'خطا در ثبت زمان‌بندی'
      )
    }
  }
)

export const fetchScheduleStudents = createAsyncThunk(
  'appCalendar/fetchScheduleStudents',
  async (scheduleId, { rejectWithValue }) => {
    try {
      const response = await apiClient.get(
        `/Schedual/GetStudentScheduals/${encodeURIComponent(scheduleId)}`
      )

      if (!Array.isArray(response.data)) {
        throw new Error('Invalid students response')
      }

      return response.data
    } catch (error) {
      const data = error.response?.data

      return rejectWithValue(
        typeof data === 'string'
          ? data
          : data?.message ||
            error.message ||
            'خطا در دریافت دانشجویان کلاس'
      )
    }
  }
)

export const updateAttendanceRestriction = createAsyncThunk(
  'appCalendar/updateAttendanceRestriction',
  async ({ id, active }, { rejectWithValue }) => {
    try {
      const response = await apiClient.put(
        '/Schedual/LockToRiase',
        { id, active }
      )

      if (response.data?.success === false) {
        throw new Error(
          response.data?.message || 'تغییر وضعیت انجام نشد'
        )
      }

      return {
        id,
        active,
        message: response.data?.message
      }
    } catch (error) {
      const data = error.response?.data

      return rejectWithValue(
        typeof data === 'string'
          ? data
          : data?.message ||
            error.message ||
            'خطا در تغییر محدودیت حضور و غیاب'
      )
    }
  }
)

export const fetchSessionDetail = createAsyncThunk(
  'appCalendar/fetchSessionDetail',
  async (sessionId, { rejectWithValue }) => {
    try {
      const response = await apiClient.get(
        '/Session/SessionDetail',
        {
          params: { SessionId: sessionId }
        }
      )

      return response.data
    } catch (error) {
      const data = error.response?.data

      return rejectWithValue(
        typeof data === 'string'
          ? data
          : data?.message ||
            error.message ||
            'خطا در دریافت جزئیات جلسه'
      )
    }
  }
)

export const fetchSessionHomework = createAsyncThunk(
  'appCalendar/fetchSessionHomework',
  async (sessionId, { rejectWithValue }) => {
    try {
      const response = await apiClient.get(
        '/Session/GetSessionHomeWork',
        {
          params: { SessionId: sessionId }
        }
      )

      if (!Array.isArray(response.data)) {
        throw new Error('ساختار پاسخ تکالیف معتبر نیست')
      }

      return response.data
    } catch (error) {
      const data = error.response?.data

      return rejectWithValue(
        typeof data === 'string'
          ? data
          : data?.message ||
            error.message ||
            'خطا در دریافت تکالیف جلسه'
      )
    }
  }
)

export const addSessionHomework = createAsyncThunk(
  'appCalendar/addSessionHomework',
  async (
    { sessionId, hwTitle, hwDescribe },
    { rejectWithValue }
  ) => {
    try {
      const response = await apiClient.post(
        '/Session/AddSessionHomeWork',
        { sessionId, hwTitle, hwDescribe }
      )

      if (response.data?.success === false) {
        throw new Error(
          response.data?.message || 'ثبت تکلیف ناموفق بود'
        )
      }

      return response.data
    } catch (error) {
      const data = error.response?.data

      return rejectWithValue(
        typeof data === 'string'
          ? data
          : data?.message ||
            error.message ||
            'خطا در افزودن تکلیف'
      )
    }
  }
)

export const addSessionFileWithUrl = createAsyncThunk(
  'appCalendar/addSessionFileWithUrl',
  async ({ sessionId, url }, { rejectWithValue }) => {
    try {
      const response = await apiClient.post(
        '/Session/AddSessionFileWithUrl',
        null,
        {
          params: {
            SessionId: sessionId,
            Url: url.trim()
          }
        }
      )

      if (response.data?.success === false) {
        throw new Error(
          response.data?.message || 'ثبت لینک فایل ناموفق بود'
        )
      }

      return response.data
    } catch (error) {
      const data = error.response?.data

      return rejectWithValue(
        typeof data === 'string'
          ? data
          : data?.message ||
            error.message ||
            'خطا در افزودن لینک فایل'
      )
    }
  }
)

export const addSessionFile = createAsyncThunk(
  'appCalendar/addSessionFile',
  async ({ sessionId, files }, { rejectWithValue }) => {
    try {
      const formData = new FormData()

      formData.append('SessionId', sessionId)

      files.forEach(file => {
        formData.append('SessionFiles', file)
      })

      const response = await apiClient.post(
        '/Session/AddSessionFile',
        formData
      )

      if (response.data?.success === false) {
        throw new Error(
          response.data?.message || 'آپلود فایل ناموفق بود'
        )
      }

      return response.data
    } catch (error) {
      const data = error.response?.data

      return rejectWithValue(
        typeof data === 'string'
          ? data
          : data?.message ||
            error.message ||
            'خطا در آپلود فایل جلسه'
      )
    }
  }
)

export const updateEvent = createAsyncThunk(
  'appCalendar/updateEvent',
  async (_, { rejectWithValue }) =>
    rejectWithValue('API ویرایش زمان‌بندی هنوز متصل نشده است')
)

export const removeEvent = createAsyncThunk(
  'appCalendar/removeEvent',
  async (_, { rejectWithValue }) =>
    rejectWithValue('API حذف زمان‌بندی هنوز متصل نشده است')
)

export const updateFilter = createAsyncThunk(
  'appCalendar/updateFilter',
  async filter => filter
)

export const updateAllFilters = createAsyncThunk(
  'appCalendar/updateAllFilters',
  async value => value
)

export const appCalendarSlice = createSlice({
  name: 'appCalendar',

  initialState: {
    events: [],
    selectedEvent: {},

    selectedCalendars: [
      'Personal',
      'Business',
      'Family',
      'Holiday',
      'ETC'
    ],

    courses: [],
    groups: [],
    adminSchedules: null,

    scheduleFilters: {
      courseId: '',
      groupIds: [],
      startDate: '',
      endDate: ''
    },

    scheduleStudents: [],
    studentsScheduleId: null,
    loadingStudents: false,
    studentsError: null,
    studentsRequestId: null,

    savingAttendance: false,
    attendanceError: null,

    loadingCourses: false,
    loadingGroups: false,
    loadingSchedules: false,
    savingEvent: false,

    coursesError: null,
    groupsError: null,
    schedulesError: null,

    groupsRequestId: null
  },

  reducers: {
    selectEvent: (state, action) => {
      state.selectedEvent = action.payload
    },

    clearCourseGroups: state => {
      state.groups = []
      state.groupsError = null
      state.loadingGroups = false
      state.groupsRequestId = null
    },

    clearScheduleStudents: state => {
      state.scheduleStudents = []
      state.studentsScheduleId = null
      state.loadingStudents = false
      state.studentsError = null
      state.studentsRequestId = null
    },

    setScheduleFilters: (state, action) => {
      const updates = action.payload

      if (
        Object.prototype.hasOwnProperty.call(
          updates,
          'courseId'
        )
      ) {
        state.scheduleFilters.courseId = updates.courseId
        state.scheduleFilters.groupIds = []
      }

      if (
        Object.prototype.hasOwnProperty.call(
          updates,
          'startDate'
        )
      ) {
        state.scheduleFilters.startDate = updates.startDate
      }

      if (
        Object.prototype.hasOwnProperty.call(
          updates,
          'endDate'
        )
      ) {
        state.scheduleFilters.endDate = updates.endDate
      }

      state.events = getFilteredEvents(
        state.adminSchedules || [],
        state.scheduleFilters
      )
    },

    clearScheduleFilters: state => {
      state.scheduleFilters = {
        courseId: '',
        groupIds: [],
        startDate: '',
        endDate: ''
      }

      state.events = getFilteredEvents(
        state.adminSchedules || [],
        state.scheduleFilters
      )
    }
  },

  extraReducers: builder => {
    builder
      .addCase(addEvent.pending, state => {
        state.savingEvent = true
      })
      .addCase(addEvent.fulfilled, state => {
        state.savingEvent = false
      })
      .addCase(addEvent.rejected, state => {
        state.savingEvent = false
      })

      .addCase(fetchCourses.pending, state => {
        state.loadingCourses = true
        state.coursesError = null
      })
      .addCase(fetchCourses.fulfilled, (state, action) => {
        state.loadingCourses = false
        state.courses = action.payload
      })
      .addCase(fetchCourses.rejected, (state, action) => {
        state.loadingCourses = false
        state.coursesError =
          action.payload || action.error.message
      })

      .addCase(fetchCourseGroups.pending, (state, action) => {
        state.loadingGroups = true
        state.groupsError = null
        state.groups = []
        state.groupsRequestId = action.meta.requestId

        if (
          state.scheduleFilters.courseId ===
          action.meta.arg.CourseId
        ) {
          state.scheduleFilters.groupIds = []
          state.events = getFilteredEvents(
            state.adminSchedules || [],
            state.scheduleFilters
          )
        }
      })
      .addCase(fetchCourseGroups.fulfilled, (state, action) => {
        if (state.groupsRequestId !== action.meta.requestId) return

        state.loadingGroups = false
        state.groups = action.payload
        state.groupsRequestId = null

        if (
          state.scheduleFilters.courseId ===
          action.meta.arg.CourseId
        ) {
          state.scheduleFilters.groupIds = action.payload.map(
            group => group.groupId
          )

          state.events = getFilteredEvents(
            state.adminSchedules || [],
            state.scheduleFilters
          )
        }
      })
      .addCase(fetchCourseGroups.rejected, (state, action) => {
        if (state.groupsRequestId !== action.meta.requestId) return

        state.loadingGroups = false
        state.groupsError =
          action.payload || action.error.message
        state.groupsRequestId = null
      })

      .addCase(fetchAdminSchedules.pending, state => {
        state.loadingSchedules = true
        state.schedulesError = null
      })
      .addCase(fetchAdminSchedules.fulfilled, (state, action) => {
        state.loadingSchedules = false
        state.adminSchedules = action.payload
        state.events = getFilteredEvents(
          action.payload,
          state.scheduleFilters
        )
      })
      .addCase(fetchAdminSchedules.rejected, (state, action) => {
        state.loadingSchedules = false
        state.schedulesError =
          action.payload || action.error.message
      })

      .addCase(fetchScheduleStudents.pending, (state, action) => {
        state.loadingStudents = true
        state.studentsError = null
        state.scheduleStudents = []
        state.studentsScheduleId = action.meta.arg
        state.studentsRequestId = action.meta.requestId
      })
      .addCase(fetchScheduleStudents.fulfilled, (state, action) => {
        if (state.studentsRequestId !== action.meta.requestId) return

        state.loadingStudents = false
        state.scheduleStudents = action.payload
        state.studentsRequestId = null
      })
      .addCase(fetchScheduleStudents.rejected, (state, action) => {
        if (state.studentsRequestId !== action.meta.requestId) return

        state.loadingStudents = false
        state.studentsError =
          action.payload || action.error.message
        state.studentsRequestId = null
      })

      .addCase(updateAttendanceRestriction.pending, state => {
        state.savingAttendance = true
        state.attendanceError = null
      })
      .addCase(updateAttendanceRestriction.fulfilled, state => {
        state.savingAttendance = false
      })
      .addCase(updateAttendanceRestriction.rejected, (state, action) => {
        state.savingAttendance = false
        state.attendanceError =
          action.payload || action.error.message
      })

      .addCase(updateFilter.fulfilled, (state, action) => {
        const filter = action.payload
        const index = state.selectedCalendars.indexOf(filter)

        if (index >= 0) {
          state.selectedCalendars.splice(index, 1)
        } else {
          state.selectedCalendars.push(filter)
        }
      })
      .addCase(updateAllFilters.fulfilled, (state, action) => {
        state.selectedCalendars = action.payload
          ? ['Personal', 'Business', 'Family', 'Holiday', 'ETC']
          : []
      })
  }
})

export const {
  selectEvent,
  clearCourseGroups,
  clearScheduleStudents,
  setScheduleFilters,
  clearScheduleFilters
} = appCalendarSlice.actions

export default appCalendarSlice.reducer
