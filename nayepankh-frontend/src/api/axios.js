import axios from 'axios'
import { STORAGE_KEY } from '../context/AuthContext.jsx'

const api = axios.create({
  baseURL: 'http://localhost:8080/api/v1',
})

// Attach the stored Basic-auth token to every request, unless the
// caller already supplied an Authorization header (e.g. during login
// verification, where credentials are being checked for the first time).
api.interceptors.request.use((config) => {
  if (!config.headers.Authorization) {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const { token } = JSON.parse(stored)
      config.headers.Authorization = `Basic ${token}`
    }
  }
  return config
})

// If the server rejects credentials, clear the stored session so the
// user is sent back to the login screen.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem(STORAGE_KEY)
    }
    return Promise.reject(error)
  },
)

export default api
