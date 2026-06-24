/**
 * AdminLayout — root layout for all admin pages
 * – Collapsible sidebar
 * – Sticky topbar (shifts right as sidebar expands)
 * – Main content area with proper padding
 * – Protected: redirects to /admin/login if not authenticated
 */
import { useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../store/AdminAuthContext'
import AdminSidebar from '../components/AdminSidebar'
import AdminTopbar from '../components/AdminTopbar'

const SIDEBAR_FULL = 240
const SIDEBAR_COLLAPSED = 64

export default function AdminLayout() {
  const { isAuthenticated } = useAuth()
  const [collapsed, setCollapsed] = useState(false)

  // Redirect unauthenticated users
  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />
  }

  const sidebarWidth = collapsed ? SIDEBAR_COLLAPSED : SIDEBAR_FULL

  return (
    <div className="min-h-screen bg-admin-bg font-sans">
      {/* Sidebar */}
      <AdminSidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed((v) => !v)}
      />

      {/* Main area — shifts right by sidebar width */}
      <div
        className="transition-all duration-200"
        style={{ marginLeft: sidebarWidth }}
      >
        {/* Topbar */}
        <AdminTopbar sidebarWidth={sidebarWidth} />

        {/* Page content — padded below topbar */}
        <main className="pt-16 min-h-screen">
          <div className="p-6 md:p-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
