
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'

const counties = [
  'Mombasa', 'Kwale', 'Kilifi', 'Tana River', 'Lamu',
  'Taita Taveta', 'Garissa', 'Wajir', 'Mandera', 'Marsabit',
  'Isiolo', 'Meru', 'Tharaka Nithi', 'Embu', 'Kitui',
  'Machakos', 'Makueni', 'Nyandarua', 'Nyeri', 'Kirinyaga',
  "Murang'a", 'Kiambu', 'Turkana', 'West Pokot', 'Samburu',
  'Trans Nzoia', 'Uasin Gishu', 'Elgeyo Marakwet', 'Nandi',
  'Baringo', 'Laikipia', 'Nakuru', 'Narok', 'Kajiado',
  'Kericho', 'Bomet', 'Kakamega', 'Vihiga', 'Bungoma',
  'Busia', 'Siaya', 'Kisumu', 'Homa Bay', 'Migori',
  'Kisii', 'Nyamira', 'Nairobi'
]

// Different photographs for specific services
const serviceImages = {
  'bathroom pipe repair':
    'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=800',

  'tap repair':
    'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800',

  'plumbing':
    'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=800',

  'haircut':
    'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800',

  'barber':
    'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800',

  'beauty':
    'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800',

  'salon':
    'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800',

  'cleaning':
    'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800',

  'electrical':
    'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800',

  'painting':
    'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800',

  'carpentry':
    'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800',

  'furniture':
    'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800',

  'catering':
    'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800',

  'laundry':
    'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?w=800',

  'appliance':
    'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=800',

  'gardening':
    'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800',

  'moving':
    'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?w=800',

  'photography':
    'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800'
}

const fallbackImages = [
  'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800',
  'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800',
  'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800',
  'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800'
]

function Services() {
  const [services, setServices] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [selectedService, setSelectedService] = useState(null)

  const [filters, setFilters] = useState({
    county: '',
    town: ''
  })

  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const [booking, setBooking] = useState({
    date: '',
    time: '',
    location: '',
    notes: ''
  })

  useEffect(() => {
    fetchCategories()
    fetchServices()
  }, [])

  const fetchCategories = async () => {
    try {
      const response = await api.get('services/categories/')
      setCategories(response.data)
    } catch (err) {
      console.log('Could not load categories')
    }
  }

  const fetchServices = async (selectedFilters = filters) => {
    setLoading(true)
    setError('')

    try {
      const params = {}

      if (selectedFilters.county) {
        params.county = selectedFilters.county
      }

      if (selectedFilters.town.trim()) {
        params.town = selectedFilters.town.trim()
      }

      const response = await api.get('services/', { params })
      setServices(response.data)
    } catch (err) {
      console.log('Services error:', err.response?.data)
      setError('Could not load services. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const getCategoryName = (categoryId) => {
    const category = categories.find(
      item => Number(item.id) === Number(categoryId)
    )

    return category ? category.name : `Category ${categoryId}`
  }

  const getServiceImage = (service, index) => {
    // Use a provider-uploaded image if available
    if (service.image) {
      return service.image
    }

    const title = (service.title || '').toLowerCase()
    const description = (service.description || '').toLowerCase()
    const category = getCategoryName(service.category).toLowerCase()

    const text = `${title} ${description} ${category}`

    // Check more specific services before general categories
    const imageMatch = Object.entries(serviceImages).find(
      ([keyword]) => text.includes(keyword)
    )

    if (imageMatch) {
      return imageMatch[1]
    }

    // Use different fallback photographs for different services
    return fallbackImages[index % fallbackImages.length]
  }

  const getProviderName = (service) => {
    return (
      service.provider_business_name ||
      service.business_name ||
      service.provider_name ||
      service.provider?.business_name ||
      'Local Service Provider'
    )
  }

  const getProviderLocation = (service) => {
    const county =
      service.provider_county ||
      service.county ||
      service.provider?.county

    const town =
      service.provider_town ||
      service.town ||
      service.provider?.town

    return [town, county].filter(Boolean).join(', ')
  }

  const filteredServices = services.filter(service => {
    const title = (service.title || '').toLowerCase()
    const description = (service.description || '').toLowerCase()

    const matchesSearch =
      title.includes(search.toLowerCase()) ||
      description.includes(search.toLowerCase())

    const matchesCategory =
      !selectedCategory ||
      Number(service.category) === Number(selectedCategory)

    return matchesSearch && matchesCategory
  })

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    })
  }

  const handleBookingChange = (e) => {
    setBooking({
      ...booking,
      [e.target.name]: e.target.value
    })
  }

  const handleBooking = async (e) => {
    e.preventDefault()
    setError('')
    setMessage('')
    setSubmitting(true)

    try {
      const scheduledDate = new Date(
        `${booking.date}T${booking.time}`
      ).toISOString()

      await api.post('bookings/create/', {
        service: selectedService.id,
        scheduled_date: scheduledDate,
        location: booking.location,
        notes: booking.notes
      })

      setMessage('Your booking has been submitted successfully!')
      setSelectedService(null)

      setBooking({
        date: '',
        time: '',
        location: '',
        notes: ''
      })

    } catch (err) {
      console.log('Booking error:', err.response?.data)

      setError(
        err.response?.data?.detail ||
        JSON.stringify(err.response?.data) ||
        'Booking failed. Please try again.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  const clearFilters = () => {
    const emptyFilters = { county: '', town: '' }

    setFilters(emptyFilters)
    setSearch('')
    setSelectedCategory('')
    fetchServices(emptyFilters)
  }

  return (
    <div className="services-page redesigned-services-page">

      <header className="services-header redesigned-services-header">
        <p className="tagline">YOUR LOCAL SERVICE MARKETPLACE</p>
        <h1>Find the Help You Need</h1>
        <p>
          Discover skilled professionals, compare services and book
          conveniently with ServeEase.
        </p>

        <Link to="/customer-dashboard" className="back-link">
          ← Back to Dashboard
        </Link>
      </header>

      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}

      <section className="location-filter redesigned-filter">
        <div>
          <p className="tagline">SEARCH BY LOCATION</p>
          <h2>Find Services Near You</h2>
          <p>Choose your county and town to find nearby professionals.</p>
        </div>

        <div className="filter-controls">
          <select
            name="county"
            value={filters.county}
            onChange={handleFilterChange}
          >
            <option value="">All counties</option>
            {counties.map(county => (
              <option key={county} value={county}>{county}</option>
            ))}
          </select>

          <input
            type="text"
            name="town"
            placeholder="Enter town (optional)"
            value={filters.town}
            onChange={handleFilterChange}
          />

          <button type="button" onClick={() => fetchServices()}>
            Find Services
          </button>

          <button
            type="button"
            className="clear-filter-btn"
            onClick={clearFilters}
          >
            Clear
          </button>
        </div>
      </section>

      <section className="service-search redesigned-search">
        <div>
          <p className="tagline">EXPLORE OUR MARKETPLACE</p>
          <h2>Available Services</h2>
        </div>

        <div className="search-controls">
          <input
            type="text"
            placeholder="Search for a service..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
      </section>

      {!loading && (
        <p className="service-count">
          Showing <strong>{filteredServices.length}</strong> service(s)
        </p>
      )}

      {loading && (
        <div className="services-loading">
          <p>Finding services for you...</p>
        </div>
      )}

      {!loading && filteredServices.length === 0 && (
        <div className="empty-state">
          <h3>No services found</h3>
          <p>Try a different search, category or location.</p>
          <button onClick={clearFilters}>Clear Filters</button>
        </div>
      )}

      <div className="service-list-grid redesigned-service-list">
        {filteredServices.map((service, index) => (
          <div
            className="service-list-card redesigned-service-card"
            key={service.id}
          >

            <div className="marketplace-service-image">
              <img
                src={getServiceImage(service, index)}
                alt={service.title}
                loading="lazy"
              />

              <span className={
                service.is_available ? 'available-label' : 'unavailable-label'
              }>
                {service.is_available ? 'Available' : 'Unavailable'}
              </span>
            </div>

            <div className="marketplace-service-content">
              <span className="service-category">
                {getCategoryName(service.category)}
              </span>

              <h2>{service.title}</h2>

              <p className="service-description">
                {service.description || 'Professional service available through ServeEase.'}
              </p>

              <div className="marketplace-provider">
                <span className="provider-avatar">♙</span>
                <div>
                  <strong>{getProviderName(service)}</strong>
                  {getProviderLocation(service) && (
                    <small>{getProviderLocation(service)}</small>
                  )}
                </div>
              </div>

              <div className="marketplace-card-footer">
                <div className="service-price">
                  <small>Starting from</small>
                  <strong>KSh {Number(service.price).toLocaleString()}</strong>
                </div>

                <button
                  className="book-service-btn"
                  disabled={!service.is_available}
                  onClick={() => {
                    setSelectedService(service)
                    setError('')
                    setMessage('')
                  }}
                >
                  Book Now →
                </button>
              </div>

              {selectedService?.id === service.id && (
                <div className="booking-panel">
                  <h3>Book {service.title}</h3>

                  <form onSubmit={handleBooking}>
                    <label>Booking Date</label>
                    <input
                      type="date"
                      name="date"
                      min={new Date().toLocaleDateString('en-CA')}
                      value={booking.date}
                      onChange={handleBookingChange}
                      required
                    />

                    <label>Booking Time</label>
                    <input
                      type="time"
                      name="time"
                      value={booking.time}
                      onChange={handleBookingChange}
                      required
                    />

                    <label>Service Location</label>
                    <input
                      type="text"
                      name="location"
                      placeholder="Where is the service needed?"
                      value={booking.location}
                      onChange={handleBookingChange}
                      required
                    />

                    <label>Additional Notes (Optional)</label>
                    <textarea
                      name="notes"
                      placeholder="Any additional information..."
                      value={booking.notes}
                      onChange={handleBookingChange}
                    />

                    <button type="submit" disabled={submitting}>
                      {submitting ? 'Submitting...' : 'Confirm Booking'}
                    </button>

                    <button
                      type="button"
                      className="cancel-booking-btn"
                      onClick={() => setSelectedService(null)}
                    >
                      Cancel
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <section className="services-bottom-cta">
        <h2>Are You a Service Provider?</h2>
        <p>
          Join ServeEase and connect with customers looking for your services.
        </p>
        <Link to="/register">Join ServeEase →</Link>
      </section>

    </div>
  )
}

export default Services
