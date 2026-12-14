
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'

function ProviderServices() {
  const [services, setServices] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [editingId, setEditingId] = useState(null)

  const [form, setForm] = useState({
    title: '',
    description: '',
    price: '',
    category: '',
    is_available: true,
  })

  const fetchData = async () => {
    try {
      const [serviceResponse, categoryResponse] = await Promise.all([
        api.get('services/'),
        api.get('services/categories/'),
      ])

      setServices(serviceResponse.data)
      setCategories(categoryResponse.data)
    } catch (err) {
      console.log(err.response?.data)
      setError('Could not load services. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const resetForm = () => {
    setForm({
      title: '',
      description: '',
      price: '',
      category: '',
      is_available: true,
    })
    setEditingId(null)
  }

  const handleChange = (e) => {
    const { name, value } = e.target

    setForm({
      ...form,
      [name]: name === 'is_available' ? value === 'true' : value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setError('')
    setSubmitting(true)

    try {
      if (editingId) {
        await api.patch(`services/${editingId}/update/`, form)
        setMessage('Service updated successfully!')
      } else {
        await api.post('services/create/', form)
        setMessage('Service added successfully!')
      }

      resetForm()
      setLoading(true)
      await fetchData()

    } catch (err) {
      console.log(err.response?.data)

      setError(
        JSON.stringify(err.response?.data || 'Operation failed.')
      )
    } finally {
      setSubmitting(false)
    }
  }

  const editService = (service) => {
    setForm({
      title: service.title,
      description: service.description,
      price: service.price,
      category: service.category,
      is_available: service.is_available,
    })

    setEditingId(service.id)
    setMessage('')
    setError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const deleteService = async (serviceId) => {
    if (!window.confirm('Are you sure you want to delete this service?')) return

    setMessage('')
    setError('')

    try {
      await api.delete(`services/${serviceId}/delete/`)
      setMessage('Service deleted successfully!')

      if (editingId === serviceId) {
        resetForm()
      }

      setLoading(true)
      await fetchData()

    } catch (err) {
      console.log(err.response?.data)
      setError('Could not delete service. Please try again.')
    }
  }

  const getCategoryName = (categoryId) => {
    const category = categories.find(
      item => Number(item.id) === Number(categoryId)
    )

    return category ? category.name : 'Uncategorized'
  }

  const availableCount = services.filter(
    service => service.is_available
  ).length

  const unavailableCount = services.length - availableCount

  return (
    <div className="services-page provider-services-page">

      <header className="provider-services-header">
        <p className="tagline">MANAGE YOUR BUSINESS</p>
        <h1>My Services</h1>
        <p>
          Add, update and manage the services you offer to customers.
        </p>

        <Link to="/provider-dashboard" className="back-link">
          ← Back to Dashboard
        </Link>
      </header>

      <div className="provider-service-stats">
        <div>
          <h2>{services.length}</h2>
          <p>Total Services</p>
        </div>

        <div>
          <h2>{availableCount}</h2>
          <p>Available</p>
        </div>

        <div>
          <h2>{unavailableCount}</h2>
          <p>Unavailable</p>
        </div>
      </div>

      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}

      <section className="provider-service-form-section">

        <div className="provider-section-heading">
          <h2>{editingId ? 'Edit Service' : 'Add a New Service'}</h2>
          <p>
            Provide accurate information so customers know what you offer.
          </p>
        </div>

        <form className="provider-service-form" onSubmit={handleSubmit}>

          <label>Service Title</label>
          <input
            name="title"
            placeholder="e.g. Haircut and Grooming"
            value={form.title}
            onChange={handleChange}
            required
          />

          <label>Service Description</label>
          <textarea
            name="description"
            placeholder="Describe the service you provide..."
            value={form.description}
            onChange={handleChange}
            rows="4"
            required
          />

          <label>Price (KSh)</label>
          <input
            name="price"
            type="number"
            min="0"
            step="0.01"
            placeholder="Enter service price"
            value={form.price}
            onChange={handleChange}
            required
          />

          <label>Service Category</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            required
          >
            <option value="">Select category</option>

            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>

          <label>Service Availability</label>
          <select
            name="is_available"
            value={String(form.is_available)}
            onChange={handleChange}
          >
            <option value="true">Available</option>
            <option value="false">Unavailable</option>
          </select>

          <div className="provider-form-actions">
            <button type="submit" disabled={submitting}>
              {submitting
                ? 'Saving...'
                : editingId
                  ? 'Update Service'
                  : 'Add Service'}
            </button>

            {editingId && (
              <button
                type="button"
                className="cancel-booking-btn"
                onClick={resetForm}
              >
                Cancel Editing
              </button>
            )}
          </div>

        </form>
      </section>

      <section className="provider-listed-services">

        <div className="provider-section-heading">
          <h2>My Listed Services</h2>
          <p>Manage the services currently listed under your business.</p>
        </div>

        {loading && <p>Loading services...</p>}

        {!loading && services.length === 0 && (
          <div className="empty-state">
            <h3>No services added yet</h3>
            <p>Use the form above to add your first service.</p>
          </div>
        )}

        {!loading && services.length > 0 && (
          <div className="provider-services-grid">

            {services.map(service => (
              <div className="provider-service-card" key={service.id}>

                <div className="provider-service-card-top">
                  <span className="service-category">
                    {getCategoryName(service.category)}
                  </span>

                  <span className={
                    service.is_available
                      ? 'available-label'
                      : 'unavailable-label'
                  }>
                    {service.is_available ? 'Available' : 'Unavailable'}
                  </span>
                </div>

                <h3>{service.title}</h3>

                <p className="provider-service-description">
                  {service.description}
                </p>

                <div className="provider-service-price">
                  KSh {Number(service.price).toLocaleString()}
                </div>

                <div className="provider-service-actions">
                  <button
                    type="button"
                    onClick={() => editService(service)}
                  >
                    Edit Service
                  </button>

                  <button
                    type="button"
                    className="delete-service-btn"
                    onClick={() => deleteService(service.id)}
                  >
                    Delete
                  </button>
                </div>

              </div>
            ))}

          </div>
        )}
      </section>

    </div>
  )
}

export default ProviderServices
