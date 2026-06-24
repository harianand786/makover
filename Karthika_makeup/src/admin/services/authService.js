/**
 * Auth service — wraps all authentication API calls
 */
import adminApi from './adminApi'
import axios from 'axios'

// Login — sends credentials, returns user + token
export async function login(email, password) {
  // First get CSRF cookie (required by Sanctum)
  await axios.get('/sanctum/csrf-cookie', { withCredentials: true })

  const { data } = await axios.post(
    '/api/admin/login',
    { email, password },
    {
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      withCredentials: true,
    }
  )
  return data // { token, user }
}

// Logout — invalidates token on server
export async function logout() {
  return adminApi.post('/logout')
}

// Get current authenticated user
export async function getMe() {
  const { data } = await adminApi.get('/me')
  return data
}
