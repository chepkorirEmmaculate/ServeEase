
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api/axios'

function Login() {
  const [form, setForm] = useState({
    username: '',
    password: '',
  })

  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      // Step 1: Authenticate user
      const response = await api.post('token/', {
        username: form.username.trim(),
        password: form.password,
      })

      localStorage.setItem('access_token', response.data.access)
      localStorage.setItem('refresh_token', response.data.refresh)

      // Step 2: Retrieve user details
      try {
        const userResponse = await api.get('accounts/me/')
        const user = userResponse.data

        if (user.role === 'PROVIDER') {
          navigate('/provider-dashboard')
        } else {
          navigate('/customer-dashboard')
        }

      } catch (error) {
        console.log('User details error:', error.response?.data)
        setMessage(
          'Login successful, but could not retrieve your account details.'
        )
      }

    } catch (error) {
      console.log('Login error:', error.response?.data)
      setMessage(error.response?.data?.detail || 'Login failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Welcome Back!</h2>
        <p>Log in to your ServeEase account.</p>

        <input
          type="text"
          placeholder="Username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>

        {message && <p className="error-message">{message}</p>}

        <p>
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </form>
    </div>
  )
}

export default Login
