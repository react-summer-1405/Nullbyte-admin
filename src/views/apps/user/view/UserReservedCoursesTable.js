
import { useEffect, useState } from 'react'
import {
  Card,
  CardBody,
  Table,
  Badge,
  Button,
  Spinner,
  Alert
} from 'reactstrap'
import { Eye } from 'react-feather'

import apiClient from '../../../../services/apiClient'

const UserReservedCoursesTable = ({ selectedUser }) => {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [expandedId, setExpandedId] = useState(null)

  const reservations = selectedUser?.courseReserve ?? []

  const reservationKey = JSON.stringify(
    reservations.map(item => ({
      id: item.id,
      courseId: item.courseId,
      accept: item.accept,
      courseName: item.courseName
    }))
  )

  useEffect(() => {
    let cancelled = false

    const fetchCourses = async () => {
      setLoading(true)
      setError(false)
      setExpandedId(null)

      const currentReservations = JSON.parse(reservationKey)

      if (currentReservations.length === 0) {
        setCourses([])
        setLoading(false)
        return
      }

      const courseIds = [
        ...new Set(
          currentReservations
            .map(item => item.courseId)
            .filter(Boolean)
        )
      ]

      const results = await Promise.allSettled(
        courseIds.map(id => apiClient.get(`/Course/${id}`))
      )

      if (cancelled) return

      const courseMap = {}

      results.forEach((result, index) => {
        if (result.status === 'fulfilled') {
          const course =
            result.value.data?.data ?? result.value.data

          if (course && typeof course === 'object') {
            courseMap[courseIds[index]] = course
          }
        }
      })

      const mergedCourses = currentReservations.map(reserve => ({
        ...reserve,
        courseDetails: courseMap[reserve.courseId] ?? {}
      }))

      setCourses(mergedCourses)

      setError(
        results.some(result => result.status === 'rejected')
      )

      setLoading(false)
    }

    fetchCourses()

    return () => {
      cancelled = true
    }
  }, [reservationKey])

  const formatCost = cost => {
    if (cost === undefined || cost === null) return '-'

    const amount = Number(cost)

    return Number.isFinite(amount)
      ? amount.toLocaleString('fa-IR')
      : '-'
  }

  const getStatusColor = status => {
    if (!status) return 'light-secondary'

    if (status.includes('برگذار') || status.includes('برگزار')) {
      return 'light-success'
    }

    if (status.includes('پیش')) {
      return 'light-info'
    }

    if (status.includes('اتمام') || status.includes('تمام')) {
      return 'light-danger'
    }

    return 'light-primary'
  }

  return (
    <Card dir='rtl'>
      <CardBody className='pt-2'>
        {loading ? (
          <div className='text-center py-3'>
            <Spinner color='primary' />
            <p className='mt-1'>
              در حال دریافت دوره‌های رزروشده...
            </p>
          </div>
        ) : (
          <>
            {error && (
              <Alert color='warning'>
                دریافت جزئیات بعضی دوره‌ها با خطا مواجه شد.
              </Alert>
            )}

            {courses.length === 0 ? (
              <p className='text-center text-muted py-3'>
                این کاربر دوره رزروشده‌ای ندارد.
              </p>
            ) : (
              <div className='table-responsive'>
                <Table className='table-hover' responsive>
                  <thead>
                    <tr>
                      <th>عنوان دوره</th>
                      <th>استاد</th>
                      <th>هزینه دوره</th>
                      <th>ظرفیت دوره</th>
                      <th>وضعیت دوره</th>
                      <th>وضعیت رزرو</th>
                      <th>عملیات</th>
                    </tr>
                  </thead>

                  <tbody>
                    {courses.map(reserve => {
                      const course = reserve.courseDetails

                      const courseStatus =
                        course.courseStatusName ||
                        course.statusName ||
                        'نامشخص'

                      return (
                        <tr key={reserve.id}>
                          <td className='fw-bolder'>
                            {course.title || reserve.courseName || '-'}
                          </td>

                          <td>
                            {course.teacherName || '-'}
                          </td>

                          <td>
                            {formatCost(course.cost)}
                          </td>

                          <td>
                            {course.capacity ?? '-'}
                          </td>

                          <td>
                            <Badge
                              color={getStatusColor(courseStatus)}
                            >
                              {courseStatus}
                            </Badge>
                          </td>

                          <td>
                            <Badge
                              color={
                                reserve.accept
                                  ? 'light-success'
                                  : 'light-warning'
                              }
                            >
                              {reserve.accept
                                ? 'تأیید شده'
                                : 'تأیید نشده'}
                            </Badge>
                          </td>

                          <td>
                            <Button
                              color='flat-primary'
                              size='sm'
                              title='مشاهده جزئیات رزرو'
                              onClick={() =>
                                setExpandedId(
                                  expandedId === reserve.id
                                    ? null
                                    : reserve.id
                                )
                              }
                            >
                              <Eye size={18} />
                            </Button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </Table>
              </div>
            )}

            {expandedId && (
              <div className='border rounded p-2 mt-2'>
                {courses
                  .filter(item => item.id === expandedId)
                  .map(reserve => (
                    <div key={reserve.id}>
                      <h5>
                        {reserve.courseDetails.title ||
                          reserve.courseName}
                      </h5>

                      <p>
                        <strong>استاد: </strong>
                        {reserve.courseDetails.teacherName || '-'}
                      </p>

                      <p>
                        <strong>وضعیت رزرو: </strong>
                        {reserve.accept
                          ? 'تأیید شده'
                          : 'تأیید نشده'}
                      </p>

                      <p className='mb-0'>
                        <strong>تاریخ رزرو: </strong>
                        {reserve.reserverDate
                          ? new Date(
                              reserve.reserverDate
                            ).toLocaleDateString('fa-IR')
                          : '-'}
                      </p>
                    </div>
                  ))}
              </div>
            )}
          </>
        )}
      </CardBody>
    </Card>
  )
}

export default UserReservedCoursesTable
