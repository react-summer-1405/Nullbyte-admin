
import { useEffect, useState } from 'react'

import Table from './Table'

import { Row, Col } from 'reactstrap'

import StatsHorizontal from '@components/widgets/stats/StatsHorizontal'

import { User, UserCheck } from 'react-feather'

import apiClient from '../../../../services/apiClient'
import '@styles/react/apps/app-users.scss'

import toast from 'react-hot-toast'

const UsersList = () => {
  const [totalUsers, setTotalUsers] = useState(0)
  const [activeUsers, setActiveUsers] = useState(0)

  useEffect(() => {
    const getUsersStats = async () => {
      try {
        const [totalResponse, activeResponse] = await Promise.all([
          apiClient.get('/User/UserMannage', {
            params: {
              PageNumber: 1,
              RowsOfPage: 1
            }
          }),
          apiClient.get('/User/UserMannage', {
            params: {
              PageNumber: 1,
              RowsOfPage: 1,
              IsActiveUser: 'true'
            }
          })
        ])

        setTotalUsers(totalResponse.data.totalCount ?? 0)
        setActiveUsers(activeResponse.data.totalCount ?? 0)
      } catch (error) {
        console.error('Error fetching user stats:', error)
         toast.error('خطا در دریافت آمار کاربران')
      }
    }

    getUsersStats()
  }, [])

  return (
    <div className='app-user-list'>
      <Row>
        <Col lg='6' sm='6'>
          <StatsHorizontal
            color='primary'
            statTitle='کل کاربران'
            icon={<User size={20} />}
            renderStats={
              <h3 className='fw-bolder mb-75'>
                {totalUsers.toLocaleString()}
              </h3>
            }
          />
        </Col>

        <Col lg='6' sm='6'>
          <StatsHorizontal
            color='success'
            statTitle='کاربران فعال'
            icon={<UserCheck size={20} />}
            renderStats={
              <h3 className='fw-bolder mb-75'>
                {activeUsers.toLocaleString()}
              </h3>
            }
          />
        </Col>
      </Row>

      <Table />
    </div>
  )
}

export default UsersList
