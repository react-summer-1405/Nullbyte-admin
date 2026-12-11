
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import apiClient from '../../../../services/apiClient'

const endpoints = {
  all: '/ticket/AllTickets',
  mine: '/ticket/AllTicketsMine',
  pending: '/ticket/AllTicketsNotAccepted'
}

const extractTickets = data => {
  if (Array.isArray(data)) return data

  const candidates = [
    data?.tickets,
    data?.items,
    data?.result,
    data?.data,
    data?.data?.tickets,
    data?.data?.items,
    data?.result?.items
  ]

  const found = candidates.find(Array.isArray)

  if (found) return found

  throw new Error('ساختار پاسخ لیست تیکت‌ها معتبر نیست')
}

const getErrorMessage = (error, fallback) => {
  const message = error.response?.data?.message

  return typeof message === 'string'
    ? message
    : error.message || fallback
}

export const fetchTickets = createAsyncThunk(
  'tickets/fetchTickets',
  async (
    { type = 'all', query = '' } = {},
    { rejectWithValue, signal }
  ) => {
    try {
      const endpoint = endpoints[type]

      if (!endpoint) {
        return rejectWithValue('نوع لیست تیکت معتبر نیست')
      }

      const response = await apiClient.get(endpoint, {
        signal,
        params: query.trim()
          ? { query: query.trim() }
          : undefined
      })

      return {
        type,
        tickets: extractTickets(response.data)
      }
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, 'خطا در دریافت تیکت‌ها')
      )
    }
  }
)

export const fetchTicketChat = createAsyncThunk(
  'tickets/fetchTicketChat',
  async (id, { rejectWithValue, signal }) => {
    try {
      const response = await apiClient.get(
        `/ticket/message/chatDetailUser/${encodeURIComponent(id)}`,
        { signal }
      )

      return response.data
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, 'خطا در دریافت پیام‌های تیکت')
      )
    }
  }
)

export const acceptTicket = createAsyncThunk(
  'tickets/acceptTicket',
  async (ticketId, { rejectWithValue }) => {
    try {
      const response = await apiClient.patch(
        `/ticket/acceptTicket/${encodeURIComponent(ticketId)}`
      )

      return response.data
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, 'خطا در قبول تیکت')
      )
    }
  }
)

export const sendSupportMessage = createAsyncThunk(
  'tickets/sendSupportMessage',
  async ({ ticketId, text }, { rejectWithValue }) => {
    try {
      const response = await apiClient.post(
        '/ticket/message/sendSupport',
        {
          text: text.trim(),
          ticketId: String(ticketId)
        }
      )

      return response.data
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, 'خطا در ارسال پیام')
      )
    }
  }
)

const initialState = {
  tickets: [],
  activeType: 'all',
  loading: false,
  error: null,
  selectedTicket: null,
  currentRequestId: null,
  chatData: null,
  chatLoading: false,
  chatError: null,
  currentChatRequestId: null
}

const ticketsSlice = createSlice({
  name: 'tickets',
  initialState,
  reducers: {
    setSelectedTicket: (state, action) => {
      state.selectedTicket = action.payload
    },
    clearSelectedTicket: state => {
      state.selectedTicket = null
    },
    clearTickets: state => {
      state.tickets = []
      state.error = null
    },
    clearTicketChat: state => {
      state.chatData = null
      state.chatError = null
      state.chatLoading = false
      state.currentChatRequestId = null
    }
  },
  extraReducers: builder => {
    builder
      .addCase(fetchTickets.pending, (state, action) => {
        state.loading = true
        state.error = null
        state.activeType = action.meta.arg?.type || 'all'
        state.currentRequestId = action.meta.requestId
      })
      .addCase(fetchTickets.fulfilled, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) return

        state.loading = false
        state.error = null
        state.tickets = action.payload.tickets
        state.activeType = action.payload.type
        state.currentRequestId = null
      })
      .addCase(fetchTickets.rejected, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) return

        state.loading = false
        state.currentRequestId = null

        if (action.meta.aborted) return

        state.tickets = []
        state.error =
          action.payload ||
          action.error.message ||
          'خطا در دریافت تیکت‌ها'
      })
      .addCase(fetchTicketChat.pending, (state, action) => {
        state.chatLoading = true
        state.chatError = null
        state.chatData = null
        state.currentChatRequestId = action.meta.requestId
      })
      .addCase(fetchTicketChat.fulfilled, (state, action) => {
        if (state.currentChatRequestId !== action.meta.requestId) return

        state.chatLoading = false
        state.chatData = action.payload
        state.currentChatRequestId = null
      })
      .addCase(fetchTicketChat.rejected, (state, action) => {
        if (state.currentChatRequestId !== action.meta.requestId) return

        state.chatLoading = false
        state.currentChatRequestId = null

        if (action.meta.aborted) return

        state.chatData = null
        state.chatError =
          action.payload ||
          action.error.message ||
          'خطا در دریافت پیام‌ها'
      })
  }
})

export const {
  setSelectedTicket,
  clearSelectedTicket,
  clearTickets,
  clearTicketChat
} = ticketsSlice.actions

export default ticketsSlice.reducer
