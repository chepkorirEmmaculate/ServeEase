
import { useState } from 'react'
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

function Register() {
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    phone_number: '',
    role: 'CUSTOMER',
    county: '',
    town: '',
    business_name: '',
    description: ''
  })

  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setLoading(true)

    try {
      const registrationData = {
        username: form.username,
        email: form.email,
        password: form.password,
        phone_number: form.phone_number,
        role: form.role,
        county: form.county,
        town: form.town
      }

      await api.post('accounts/register/', registrationData)

      if (form.role === 'PROVIDER') {
        const loginResponse = await api.post('token/', {
          username: form.username,
          password: form.password
        })

        localStorage.setItem('access_token', loginResponse.data.access)
        localStorage.setItem('refresh_token', loginResponse.data.refresh)

        await api.post('accounts/provider-profile/', {
          business_name: form.business_name,
          description: form.description,
          county: form.county,
          town: form.town,
          location: `${form.town}, ${form.county}`
        })
      }

      setMessage('Registration successful! You can now log in.')

    } catch (error) {
      const data = error.response?.data

      setMessage(
        data ? JSON.stringify(data) : 'Registration failed. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Create Your ServeEase Account</h2>

        <input
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email address"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <input
          name="phone_number"
          placeholder="Phone number"
          value={form.phone_number}
          onChange={handleChange}
        />

        <select name="role" value={form.role} onChange={handleChange}>
          <option value="CUSTOMER">Customer</option>
          <option value="PROVIDER">Service Provider</option>
        </select>

        <h3>Your Location</h3>

        <select
          name="county"
          value={form.county}
          onChange={handleChange}
          required
        >
          <option value="">Select your county</option>
          {counties.map(county => (
            <option key={county} value={county}>{county}</option>
          ))}
        </select>

        <input
          name="town"
          placeholder="Enter your town"
          value={form.town}
          onChange={handleChange}
          required
        />

        {form.role === 'PROVIDER' && (
          <>
            <h3>Business Information</h3>

            <input
              name="business_name"
              placeholder="Business name"
              value={form.business_name}
              onChange={handleChange}
              required
            />

            <textarea
              name="description"
              placeholder="Describe your services"
              value={form.description}
              onChange={handleChange}
              required
            />
          </>
        )}

        <button type="submit" disabled={loading}>
          {loading ? 'Creating account...' : 'Register'}
        </button>

        {message && <p>{message}</p>}
      </form>
    </div>
  )
}

export default Register
