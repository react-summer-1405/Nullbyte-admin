
import { useEffect, useState } from 'react'

// ** User List Component
import Table from './Table'

// ** Reactstrap Imports
import { Row, Col } from 'reactstrap'

// ** Custom Components
import StatsHorizontal from '@components/widgets/stats/StatsHorizontal'

// ** Icons Imports
import { User, UserCheck } from 'react-feather'

// ** API
import apiClient from '../../../../services/apiClient'

// ** Styles
import '@styles/react/apps/app-users.scss'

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
            statTitle='Total Users'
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
            statTitle='Active Users'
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
