
import { useEffect, useMemo, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import {
  Card,
  Button,
  Input,
  Spinner,
  Badge
} from 'reactstrap'
import {
  ArrowRight,
  Send,
  RefreshCw,
  MessageSquare
} from 'react-feather'
import {
  fetchTickets,
  fetchTicketChat,
  acceptTicket,
  sendSupportMessage
} from '../store'

const getTicketId = ticket =>
  ticket?.id ?? ticket?.ticketId ?? ticket?.ticketID

const isClosed = ticket =>
  ticket?.isDone === true ||
  ticket?.isClosed === true ||
  String(ticket?.status || '').toLowerCase() === 'closed'

const formatDate = value => {
  if (!value) return ''

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) return ''

  return new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date)
}

const extractMessages = response => {
  if (Array.isArray(response)) return response

  const values = [
    response?.messages,
    response?.ticketMessages,
    response?.chatMessages,
    response?.chatDetail,
    response?.data,
    response?.data?.messages,
    response?.data?.ticketMessages,
    response?.data?.chatMessages,
    response?.result,
    response?.result?.messages
  ]

  return values.find(Array.isArray) ?? null
}

const getMessageText = item => {
  if (typeof item === 'string') return item

  return (
    item?.text ??
    item?.message ??
    item?.messageText ??
    item?.content ??
    item?.body ??
    ''
  )
}

const getMessageDate = item =>
  item?.createdAt ??
  item?.createDate ??
  item?.insertDate ??
  item?.sendDate ??
  item?.date ??
  item?.time

const getMessageSender = item => {
  const sender = String(
    item?.senderRole ??
    item?.senderType ??
    item?.role ??
    item?.from ??
    ''
  ).toLowerCase()

  if (
    item?.isSupport === true ||
    item?.isSupporter === true ||
    item?.isFromSupport === true ||
    item?.fromSupport === true ||
    ['support', 'supporter', 'admin'].includes(sender)
  ) {
    return 'support'
  }

  if (
    item?.isSupport === false ||
    item?.isFromSupport === false ||
    item?.fromSupport === false ||
    ['user', 'student', 'customer'].includes(sender)
  ) {
    return 'user'
  }

  return 'unknown'
}

const TicketDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useDispatch()
  const chatEndRef = useRef(null)

  const initialTicket = location.state?.ticket || null

  const {
    chatData,
    chatLoading,
    chatError
  } = useSelector(state => state.tickets || {})

  const [ticket, setTicket] = useState(initialTicket)
  const [isMine, setIsMine] = useState(false)
  const [isPending, setIsPending] = useState(false)
  const [checkingAccess, setCheckingAccess] = useState(true)
  const [accessError, setAccessError] = useState('')
  const [messageText, setMessageText] = useState('')
  const [sending, setSending] = useState(false)
  const [accepting, setAccepting] = useState(false)
  const [actionError, setActionError] = useState('')
  const [actionSuccess, setActionSuccess] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    let cancelled = false

    setTicket(initialTicket)
    setIsMine(false)
    setIsPending(false)
    setCheckingAccess(true)
    setAccessError('')
    setActionError('')
    setActionSuccess('')

    const loadAccess = async () => {
      try {
        const mine = await dispatch(
          fetchTickets({ type: 'mine' })
        ).unwrap()

        if (cancelled) return

        const mineTicket = mine.tickets.find(
          item => String(getTicketId(item)) === String(id)
        )

        if (mineTicket) {
          setTicket(mineTicket)
          setIsMine(true)
          return
        }

        const pending = await dispatch(
          fetchTickets({ type: 'pending' })
        ).unwrap()

        if (cancelled) return

        const pendingTicket = pending.tickets.find(
          item => String(getTicketId(item)) === String(id)
        )

        if (pendingTicket) {
          setTicket(pendingTicket)
          setIsPending(true)
          return
        }

        if (!initialTicket) {
          const all = await dispatch(
            fetchTickets({ type: 'all' })
          ).unwrap()

          if (cancelled) return

          const found = all.tickets.find(
            item => String(getTicketId(item)) === String(id)
          )

          if (found) setTicket(found)
        }
      } catch (error) {
        if (!cancelled) {
          setAccessError(
            typeof error === 'string'
              ? error
              : 'خطا در بررسی دسترسی تیکت'
          )
        }
      } finally {
        if (!cancelled) setCheckingAccess(false)
      }
    }

    loadAccess()

    return () => {
      cancelled = true
    }
  }, [dispatch, id, refreshKey])

  useEffect(() => {
    const request = dispatch(fetchTicketChat(id))

    return () => request.abort()
  }, [dispatch, id, refreshKey])

  const messages = useMemo(
    () => extractMessages(chatData),
    [chatData]
  )

  const sortedMessages = useMemo(() => {
    if (!Array.isArray(messages)) return []

    return [...messages].sort((first, second) => {
      const a = new Date(getMessageDate(first) || 0).getTime() || 0
      const b = new Date(getMessageDate(second) || 0).getTime() || 0

      return a - b
    })
  }, [messages])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: 'auto',
      block: 'end'
    })
  }, [sortedMessages.length])

  const closed = isClosed(ticket)

  const canSend =
    isMine &&
    !closed &&
    !checkingAccess &&
    !accessError

  const canAccept =
    isPending &&
    !closed &&
    !checkingAccess &&
    !accessError

  const handleRefresh = () => {
    setRefreshKey(previous => previous + 1)
  }

  const handleAcceptTicket = async () => {
    if (!canAccept || accepting) return

    setAccepting(true)
    setActionError('')
    setActionSuccess('')

    try {
      await dispatch(acceptTicket(id)).unwrap()

      setActionSuccess('تیکت با موفقیت قبول شد.')
      setIsPending(false)

      handleRefresh()
    } catch (error) {
      setActionError(
        typeof error === 'string'
          ? error
          : 'خطا در قبول تیکت'
      )
    } finally {
      setAccepting(false)
    }
  }

  const handleSendMessage = async event => {
    event.preventDefault()

    const text = messageText.trim()

    if (!text || !canSend || sending) return

    setSending(true)
    setActionError('')
    setActionSuccess('')

    try {
      await dispatch(
        sendSupportMessage({
          ticketId: id,
          text
        })
      ).unwrap()

      setMessageText('')

      await dispatch(fetchTicketChat(id)).unwrap()
    } catch (error) {
      setActionError(
        typeof error === 'string'
          ? error
          : 'خطا در ارسال پیام'
      )
    } finally {
      setSending(false)
    }
  }

  const statusText = closed
    ? 'بسته شده'
    : isMine
      ? 'در حال بررسی'
      : isPending
        ? 'در انتظار پشتیبان'
        : 'فقط مشاهده'

  return (
    <div
      dir='rtl'
      style={{
        width: '100%',
        direction: 'rtl',
        textAlign: 'right'
      }}
    >
      <div className='d-flex justify-content-between align-items-center flex-wrap gap-1 mb-2'>
        <div>
          <h3
            style={{
              fontSize: '20px',
              fontWeight: 700,
              marginBottom: '8px'
            }}
          >
            جزئیات تیکت
          </h3>

          <div
            className='text-muted'
            style={{ fontSize: '12px' }}
          >
            <span
              className='text-primary'
              style={{ cursor: 'pointer' }}
              onClick={() => navigate('/AllTickets')}
            >
              مدیریت تیکت‌ها
            </span>
            {' / '}
            لیست تیکت‌ها
            {' / '}
            جزئیات
          </div>
        </div>

        <Button
          color='secondary'
          outline
          size='sm'
          className='d-flex align-items-center gap-1'
          onClick={() => navigate('/AllTickets')}
        >
          <ArrowRight size={15} />
          بازگشت به لیست
        </Button>
      </div>

      <Card
        className='mb-0'
        style={{
          width: '100%',
          overflow: 'hidden',
          borderRadius: '5px'
        }}
      >
        <div
          className='d-flex justify-content-between align-items-center flex-wrap gap-1'
          style={{
            padding: '17px 22px',
            borderBottom: '1px solid rgba(128,128,128,0.15)'
          }}
        >
          <div>
            <h5
              style={{
                fontSize: '15px',
                fontWeight: 700,
                marginBottom: '9px'
              }}
            >
              {ticket?.problem || 'جزئیات تیکت'}
            </h5>

            <div className='d-flex align-items-center gap-1 flex-wrap'>
              <Badge
                pill
                color={
                  closed
                    ? 'secondary'
                    : isPending
                      ? 'warning'
                      : 'success'
                }
              >
                {statusText}
              </Badge>

              {ticket?.updateDate && (
                <span
                  className='text-muted'
                  style={{ fontSize: '11px' }}
                >
                  آخرین بروزرسانی: {formatDate(ticket.updateDate)}
                </span>
              )}
            </div>
          </div>

          <div className='d-flex align-items-center gap-1'>
            {canAccept && (
              <Button
                color='primary'
                size='sm'
                disabled={accepting}
                onClick={handleAcceptTicket}
              >
                {accepting ? 'در حال قبول...' : 'قبول تیکت'}
              </Button>
            )}

            <Button
              color='secondary'
              outline
              size='sm'
              disabled={chatLoading}
              onClick={handleRefresh}
              title='بروزرسانی چت'
            >
              <RefreshCw size={16} />
            </Button>
          </div>
        </div>

        {(accessError || actionError || actionSuccess) && (
          <div style={{ padding: '12px 20px 0' }}>
            {accessError && (
              <div className='text-danger mb-1'>
                {accessError}
              </div>
            )}

            {actionError && (
              <div className='text-danger mb-1'>
                {actionError}
              </div>
            )}

            {actionSuccess && (
              <div className='text-success mb-1'>
                {actionSuccess}
              </div>
            )}
          </div>
        )}

        <div
          style={{
            height: 'min(58vh, 580px)',
            minHeight: '380px',
            overflowY: 'auto',
            padding: '24px',
            backgroundColor: 'rgba(0,0,0,0.07)'
          }}
        >
          {chatLoading ? (
            <div className='d-flex align-items-center justify-content-center h-100 gap-1'>
              <Spinner color='primary' size='sm' />
              در حال دریافت پیام‌ها...
            </div>
          ) : chatError ? (
            <div className='text-danger text-center pt-3'>
              {chatError}
            </div>
          ) : messages === null ? (
            <div className='text-muted text-center pt-3'>
              سرور اطلاعات پیام‌ها را برنگردانده است.
            </div>
          ) : sortedMessages.length === 0 ? (
            <div className='text-muted text-center pt-3'>
              هنوز پیامی برای این تیکت ثبت نشده است.
            </div>
          ) : (
            sortedMessages.map((message, index) => {
              const sender = getMessageSender(message)
              const support = sender === 'support'
              const date = getMessageDate(message)

              return (
                <div
                  key={message?.id ?? message?.messageId ?? index}
                  className='d-flex'
                  style={{
                    justifyContent: support
                      ? 'flex-end'
                      : 'flex-start',
                    marginBottom: '20px'
                  }}
                >
                  <div
                    style={{
                      maxWidth: '78%',
                      minWidth: '90px',
                      textAlign: 'right'
                    }}
                  >
                    <div
                      className='d-flex align-items-center gap-1 text-muted mb-1'
                      style={{ fontSize: '11px' }}
                    >
                      <MessageSquare size={13} />
                      {sender === 'support'
                        ? 'پشتیبان'
                        : sender === 'user'
                          ? 'کاربر'
                          : 'پیام'}
                    </div>

                    <div
                      style={{
                        padding: '11px 15px',
                        borderRadius: '6px',
                        backgroundColor: support
                          ? 'var(--bs-primary)'
                          : 'rgba(128,128,128,0.15)',
                        color: support ? '#fff' : 'inherit',
                        fontSize: '13px',
                        lineHeight: 1.9,
                        whiteSpace: 'pre-wrap',
                        overflowWrap: 'anywhere'
                      }}
                    >
                      {getMessageText(message) || '-'}
                    </div>

                    {date && (
                      <div
                        className='text-muted mt-1'
                        style={{ fontSize: '10px' }}
                      >
                        {formatDate(date)}
                      </div>
                    )}
                  </div>
                </div>
              )
            })
          )}

          <div ref={chatEndRef} />
        </div>

        <div
          style={{
            padding: '15px 18px',
            borderTop: '1px solid rgba(128,128,128,0.15)'
          }}
        >
          {closed ? (
            <div
              className='text-center'
              style={{
                padding: '14px',
                borderRadius: '5px',
                fontSize: '12px',
                backgroundColor: 'rgba(128,128,128,0.12)'
              }}
            >
              این تیکت بسته شده است و امکان ارسال پیام وجود ندارد.
            </div>
          ) : !canSend ? (
            <div
              className='text-muted text-center'
              style={{
                fontSize: '12px',
                padding: '14px'
              }}
            >
              {checkingAccess
                ? 'در حال بررسی دسترسی پشتیبان...'
                : isPending
                  ? 'برای پاسخ‌گویی ابتدا تیکت را قبول کنید.'
                  : 'فقط پشتیبان مسئول این تیکت می‌تواند پاسخ دهد.'}
            </div>
          ) : (
            <form
              onSubmit={handleSendMessage}
              className='d-flex align-items-center gap-1'
            >
              <Input
                value={messageText}
                onChange={event => setMessageText(event.target.value)}
                disabled={sending}
                placeholder='پیام خود را اینجا بنویسید...'
                style={{
                  height: '43px',
                  flex: 1,
                  direction: 'rtl',
                  textAlign: 'right',
                  fontSize: '13px'
                }}
              />

              <Button
                type='submit'
                color='primary'
                disabled={sending || !messageText.trim()}
                className='d-flex align-items-center gap-1'
                style={{ height: '43px' }}
              >
                <Send size={15} />
                {sending ? 'در حال ارسال...' : 'ارسال'}
              </Button>
            </form>
          )}
        </div>
      </Card>
    </div>
  )
}

export default TicketDetail
