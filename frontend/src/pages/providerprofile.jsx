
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

function ProviderProfile() {
  const [profile, setProfile] = useState({
    business_name: '',
    description: '',
    location: '',
    county: '',
    town: ''
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const response = await api.get('accounts/provider-profile/me/')

      setProfile({
        business_name: response.data.business_name || '',
        description: response.data.description || '',
        location: response.data.location || '',
        county: response.data.county || '',
        town: response.data.town || ''
      })
    } catch (err) {
      console.log(err.response?.data)
      setError('Unable to load your business profile.')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setError('')
    setSaving(true)

    try {
      await api.patch('accounts/provider-profile/update/', profile)
      setMessage('Business profile updated successfully!')
    } catch (err) {
      console.log(err.response?.data)

      setError(
        err.response?.data?.detail ||
        JSON.stringify(err.response?.data) ||
        'Failed to update business profile.'
      )
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="profile-container">
        <p>Loading business profile...</p>
      </div>
    )
  }

  return (
    <div className="profile-container provider-profile-page">

      <header className="provider-profile-header">
        <p className="tagline">YOUR BUSINESS INFORMATION</p>
        <h1>My Business Profile</h1>
        <p>
          Keep your business details up to date so customers can find and
          contact you.
        </p>

        <Link to="/provider-dashboard" className="back-link">
          ← Back to Dashboard
        </Link>
      </header>

      <section className="provider-profile-form-section">

        <div className="provider-profile-heading">
          <h2>Business Details</h2>
          <p>Update the information displayed to customers.</p>
        </div>

        <form onSubmit={handleSubmit} className="provider-profile-form">

          <label>Business Name</label>
          <input
            type="text"
            name="business_name"
            placeholder="Enter your business name"
            value={profile.business_name}
            onChange={handleChange}
            required
          />

          <label>Business Description</label>
          <textarea
            name="description"
            placeholder="Describe your business and the services you provide..."
            value={profile.description}
            onChange={handleChange}
            rows="5"
            required
          />

          <div className="profile-location-heading">
            <h3>Business Location</h3>
            <p>Help customers find service providers in their area.</p>
          </div>

          <label>County</label>
          <select
            name="county"
            value={profile.county}
            onChange={handleChange}
            required
          >
            <option value="">Select your county</option>

            {counties.map(county => (
              <option key={county} value={county}>
                {county}
              </option>
            ))}
          </select>

          <label>Town</label>
          <input
            type="text"
            name="town"
            placeholder="e.g. Eldoret"
            value={profile.town}
            onChange={handleChange}
            required
          />

          <label>Specific Business Location</label>
          <input
            type="text"
            name="location"
            placeholder="e.g. CBD, Uganda Road"
            value={profile.location}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={saving}>
            {saving ? 'Saving Changes...' : 'Update Business Profile'}
          </button>

        </form>

        {message && (
          <p className="success-message">{message}</p>
        )}

        {error && (
          <p className="error-message">{error}</p>
        )}

      </section>
    </div>
  )
}

export default ProviderProfile
