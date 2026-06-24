/**
 * Admin Auth Context
 * Provides authentication state to all admin components.
 * Wrap the admin router with <AdminAuthProvider>.
 */
import { createContext, useContext } from 'react'
import { useAdminAuth } from '../hooks/useAdminAuth'

const AdminAuthContext = createContext(null)

export function AdminAuthProvider({ children }) {
  const auth = useAdminAuth()
  return (
    <AdminAuthContext.Provider value={auth}>
      {children}
    </AdminAuthContext.Provider>
  )
}

// Convenience hook — use this in any admin component
export function useAuth() {
  const ctx = useContext(AdminAuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AdminAuthProvider')
  return ctx
}
