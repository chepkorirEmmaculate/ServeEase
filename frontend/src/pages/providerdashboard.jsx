
import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api/axios'
import { enableNotifications } from '../notifications.js'

function ProviderDashboard() {
  const navigate = useNavigate()

  const [notificationMessage, setNotificationMessage] = useState('')
  const [notificationLoading, setNotificationLoading] = useState(false)
  const [loading, setLoading] = useState(true)

  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    accepted: 0,
    completed: 0,
  })

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('bookings/provider-bookings/')
        const bookings = response.data

        setStats({
          total: bookings.length,
          pending: bookings.filter(b => b.status === 'PENDING').length,
          accepted: bookings.filter(b => b.status === 'ACCEPTED').length,
          completed: bookings.filter(b => b.status === 'COMPLETED').length,
        })
      } catch (error) {
        console.log('Dashboard error:', error.response?.data)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  const handleEnableNotifications = async () => {
    setNotificationLoading(true)
    setNotificationMessage('')

    try {
      const message = await enableNotifications()
      setNotificationMessage(message)
    } catch (error) {
      console.log('Notification error:', error)

      setNotificationMessage(
        error.message || 'Could not enable notifications.'
      )
    } finally {
      setNotificationLoading(false)
    }
  }

  const logout = () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    navigate('/login')
  }

  return (
    <div className="dashboard provider-dashboard">

      <div className="dashboard-header">
        <div>
          <p className="dashboard-subtitle">SERVICE PROVIDER PORTAL</p>
          <h1>Welcome to Your Business Dashboard!</h1>
          <p>Manage your services, customer bookings and business activities.</p>
        </div>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>

      <div className="stats-grid">

        <div className="stat-card">
          <span>Total Bookings</span>
          <h2>{loading ? '...' : stats.total}</h2>
          <p>All customer bookings</p>
        </div>

        <div className="stat-card">
          <span>Pending</span>
          <h2>{loading ? '...' : stats.pending}</h2>
          <p>Awaiting your response</p>
        </div>

        <div className="stat-card">
          <span>Accepted</span>
          <h2>{loading ? '...' : stats.accepted}</h2>
          <p>Confirmed bookings</p>
        </div>

        <div className="stat-card">
          <span>Completed</span>
          <h2>{loading ? '...' : stats.completed}</h2>
          <p>Completed services</p>
        </div>

      </div>

      <div className="dashboard-content">
        <h2>Manage Your Business</h2>
        <p>Choose an action to continue.</p>

        <div className="dashboard-options">

          <Link to="/provider-services" className="dashboard-action">
            <h3>My Services</h3>
            <p>Create, update and manage the services you offer.</p>
            <span>Manage services →</span>
          </Link>

          <Link to="/provider-bookings" className="dashboard-action">
            <h3>Customer Bookings</h3>
            <p>View booking requests and manage their status.</p>
            <span>View bookings →</span>
          </Link>

          <Link to="/provider-profile" className="dashboard-action">
            <h3>My Business Profile</h3>
            <p>Manage your business information and location.</p>
            <span>View profile →</span>
          </Link>

        </div>
      </div>

      <div className="notification-section">
        <h2>Stay Updated</h2>
        <p>Enable browser notifications to receive alerts whenever customers book your services.</p>

        <button
          onClick={handleEnableNotifications}
          disabled={notificationLoading}
        >
          {notificationLoading ? 'Enabling...' : 'Enable Notifications'}
        </button>

        {notificationMessage && (
          <p className="notification-message">{notificationMessage}</p>
        )}
      </div>

    </div>
  )
}

export default ProviderDashboard
