/**
 * AdminTopbar — sticky top navigation bar
 * Shows breadcrumb, search, notifications, and user menu
 */
import { useLocation, Link } from 'react-router-dom'
import { useAuth } from '../store/AdminAuthContext'
import { useNavigate } from 'react-router-dom'

// Build breadcrumb from pathname
function useBreadcrumb() {
  const { pathname } = useLocation()
  const parts = pathname.split('/').filter(Boolean) // ['admin', 'inquiries', '5']
  const crumbs = parts.map((part, i) => ({
    label: part.charAt(0).toUpperCase() + part.slice(1).replace(/-/g, ' '),
    to: '/' + parts.slice(0, i + 1).join('/'),
  }))
  return crumbs
}

export default function AdminTopbar({ sidebarWidth }) {
  const crumbs = useBreadcrumb()
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/admin/login')
  }

  return (
    <header
      className="fixed top-0 right-0 z-30 bg-admin-surface border-b border-admin-border flex items-center gap-4 px-6 h-16 transition-all duration-200"
      style={{ left: sidebarWidth }}
    >
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 font-sans text-[12px] flex-1">
        {crumbs.map((crumb, i) => (
          <span key={crumb.to} className="flex items-center gap-1.5">
            {i > 0 && <span className="text-admin-border">/</span>}
            {i === crumbs.length - 1 ? (
              <span className="text-admin-text font-medium">{crumb.label}</span>
            ) : (
              <Link to={crumb.to} className="text-admin-text-light hover:text-admin-primary transition-colors">
                {crumb.label}
              </Link>
            )}
          </span>
        ))}
      </nav>

      {/* Right side actions */}
      <div className="flex items-center gap-3">
        {/* View live site */}
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="hidden md:flex items-center gap-1.5 text-[11px] font-sans text-admin-text-light hover:text-admin-primary transition-colors border border-admin-border rounded px-3 py-1.5"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
          </svg>
          View Site
        </a>

        {/* User info */}
        <div className="flex items-center gap-2 pl-3 border-l border-admin-border">
          <div className="w-8 h-8 rounded-full bg-admin-primary/10 flex items-center justify-center text-admin-primary font-sans font-semibold text-xs">
            {user?.name?.[0]?.toUpperCase() || 'A'}
          </div>
          <div className="hidden md:block">
            <div className="font-sans text-[12px] font-medium text-admin-text leading-none">{user?.name || 'Admin'}</div>
            <div className="font-sans text-[10px] text-admin-text-light mt-0.5">Administrator</div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            title="Logout"
            className="ml-2 text-admin-text-light hover:text-admin-danger transition-colors p-1.5 rounded"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}
