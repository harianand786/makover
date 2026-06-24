/**
 * Admin Axios instance
 * – Reads auth token from localStorage and attaches it to every request
 * – Intercepts 401 responses and redirects to admin login
 */
import axios from 'axios'

const adminApi = axios.create({
  baseURL: '/api/admin',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  withCredentials: true, // required for Sanctum cookie-based CSRF
})

// ── Request interceptor — attach Bearer token ───────────────────
adminApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// ── Response interceptor — handle 401 Unauthorized ─────────────
adminApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear stale token and redirect to admin login
      localStorage.removeItem('admin_token')
      localStorage.removeItem('admin_user')
      window.location.href = '/admin/login'
    }
    return Promise.reject(error)
  }
)

export default adminApi
