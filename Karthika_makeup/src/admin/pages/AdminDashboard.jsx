/**
 * Admin Dashboard Page
 * – KPI stat cards
 * – Recent inquiries table
 * – Upcoming events list
 * – Quick actions
 */
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { StatCard, Badge, SkeletonRows, EmptyState } from '../components/AdminUI'
import { PageHeader } from '../components/AdminUI'
import adminApi from '../services/adminApi'

// Animated container for staggered card entries
const container = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } }
const item = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.22 } } }

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [recentInquiries, setRecentInquiries] = useState([])
  const [upcomingEvents, setUpcomingEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchDashboard() {
      try {
        const [statsRes, inquiriesRes, eventsRes] = await Promise.all([
          adminApi.get('/dashboard/stats'),
          adminApi.get('/inquiries?per_page=5'),
          adminApi.get('/events?per_page=5&upcoming=1'),
        ])
        setStats(statsRes.data.data)
        setRecentInquiries(inquiriesRes.data.data || [])
        setUpcomingEvents(eventsRes.data.data || [])
      } catch (err) {
        console.error('Dashboard load error:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchDashboard()
  }, [])

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle={`Good ${getGreeting()}, welcome back!`}
        actions={
          <Link
            to="/admin/inquiries"
            className="inline-flex items-center gap-1.5 bg-admin-primary text-white px-4 py-2 rounded font-sans text-[12px] font-medium hover:bg-admin-primary-hover transition-colors"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            View Inquiries
          </Link>
        }
      />

      {/* ── KPI Cards ─────────────────────────────────────── */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
      >
        <motion.div variants={item}>
          <StatCard
            label="Total Inquiries"
            value={stats?.total_inquiries ?? '—'}
            delta={stats?.inquiry_delta}
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            }
          />
        </motion.div>
        <motion.div variants={item}>
          <StatCard
            label="Pending Quotations"
            value={stats?.pending_quotations ?? '—'}
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <path d="M14 2v6h6M16 13H8M16 17H8" />
              </svg>
            }
          />
        </motion.div>
        <motion.div variants={item}>
          <StatCard
            label="Gallery Images"
            value={stats?.gallery_count ?? '—'}
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="M21 15l-5-5L5 21" />
              </svg>
            }
          />
        </motion.div>
        <motion.div variants={item}>
          <StatCard
            label="Upcoming Events"
            value={stats?.upcoming_events ?? '—'}
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
            }
          />
        </motion.div>
      </motion.div>

      {/* ── Content grid ─────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Inquiries */}
        <div className="lg:col-span-2 bg-admin-surface border border-admin-border rounded shadow-admin-sm">
          <div className="flex items-center justify-between px-5 py-4 border-b border-admin-border">
            <h2 className="font-serif text-[16px] text-admin-text">Recent Inquiries</h2>
            <Link to="/admin/inquiries" className="font-sans text-[11px] text-admin-primary hover:underline">
              View all →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-admin-border bg-admin-bg">
                  {['Client', 'Service', 'Date', 'Status'].map((h) => (
                    <th key={h} className="px-4 py-2.5 text-left font-sans text-[10px] font-medium text-admin-text-light uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-admin-border">
                {loading ? (
                  <SkeletonRows count={5} cols={4} />
                ) : recentInquiries.length === 0 ? (
                  <tr>
                    <td colSpan={4}>
                      <EmptyState message="No inquiries yet" />
                    </td>
                  </tr>
                ) : (
                  recentInquiries.map((inq) => (
                    <tr key={inq.id} className="hover:bg-admin-bg transition-colors">
                      <td className="px-4 py-3">
                        <div className="font-sans text-[12px] font-medium text-admin-text">{inq.name}</div>
                        <div className="font-sans text-[11px] text-admin-text-light">{inq.phone}</div>
                      </td>
                      <td className="px-4 py-3 font-sans text-[12px] text-admin-text-mid">{inq.service}</td>
                      <td className="px-4 py-3 font-sans text-[11px] text-admin-text-light">{formatDate(inq.date)}</td>
                      <td className="px-4 py-3"><Badge status={inq.status || 'new'} /></td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="bg-admin-surface border border-admin-border rounded shadow-admin-sm">
          <div className="flex items-center justify-between px-5 py-4 border-b border-admin-border">
            <h2 className="font-serif text-[16px] text-admin-text">Upcoming Events</h2>
            <Link to="/admin/events" className="font-sans text-[11px] text-admin-primary hover:underline">
              View all →
            </Link>
          </div>
          <div className="p-4 space-y-3">
            {loading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="animate-pulse h-14 bg-admin-bg rounded" />
              ))
            ) : upcomingEvents.length === 0 ? (
              <EmptyState message="No upcoming events" />
            ) : (
              upcomingEvents.map((ev) => (
                <div key={ev.id} className="flex gap-3 items-start p-3 bg-admin-bg rounded border border-admin-border">
                  <div className="w-10 h-10 bg-admin-primary/10 rounded flex flex-col items-center justify-center flex-shrink-0">
                    <span className="font-sans text-[10px] text-admin-primary font-medium leading-none">
                      {new Date(ev.event_date).toLocaleString('en', { month: 'short' })}
                    </span>
                    <span className="font-serif text-[16px] text-admin-primary leading-none">
                      {new Date(ev.event_date).getDate()}
                    </span>
                  </div>
                  <div className="overflow-hidden">
                    <div className="font-sans text-[12px] font-medium text-admin-text truncate">{ev.client_name}</div>
                    <div className="font-sans text-[11px] text-admin-text-light">{ev.event_type}</div>
                    <Badge status={ev.status} />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* ── Quick Actions ─────────────────────────────────── */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'New Quotation', to: '/admin/quotations/new', color: 'bg-admin-primary' },
          { label: 'Upload Images', to: '/admin/gallery', color: 'bg-admin-accent' },
          { label: 'Add Event', to: '/admin/events/new', color: 'bg-emerald-600' },
          { label: 'View Inquiries', to: '/admin/inquiries', color: 'bg-sky-600' },
        ].map((qa) => (
          <Link
            key={qa.label}
            to={qa.to}
            className={`${qa.color} text-white rounded px-4 py-3 font-sans text-[12px] font-medium text-center hover:opacity-90 transition-opacity`}
          >
            {qa.label}
          </Link>
        ))}
      </div>
    </div>
  )
}

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'morning'
  if (h < 17) return 'afternoon'
  return 'evening'
}

function formatDate(dateStr) {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}
