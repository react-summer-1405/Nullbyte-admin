
import { useEffect, useState } from 'react'
import {
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Table,
  Badge,
  Button,
  Spinner,
  Alert
} from 'reactstrap'
import { Eye } from 'react-feather'

import apiClient from '../../../../services/apiClient'

const UserCoursesTable = ({ selectedUser }) => {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [expandedId, setExpandedId] = useState(null)

  const courseIds = [
    ...new Set(
      (selectedUser?.courseStudent ?? [])
        .map(item => item.courseId)
        .filter(Boolean)
    )
  ]

  const courseIdsKey = courseIds.join(',')

  useEffect(() => {
    let cancelled = false

    const fetchCourses = async () => {
      setLoading(true)
      setError(false)
      setExpandedId(null)

      if (!courseIdsKey) {
        setCourses([])
        setLoading(false)
        return
      }

      const ids = courseIdsKey.split(',')

      const results = await Promise.allSettled(
        ids.map(courseId =>
          apiClient.get(`/Course/${courseId}`)
        )
      )

      if (cancelled) return

      const successfulCourses = results
        .filter(result => result.status === 'fulfilled')
        .map(result =>
          result.value.data?.data ?? result.value.data
        )
        .filter(course => course && course.courseId)

      setCourses(successfulCourses)
      setError(
        results.some(result => result.status === 'rejected')
      )
      setLoading(false)
    }

    fetchCourses()

    return () => {
      cancelled = true
    }
  }, [courseIdsKey])

  const formatCost = cost => {
    if (cost === null || cost === undefined) return '-'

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
            <p className='mt-1 mb-0'>
              در حال دریافت دوره‌ها...
            </p>
          </div>
        ) : (
          <>
            {error && (
              <Alert color='warning'>
                دریافت اطلاعات بعضی دوره‌ها با خطا مواجه شد.
              </Alert>
            )}

            {courses.length === 0 ? (
              <p className='text-center text-muted py-3'>
                {error
                  ? 'دریافت اطلاعات دوره‌ها انجام نشد.'
                  : 'این کاربر دوره ثبت‌نام‌شده‌ای ندارد.'}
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
                      <th>عملیات</th>
                    </tr>
                  </thead>

                  <tbody>
                    {courses.map(course => (
                      <tr key={course.courseId}>
                        <td>
                          <span className='fw-bolder'>
                            {course.title || '-'}
                          </span>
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
                            color={getStatusColor(
                              course.courseStatusName ||
                              course.statusName
                            )}
                          >
                            {course.courseStatusName ||
                              course.statusName ||
                              'نامشخص'}
                          </Badge>
                        </td>

                        <td>
                          <Button
                            color='flat-primary'
                            size='sm'
                            title='مشاهده اطلاعات دوره'
                            onClick={() => {
                              setExpandedId(
                                expandedId === course.courseId
                                  ? null
                                  : course.courseId
                              )
                            }}
                          >
                            <Eye size={18} />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            )}

            {expandedId && (
              <div className='border rounded p-2 mt-2'>
                {courses
                  .filter(course => course.courseId === expandedId)
                  .map(course => (
                    <div key={course.courseId}>
                      <h5 className='mb-1'>
                        {course.title}
                      </h5>

                      <p>
                        <strong>استاد: </strong>
                        {course.teacherName || '-'}
                      </p>

                      <p>
                        <strong>ظرفیت: </strong>
                        {course.capacity ?? '-'}
                      </p>

                      <p>
                        <strong>هزینه: </strong>
                        {formatCost(course.cost)}
                      </p>

                      <p className='mb-0'>
                        <strong>توضیحات کوتاه: </strong>
                        {course.miniDescribe || '-'}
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

export default UserCoursesTable
