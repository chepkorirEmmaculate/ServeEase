
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'

function MyBookings() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('ALL')

  const fetchBookings = async () => {
    setLoading(true)

    try {
      const response = await api.get('bookings/my-bookings/')
      setBookings(response.data)
      setError('')
    } catch (err) {
      console.log(err.response?.data)
      setError('Could not load your bookings.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBookings()
  }, [])

  const cancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return

    try {
      await api.patch(`bookings/${bookingId}/cancel/`)
      await fetchBookings()
    } catch (err) {
      console.log(err.response?.data)
      alert(JSON.stringify(err.response?.data || 'Cancellation failed.'))
    }
  }

  const formatDate = (date) => {
    if (!date) return 'Not specified'

    const parsedDate = new Date(date)

    return isNaN(parsedDate.getTime())
      ? date
      : parsedDate.toLocaleString()
  }

  const statusLabel = (status) => {
    const labels = {
      PENDING: 'Pending',
      ACCEPTED: 'Accepted',
      REJECTED: 'Rejected',
      COMPLETED: 'Completed',
      CANCELLED: 'Cancelled',
    }

    return labels[status] || status
  }

  const filteredBookings = selectedStatus === 'ALL'
    ? bookings
    : bookings.filter(booking => booking.status === selectedStatus)

  const countByStatus = (status) => {
    if (status === 'ALL') return bookings.length

    return bookings.filter(
      booking => booking.status === status
    ).length
  }

  return (
    <div className="services-page my-bookings-page">

      <header className="services-header">
        <p className="tagline">YOUR SERVICE ACTIVITY</p>
        <h1>My Bookings</h1>
        <p>Keep track of your service requests and their progress.</p>

        <Link to="/customer-dashboard" className="back-link">
          ← Back to Dashboard
        </Link>
      </header>

      <div className="bookings-summary">
        <div>
          <h3>{bookings.length}</h3>
          <p>Total Bookings</p>
        </div>

        <div>
          <h3>{countByStatus('PENDING')}</h3>
          <p>Pending</p>
        </div>

        <div>
          <h3>{countByStatus('ACCEPTED')}</h3>
          <p>Accepted</p>
        </div>

        <div>
          <h3>{countByStatus('COMPLETED')}</h3>
          <p>Completed</p>
        </div>
      </div>

      <div className="booking-filter">
        <label htmlFor="booking-status">Filter bookings:</label>

        <select
          id="booking-status"
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
        >
          <option value="ALL">All Bookings</option>
          <option value="PENDING">Pending</option>
          <option value="ACCEPTED">Accepted</option>
          <option value="REJECTED">Rejected</option>
          <option value="COMPLETED">Completed</option>
          <option value="CANCELLED">Cancelled</option>
        </select>

        <button type="button" onClick={fetchBookings}>
          Refresh Bookings
        </button>
      </div>

      {loading && <p>Loading bookings...</p>}

      {error && (
        <div className="error-message">
          <p>{error}</p>
          <button onClick={fetchBookings}>Try Again</button>
        </div>
      )}

      {!loading && !error && bookings.length === 0 && (
        <div className="empty-state">
          <h3>No bookings yet</h3>
          <p>You have not made any service bookings.</p>
          <Link to="/services">Explore Services</Link>
        </div>
      )}

      {!loading && !error && bookings.length > 0 &&
        filteredBookings.length === 0 && (
          <div className="empty-state">
            <h3>No {selectedStatus.toLowerCase()} bookings</h3>
            <p>There are no bookings with this status.</p>
          </div>
        )}

      {!loading && !error && filteredBookings.length > 0 && (
        <div className="my-bookings-grid">

          {filteredBookings.map((booking) => (
            <div className="my-booking-card" key={booking.id}>

              <div className="my-booking-heading">
                <div>
                  <span className="booking-reference">
                    BOOKING #{booking.id}
                  </span>

                  <h3>
                    {booking.service_name || `Service #${booking.service}`}
                  </h3>
                </div>

                <span className={`status-badge status-${booking.status?.toLowerCase()}`}>
                  {statusLabel(booking.status)}
                </span>
              </div>

              <div className="my-booking-details">

                <div>
                  <h4>Service Details</h4>

                  {booking.service_description && (
                    <p>{booking.service_description}</p>
                  )}

                  {booking.service_price != null && (
                    <p>
                      <strong>Price:</strong> KSh{' '}
                      {Number(booking.service_price).toLocaleString()}
                    </p>
                  )}
                </div>

                <div>
                  <h4>Service Provider</h4>

                  <p>
                    <strong>Name:</strong>{' '}
                    {booking.provider_personal_name || 'Not available'}
                  </p>

                  <p>
                    <strong>Business:</strong>{' '}
                    {booking.provider_name || 'Not available'}
                  </p>

                  <p>
                    <strong>Contact:</strong>{' '}
                    {booking.provider_phone || 'Not available'}
                  </p>
                </div>

                <div>
                  <h4>Booking Information</h4>

                  <p>
                    <strong>Date & Time:</strong>{' '}
                    {formatDate(booking.scheduled_date)}
                  </p>

                  <p>
                    <strong>Service Location:</strong>{' '}
                    {booking.location || 'Not specified'}
                  </p>

                  {booking.notes && (
                    <p>
                      <strong>Additional Notes:</strong> {booking.notes}
                    </p>
                  )}
                </div>

              </div>

              {booking.status === 'PENDING' && (
                <div className="booking-card-footer">
                  <p>Your booking is awaiting provider confirmation.</p>

                  <button
                    className="cancel-booking-btn"
                    onClick={() => cancelBooking(booking.id)}
                  >
                    Cancel Booking
                  </button>
                </div>
              )}

              {booking.status === 'ACCEPTED' && (
                <p className="booking-info">
                  Your booking has been confirmed by the provider.
                </p>
              )}

              {booking.status === 'COMPLETED' && (
                <p className="booking-info">
                  This service has been completed.
                </p>
              )}

              {booking.status === 'REJECTED' && (
                <p className="booking-info">
                  This booking was declined by the provider.
                </p>
              )}

              {booking.status === 'CANCELLED' && (
                <p className="booking-info">
                  This booking has been cancelled.
                </p>
              )}

            </div>
          ))}

        </div>
      )}

    </div>
  )
}

export default MyBookings
