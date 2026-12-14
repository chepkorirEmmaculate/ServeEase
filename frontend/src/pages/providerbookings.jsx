
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'

function ProviderBookings() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('ALL')
  const [updatingId, setUpdatingId] = useState(null)

  const fetchBookings = async () => {
    setLoading(true)

    try {
      const response = await api.get('bookings/provider-bookings/')
      setBookings(response.data)
      setError('')
    } catch (err) {
      console.log(err.response?.data)
      setError('Could not load customer bookings.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBookings()
  }, [])

  const updateStatus = async (bookingId, status) => {
    const action = {
      ACCEPTED: 'accept',
      REJECTED: 'reject',
      COMPLETED: 'mark as completed',
    }

    if (!window.confirm(
      `Are you sure you want to ${action[status]} this booking?`
    )) {
      return
    }

    setUpdatingId(bookingId)
    setError('')

    try {
      await api.patch(`bookings/${bookingId}/update-status/`, { status })
      await fetchBookings()
    } catch (err) {
      console.log(err.response?.data)
      setError(
        err.response?.data?.detail ||
        'Could not update booking status. Please try again.'
      )
    } finally {
      setUpdatingId(null)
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

  const countByStatus = (status) => {
    if (status === 'ALL') return bookings.length

    return bookings.filter(
      booking => booking.status === status
    ).length
  }

  const filteredBookings = selectedStatus === 'ALL'
    ? bookings
    : bookings.filter(booking => booking.status === selectedStatus)

  return (
    <div className="services-page provider-bookings-page">

      <header className="provider-bookings-header">
        <p className="tagline">MANAGE CUSTOMER REQUESTS</p>
        <h1>Customer Bookings</h1>
        <p>Review incoming requests and manage your service bookings.</p>

        <Link to="/provider-dashboard" className="back-link">
          ← Back to Dashboard
        </Link>
      </header>

      <div className="provider-booking-stats">
        <div>
          <h2>{countByStatus('ALL')}</h2>
          <p>Total Bookings</p>
        </div>

        <div>
          <h2>{countByStatus('PENDING')}</h2>
          <p>Pending</p>
        </div>

        <div>
          <h2>{countByStatus('ACCEPTED')}</h2>
          <p>Accepted</p>
        </div>

        <div>
          <h2>{countByStatus('COMPLETED')}</h2>
          <p>Completed</p>
        </div>
      </div>

      <div className="provider-booking-toolbar">
        <div>
          <label htmlFor="booking-filter">Filter bookings</label>

          <select
            id="booking-filter"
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
        </div>

        <button type="button" onClick={fetchBookings}>
          Refresh Bookings
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}

      {loading && <p>Loading bookings...</p>}

      {!loading && !error && bookings.length === 0 && (
        <div className="empty-state">
          <h3>No customer bookings yet</h3>
          <p>New customer bookings will appear here.</p>
        </div>
      )}

      {!loading && !error && bookings.length > 0 &&
        filteredBookings.length === 0 && (
          <div className="empty-state">
            <h3>No {selectedStatus.toLowerCase()} bookings</h3>
            <p>There are currently no bookings with this status.</p>
          </div>
        )}

      {!loading && !error && filteredBookings.length > 0 && (
        <div className="provider-bookings-grid">

          {filteredBookings.map(booking => (
            <div className="provider-booking-card" key={booking.id}>

              <div className="provider-booking-card-header">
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

              <div className="provider-booking-details">

                <div>
                  <h4>Service Information</h4>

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
                  <h4>Customer Details</h4>

                  <p>
                    <strong>Name:</strong>{' '}
                    {booking.customer_name || booking.customer}
                  </p>

                  <p>
                    <strong>Phone:</strong>{' '}
                    {booking.customer_phone || 'Not available'}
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
                      <strong>Customer Notes:</strong> {booking.notes}
                    </p>
                  )}
                </div>

              </div>

              {booking.status === 'PENDING' && (
                <div className="provider-booking-actions">
                  <p>This request is awaiting your response.</p>

                  <div>
                    <button
                      className="accept-booking-btn"
                      disabled={updatingId === booking.id}
                      onClick={() => updateStatus(booking.id, 'ACCEPTED')}
                    >
                      Accept
                    </button>

                    <button
                      className="reject-booking-btn"
                      disabled={updatingId === booking.id}
                      onClick={() => updateStatus(booking.id, 'REJECTED')}
                    >
                      Reject
                    </button>
                  </div>
                </div>
              )}

              {booking.status === 'ACCEPTED' && (
                <div className="provider-booking-actions">
                  <p>You have accepted this booking.</p>

                  <button
                    className="complete-booking-btn"
                    disabled={updatingId === booking.id}
                    onClick={() => updateStatus(booking.id, 'COMPLETED')}
                  >
                    Mark as Completed
                  </button>
                </div>
              )}

              {booking.status === 'COMPLETED' && (
                <p className="booking-info">
                  This service has been marked as completed.
                </p>
              )}

              {booking.status === 'REJECTED' && (
                <p className="booking-info">
                  This booking was rejected.
                </p>
              )}

              {booking.status === 'CANCELLED' && (
                <p className="booking-info">
                  This booking was cancelled by the customer.
                </p>
              )}

            </div>
          ))}

        </div>
      )}

    </div>
  )
}

export default ProviderBookings
