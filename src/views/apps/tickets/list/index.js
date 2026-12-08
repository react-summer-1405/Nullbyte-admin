
import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import {
  Card,
  CardBody,
  Button,
  Input,
  Table,
  Badge,
  Spinner,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter
} from 'reactstrap'
import {
  List,
  User,
  Clock,
  Eye,
  Search,
  ChevronLeft,
  ChevronRight
} from 'react-feather'
import { fetchTickets } from '../store'

const tabs = [
  { id: 'all', title: 'همه تیکت‌ها', icon: List },
  { id: 'mine', title: 'تیکت‌های من', icon: User },
  { id: 'pending', title: 'در انتظار پشتیبان', icon: Clock }
]

const formatDate = value => {
  if (!value) return '-'

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '-'

  return new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date)
}

const getStatus = ticket => {
  if (ticket.isDone === true) {
    return { title: 'بسته شده', color: 'secondary' }
  }

  if (ticket.supporterId == null) {
    return { title: 'در انتظار پشتیبان', color: 'warning' }
  }

  return { title: 'در حال بررسی', color: 'success' }
}

const cellBackground = {
  backgroundColor: 'transparent',
  boxShadow: 'none',
  color: 'inherit'
}

const headerStyle = {
  ...cellBackground,
  padding: '13px 15px',
  fontSize: '12px',
  fontWeight: 600,
  textAlign: 'center',
  verticalAlign: 'middle',
  whiteSpace: 'nowrap'
}

const cellStyle = {
  ...cellBackground,
  padding: '13px 15px',
  fontSize: '12px',
  textAlign: 'center',
  verticalAlign: 'middle',
  borderBottom: '1px solid var(--bs-border-color, rgba(128,128,128,0.12))'
}

const TicketList = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const {
    tickets = [],
    loading = false,
    error = null
  } = useSelector(state => state.tickets || {})

  const [activeTab, setActiveTab] = useState('all')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [selectedTicket, setSelectedTicket] = useState(null)
  const [detailsOpen, setDetailsOpen] = useState(false)

  useEffect(() => {
    const request = dispatch(fetchTickets({ type: activeTab }))
    return () => request.abort()
  }, [dispatch, activeTab])

  useEffect(() => {
    setPage(1)
  }, [activeTab, search, rowsPerPage])

  const filteredTickets = useMemo(() => {
    const query = search.trim().toLowerCase()

    return (Array.isArray(tickets) ? tickets : [])
      .filter(ticket => {
        if (!query) return true

        return [
          ticket.problem,
          ticket.describe,
          ticket.id
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(query)
      })
      .sort((a, b) => {
        const first = new Date(
          a.updateDate || a.insetDate || 0
        ).getTime() || 0

        const second = new Date(
          b.updateDate || b.insetDate || 0
        ).getTime() || 0

        return second - first
      })
  }, [tickets, search])

  const totalPages = Math.max(
    1,
    Math.ceil(filteredTickets.length / rowsPerPage)
  )

  const currentPage = Math.min(page, totalPages)

  const visibleTickets = filteredTickets.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  )

  const pageNumbers = useMemo(() => {
    const start = Math.max(
      1,
      Math.min(currentPage - 2, totalPages - 4)
    )
    const end = Math.min(totalPages, start + 4)

    return Array.from(
      { length: end - start + 1 },
      (_, index) => start + index
    )
  }, [currentPage, totalPages])

  const handleTabChange = type => {
    if (type === activeTab) return

    setActiveTab(type)
    setSearch('')
    setPage(1)
  }

  return (
    <div
      dir='rtl'
      style={{
        width: '100%',
        direction: 'rtl',
        textAlign: 'right'
      }}
    >
      <div className='d-flex justify-content-between align-items-center mb-2'>
        <div>
          <h3
            style={{
              fontSize: '20px',
              fontWeight: 700,
              marginBottom: '8px'
            }}
          >
            لیست تیکت‌ها
          </h3>

          <div className='text-muted' style={{ fontSize: '12px' }}>
            <span className='text-primary'>داشبورد</span>
            {' / '}
            <span className='text-primary'>مدیریت تیکت‌ها</span>
            {' / '}
            لیست تیکت‌ها
          </div>
        </div>
      </div>

      <div
        className='d-flex align-items-center flex-wrap gap-1 mb-2'
        style={{ direction: 'rtl' }}
      >
        {tabs.map(tab => {
          const Icon = tab.icon
          const active = activeTab === tab.id

          return (
            <Button
              key={tab.id}
              type='button'
              color='primary'
              outline={!active}
              onClick={() => handleTabChange(tab.id)}
              className='d-flex align-items-center justify-content-center gap-1'
              style={{
                fontSize: '12px',
                fontWeight: active ? 600 : 500,
                height: '36px',
                padding: '0 15px',
                borderRadius: '4px',
                borderColor: active ? undefined : 'transparent',
                backgroundColor: active ? undefined : 'transparent',
                boxShadow: 'none'
              }}
            >
              <Icon size={15} />
              {tab.title}
            </Button>
          )
        })}
      </div>

      <Card
        className='mb-0'
        style={{
          width: '100%',
          borderRadius: '5px',
          overflow: 'hidden'
        }}
      >
        <CardBody style={{ padding: '15px 15px 12px' }}>
          <div className='d-flex justify-content-between align-items-center flex-wrap gap-1'>
            <div className='d-flex align-items-center gap-1'>
              <span style={{ fontSize: '12px' }}>نمایش</span>

              <Input
                type='select'
                value={rowsPerPage}
                onChange={event => {
                  setRowsPerPage(Number(event.target.value))
                }}
                style={{
                  width: '78px',
                  height: '35px',
                  fontSize: '12px',
                  textAlign: 'center'
                }}
              >
                <option value='10'>10</option>
                <option value='20'>20</option>
                <option value='50'>50</option>
              </Input>

              <span style={{ fontSize: '12px' }}>رکورد</span>
            </div>

            <div className='d-flex align-items-center gap-1'>
              <span style={{ fontSize: '12px' }}>جستجو</span>

              <div
                style={{
                  width: '220px',
                  position: 'relative'
                }}
              >
                <Input
                  value={search}
                  onChange={event => setSearch(event.target.value)}
                  placeholder='موضوع تیکت...'
                  style={{
                    height: '35px',
                    fontSize: '12px',
                    direction: 'rtl',
                    textAlign: 'right',
                    paddingRight: '12px',
                    paddingLeft: '32px',
                    borderRadius: '4px'
                  }}
                />

                <Search
                  size={15}
                  style={{
                    position: 'absolute',
                    left: '10px',
                    top: '10px',
                    opacity: 0.6,
                    pointerEvents: 'none'
                  }}
                />
              </div>
            </div>
          </div>
        </CardBody>

        <div style={{ width: '100%', overflowX: 'auto' }}>
          <Table
            className='mb-0'
            dir='rtl'
            style={{
              width: '100%',
              minWidth: '650px',
              direction: 'rtl',
              textAlign: 'right',
              backgroundColor: 'transparent',
              color: 'inherit',
              '--bs-table-bg': 'transparent',
              '--bs-table-accent-bg': 'transparent',
              '--bs-table-striped-bg': 'transparent',
              '--bs-table-hover-bg': 'transparent',
              '--bs-table-color': 'inherit'
            }}
          >
            <thead>
              <tr
                style={{
                  backgroundColor: 'rgba(128,128,128,0.07)'
                }}
              >
                <th
                  style={{
                    ...headerStyle,
                    textAlign: 'right',
                    width: '38%',
                    paddingRight: '20px'
                  }}
                >
                  موضوع تیکت
                </th>

                <th style={headerStyle}>وضعیت</th>

                <th style={headerStyle}>تاریخ بروزرسانی</th>

                <th style={headerStyle}>عملیات</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan='4'
                    className='text-center'
                    style={{
                      ...cellStyle,
                      padding: '35px'
                    }}
                  >
                    <Spinner color='primary' size='sm' />
                    <span className='ms-1'>
                      در حال دریافت تیکت‌ها...
                    </span>
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td
                    colSpan='4'
                    className='text-center text-danger'
                    style={{
                      ...cellStyle,
                      padding: '35px'
                    }}
                  >
                    {error}
                  </td>
                </tr>
              ) : visibleTickets.length === 0 ? (
                <tr>
                  <td
                    colSpan='4'
                    className='text-center text-muted'
                    style={{
                      ...cellStyle,
                      padding: '35px'
                    }}
                  >
                    تیکتی پیدا نشد.
                  </td>
                </tr>
              ) : (
                visibleTickets.map(ticket => {
                  const status = getStatus(ticket)

                  return (
                    <tr
                      key={ticket.id}
                      style={{
                        backgroundColor: 'transparent',
                        color: 'inherit'
                      }}
                    >
                      <td
                        style={{
                          ...cellStyle,
                          textAlign: 'right',
                          paddingRight: '20px',
                          fontWeight: 500,
                          overflowWrap: 'anywhere'
                        }}
                      >
                        {ticket.problem || 'بدون عنوان'}
                      </td>

                      <td style={cellStyle}>
                        <Badge
                          color={status.color}
                          pill
                          style={{
                            fontSize: '11px',
                            fontWeight: 500,
                            padding: '6px 12px'
                          }}
                        >
                          {status.title}
                        </Badge>
                      </td>

                      <td
                        style={{
                          ...cellStyle,
                          whiteSpace: 'nowrap'
                        }}
                      >
                        {formatDate(
                          ticket.updateDate || ticket.insetDate
                        )}
                      </td>

                      <td style={cellStyle}>
                        <Button
                          type='button'
                          color='flat-secondary'
                          size='sm'
                          title='مشاهده جزئیات'
                         onClick={() =>
  navigate(
    `/TicketDetail/${encodeURIComponent(ticket.id)}`,
    { state: { ticket } }
  )
}
                        >
                          <Eye size={17} />
                        </Button>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </Table>
        </div>
<<<<<<< HEAD
=======

>>>>>>> 2ef955687544e37e58b95174a76b4a8da6f69528
        <div
          className='d-flex justify-content-end'
          style={{ padding: '15px 20px 20px' }}
        >
          <div
            className='d-flex align-items-center gap-1'
            style={{
              direction: 'ltr',
              backgroundColor:
                'var(--bs-tertiary-bg, rgba(128,128,128,0.06))',
              borderRadius: '25px',
              padding: '4px 8px'
            }}
          >
            <Button
              type='button'
              color='flat-secondary'
              size='sm'
              disabled={currentPage === 1 || loading}
              onClick={() =>
                setPage(value => Math.max(1, value - 1))
              }
            >
              <ChevronLeft size={15} />
            </Button>

            {pageNumbers.map(number => (
              <Button
                key={number}
                type='button'
                color={
                  currentPage === number
                    ? 'primary'
                    : 'flat-secondary'
                }
                size='sm'
                onClick={() => setPage(number)}
                style={{
                  width: '30px',
                  height: '30px',
                  padding: 0,
                  borderRadius: '50%',
                  fontSize: '12px'
                }}
              >
                {number}
              </Button>
            ))}

            <Button
              type='button'
              color='flat-secondary'
              size='sm'
              disabled={currentPage === totalPages || loading}
              onClick={() =>
                setPage(value => Math.min(totalPages, value + 1))
              }
            >
              <ChevronRight size={15} />
            </Button>
          </div>
        </div>
      </Card>

      <Modal
        isOpen={detailsOpen}
        toggle={() => setDetailsOpen(false)}
        className='modal-dialog-centered'
        style={{ maxWidth: '500px', width: '95%' }}
      >
        <ModalHeader
          toggle={() => setDetailsOpen(false)}
          className='border-0'
        >
          جزئیات تیکت
        </ModalHeader>

        <ModalBody
          dir='rtl'
          style={{
            direction: 'rtl',
            textAlign: 'right',
            fontSize: '13px',
            lineHeight: 2
          }}
        >
          <div className='mb-2'>
            <strong>موضوع تیکت</strong>
            <div>
              {selectedTicket?.problem || 'بدون عنوان'}
            </div>
          </div>

          <div className='mb-2'>
            <strong>توضیحات</strong>
            <div
              style={{
                whiteSpace: 'pre-wrap',
                overflowWrap: 'anywhere'
              }}
            >
              {selectedTicket?.describe || '-'}
            </div>
          </div>

          <div className='mb-2'>
            <strong>وضعیت</strong>
            <div>
              {selectedTicket
                ? getStatus(selectedTicket).title
                : '-'}
            </div>
          </div>

          <div className='mb-2'>
            <strong>تاریخ بروزرسانی</strong>
            <div>{formatDate(selectedTicket?.updateDate)}</div>
          </div>

          <div>
            <strong>شناسه تیکت</strong>
            <div
              dir='ltr'
              style={{
                textAlign: 'right',
                overflowWrap: 'anywhere'
              }}
            >
              {selectedTicket?.id || '-'}
            </div>
          </div>
        </ModalBody>

        <ModalFooter>
          <Button
            color='secondary'
            outline
            size='sm'
            onClick={() => setDetailsOpen(false)}
          >
            بستن
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  )
}

export default TicketList
