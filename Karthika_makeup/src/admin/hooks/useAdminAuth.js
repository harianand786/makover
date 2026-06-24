/**
 * useAdminAuth — global auth state hook
 * Reads/writes admin_token and admin_user from localStorage.
 * All admin components that need user info use this hook.
 */
import { useCallback, useEffect, useState } from 'react'
import { login as loginApi, logout as logoutApi } from '../services/authService'

export function useAdminAuth() {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('admin_user')
      return stored ? JSON.parse(stored) : null
    } catch {
      return null
    }
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const isAuthenticated = Boolean(user && localStorage.getItem('admin_token'))

  // Login action
  const login = useCallback(async (email, password) => {
    setLoading(true)
    setError(null)
    try {
      const data = await loginApi(email, password)
      localStorage.setItem('admin_token', data.token)
      localStorage.setItem('admin_user', JSON.stringify(data.user))
      setUser(data.user)
      return true
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Check your credentials.')
      return false
    } finally {
      setLoading(false)
    }
  }, [])

  // Logout action
  const logout = useCallback(async () => {
    try { await logoutApi() } catch { /* ignore API errors on logout */ }
    localStorage.removeItem('admin_token')
    localStorage.removeItem('admin_user')
    setUser(null)
  }, [])

  return { user, isAuthenticated, loading, error, login, logout }
}
