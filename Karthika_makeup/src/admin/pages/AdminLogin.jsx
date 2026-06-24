/**
 * Admin Login Page
 * – Clean luxury-minimal form
 * – Submits to Laravel Sanctum /api/admin/login
 * – Stores token + user in localStorage
 * – Redirects to /admin on success
 */
import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../store/AdminAuthContext'

export default function AdminLogin() {
  const { isAuthenticated, login, loading, error } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)

  // Already logged in — redirect to dashboard
  if (isAuthenticated) return <Navigate to="/admin" replace />

  const handleSubmit = async (e) => {
    e.preventDefault()
    const ok = await login(email, password)
    if (ok) navigate('/admin')
  }

  return (
    <div className="min-h-screen bg-admin-bg flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
        className="w-full max-w-[400px]"
      >
        {/* Brand mark */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded bg-admin-primary mb-4">
            <span className="font-serif italic text-white text-xl">K</span>
          </div>
          <h1 className="font-serif text-[28px] text-admin-text leading-tight">Admin Portal</h1>
          <p className="font-sans text-[12px] text-admin-text-light mt-1">Karthika Bridal Studio</p>
        </div>

        {/* Card */}
        <div className="bg-admin-surface border border-admin-border rounded-lg p-8 shadow-admin-md">
          <h2 className="font-sans text-[14px] font-semibold text-admin-text mb-6">Sign in to continue</h2>

          {error && (
            <div className="mb-4 px-3 py-2.5 bg-red-50 border border-red-200 rounded text-[12px] font-sans text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label htmlFor="admin-email" className="block font-sans text-[11px] font-medium text-admin-text-mid uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@karthikamakeup.com"
                className="w-full bg-admin-bg border border-admin-border rounded px-3 py-2.5 font-sans text-[13px] text-admin-text placeholder:text-admin-text-light focus:outline-none focus:border-admin-primary focus:ring-1 focus:ring-admin-primary/20 transition-colors"
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="admin-password" className="block font-sans text-[11px] font-medium text-admin-text-mid uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPw ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-admin-bg border border-admin-border rounded px-3 py-2.5 pr-10 font-sans text-[13px] text-admin-text placeholder:text-admin-text-light focus:outline-none focus:border-admin-primary focus:ring-1 focus:ring-admin-primary/20 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-admin-text-light hover:text-admin-text"
                  aria-label={showPw ? 'Hide password' : 'Show password'}
                >
                  {showPw ? (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24M1 1l22 22" />
                    </svg>
                  ) : (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-admin-primary hover:bg-admin-primary-hover text-white font-sans text-[13px] font-medium py-2.5 rounded transition-colors duration-150 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                  </svg>
                  Signing in…
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>
        </div>

        <p className="text-center font-sans text-[11px] text-admin-text-light mt-6">
          © {new Date().getFullYear()} Karthika Bridal Studio
        </p>
      </motion.div>
    </div>
  )
}
