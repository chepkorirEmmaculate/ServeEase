
import axios from 'axios'

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api/',
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use(
  (config) => {
    // Public endpoints should not receive an old access token
    const publicEndpoints = [
      'accounts/register/',
      'token/',
      'token/refresh/',
    ]

    const endpoint = config.url || ''

    const isPublicEndpoint = publicEndpoints.some(
      (url) => endpoint.includes(url)
    )

    if (!isPublicEndpoint) {
      const token = localStorage.getItem('access_token')

      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
    }

    return config
  },
  (error) => Promise.reject(error)
)

export default api
