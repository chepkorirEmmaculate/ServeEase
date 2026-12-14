
import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api/axios'
import { enableNotifications } from '../notifications.js'

function CustomerDashboard() {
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
        const response = await api.get('bookings/my-bookings/')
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
      setNotificationMessage(error.message || 'Could not enable notifications.')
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
    <div className="dashboard customer-dashboard">

      <div className="dashboard-header">
        <div>
          <p className="dashboard-subtitle">CUSTOMER PORTAL</p>
          <h1>Welcome to ServeEase!</h1>
          <p>Manage your bookings and discover trusted local services.</p>
        </div>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>

      <div className="stats-grid">

        <div className="stat-card">
          <span>Total Bookings</span>
          <h2>{loading ? '...' : stats.total}</h2>
          <p>All your bookings</p>
        </div>

        <div className="stat-card">
          <span>Pending</span>
          <h2>{loading ? '...' : stats.pending}</h2>
          <p>Awaiting confirmation</p>
        </div>

        <div className="stat-card">
          <span>Accepted</span>
          <h2>{loading ? '...' : stats.accepted}</h2>
          <p>Confirmed bookings</p>
        </div>

        <div className="stat-card">
          <span>Completed</span>
          <h2>{loading ? '...' : stats.completed}</h2>
          <p>Successfully completed</p>
        </div>

      </div>

      <div className="dashboard-content">
        <h2>Quick Actions</h2>
        <p>What would you like to do today?</p>

        <div className="dashboard-options">
          <Link to="/services" className="dashboard-action">
            <h3>Browse Services</h3>
            <p>Discover services available near you.</p>
            <span>Explore services →</span>
          </Link>

          <Link to="/my-bookings" className="dashboard-action">
            <h3>My Bookings</h3>
            <p>View and manage your service bookings.</p>
            <span>View bookings →</span>
          </Link>

          <Link to="/reviews" className="dashboard-action">
            <h3>My Reviews</h3>
            <p>Share feedback on completed services.</p>
            <span>View reviews →</span>
          </Link>
        </div>
      </div>

      <div className="notification-section">
        <h2>Stay Updated</h2>
        <p>Enable browser notifications to receive updates about your bookings.</p>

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

export default CustomerDashboard
