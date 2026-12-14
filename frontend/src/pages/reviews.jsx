
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'

function Reviews() {
  const [bookings, setBookings] = useState([])
  const [reviews, setReviews] = useState([])
  const [bookingId, setBookingId] = useState('')
  const [rating, setRating] = useState('5')
  const [comment, setComment] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [bookingResponse, reviewResponse] = await Promise.all([
        api.get('bookings/my-bookings/'),
        api.get('reviews/')
      ])

      setBookings(bookingResponse.data)
      setReviews(reviewResponse.data)
      setError('')
    } catch (err) {
      console.log(err.response?.data)
      setError('Unable to load bookings and reviews.')
    } finally {
      setLoading(false)
    }
  }

  const reviewedBookingIds = reviews.map(review =>
    Number(review.booking)
  )

  const eligibleBookings = bookings.filter(booking =>
    booking.status === 'COMPLETED' &&
    !reviewedBookingIds.includes(Number(booking.id))
  )

  const averageRating = reviews.length > 0
    ? (
        reviews.reduce((total, review) => total + Number(review.rating), 0) /
        reviews.length
      ).toFixed(1)
    : '0.0'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setError('')

    if (!bookingId) {
      setError('Please select a completed booking.')
      return
    }

    setSubmitting(true)

    try {
      await api.post('reviews/create/', {
        booking: Number(bookingId),
        rating: Number(rating),
        comment: comment
      })

      setMessage('Your review was submitted successfully!')
      setBookingId('')
      setRating('5')
      setComment('')

      await fetchData()
    } catch (err) {
      console.log(err.response?.data)

      setError(
        err.response?.data?.detail ||
        JSON.stringify(err.response?.data) ||
        'Failed to submit review. Please try again.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <div className="reviews-container">Loading reviews...</div>
  }

  return (
    <div className="reviews-container reviews-page">

      <header className="reviews-header">
        <p className="tagline">YOUR EXPERIENCE MATTERS</p>
        <h1>Customer Reviews</h1>
        <p>Share your experience and help others choose reliable professionals.</p>

        <Link to="/customer-dashboard" className="back-link">
          ← Back to Dashboard
        </Link>
      </header>

      {error && <p className="error-message">{error}</p>}

      <div className="review-summary">
        <div>
          <h2>{reviews.length}</h2>
          <p>Reviews Submitted</p>
        </div>

        <div>
          <h2>{averageRating} ⭐</h2>
          <p>Average Rating</p>
        </div>

        <div>
          <h2>{eligibleBookings.length}</h2>
          <p>Bookings Awaiting Review</p>
        </div>
      </div>

      <section className="review-form-section">
        <h2>Share Your Experience</h2>
        <p>Only completed bookings can be reviewed.</p>

        {eligibleBookings.length === 0 ? (
          <div className="review-empty">
            <h3>No bookings available for review</h3>
            <p>
              Once a provider completes your booking, you can leave a review here.
            </p>
          </div>
        ) : (
          <form className="review-form" onSubmit={handleSubmit}>

            <label>Select Completed Booking</label>

            <select
              value={bookingId}
              onChange={(e) => setBookingId(e.target.value)}
              required
            >
              <option value="">Choose a booking</option>

              {eligibleBookings.map(booking => (
                <option key={booking.id} value={booking.id}>
                  Booking #{booking.id} - {
                    booking.service_name ||
                    booking.service_title ||
                    `Service ID ${booking.service}`
                  }
                </option>
              ))}
            </select>

            <label>How would you rate the service?</label>

            <select
              value={rating}
              onChange={(e) => setRating(e.target.value)}
            >
              <option value="5">5 - Excellent ⭐⭐⭐⭐⭐</option>
              <option value="4">4 - Very Good ⭐⭐⭐⭐</option>
              <option value="3">3 - Good ⭐⭐⭐</option>
              <option value="2">2 - Fair ⭐⭐</option>
              <option value="1">1 - Poor ⭐</option>
            </select>

            <label>Comment (Optional)</label>

            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Tell us about your experience..."
              rows="4"
            />

            <button type="submit" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit Review'}
            </button>
          </form>
        )}

        {message && <p className="success-message">{message}</p>}
      </section>

      <section className="all-reviews-section">
        <h2>Your Submitted Reviews</h2>
        <p>Feedback you have shared about completed services.</p>

        {reviews.length === 0 ? (
          <div className="review-empty">
            <h3>No reviews yet</h3>
            <p>Your submitted reviews will appear here.</p>
          </div>
        ) : (
          <div className="reviews-grid">
            {reviews.map(review => (
              <div className="review-card" key={review.id}>

                <div className="review-card-heading">
                  <h3>Booking #{review.booking}</h3>
                  <span className="review-date">
                    {new Date(review.created_at).toLocaleDateString()}
                  </span>
                </div>

                <div className="review-stars">
                  {'⭐'.repeat(Number(review.rating))}
                  <span>{review.rating}/5</span>
                </div>

                <p className="review-comment">
                  {review.comment || 'No comment provided.'}
                </p>

              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  )
}

export default Reviews
