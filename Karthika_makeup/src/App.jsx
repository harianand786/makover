import { lazy, Suspense } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import MainLayout from './layouts/MainLayout.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion.js'
import { AdminAuthProvider } from './admin/store/AdminAuthContext.jsx'

// ── Public site pages (eager) ─────────────────────────────────
import Home from './pages/Home.jsx'
const About = lazy(() => import('./pages/About.jsx'))
const Services = lazy(() => import('./pages/Services.jsx'))
const Gallery = lazy(() => import('./pages/Gallery.jsx'))
const Testimonials = lazy(() => import('./pages/Testimonials.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))

// ── Admin pages (lazy-loaded for code splitting) ──────────────
const AdminLogin    = lazy(() => import('./admin/pages/AdminLogin.jsx'))
const AdminLayout   = lazy(() => import('./admin/layouts/AdminLayout.jsx'))
const AdminDashboard  = lazy(() => import('./admin/pages/AdminDashboard.jsx'))
const AdminInquiries  = lazy(() => import('./admin/pages/AdminInquiries.jsx'))
const AdminGallery    = lazy(() => import('./admin/pages/AdminGallery.jsx'))
const AdminQuotations = lazy(() => import('./admin/pages/AdminQuotations.jsx'))
const AdminEvents     = lazy(() => import('./admin/pages/AdminEvents.jsx'))

// ── Page transition wrapper ───────────────────────────────────
function Page({ children }) {
  const reduce = usePrefersReducedMotion()
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
      transition={{ duration: reduce ? 0 : 0.35, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

// ── Admin suspense fallback ───────────────────────────────────
function AdminFallback() {
  return (
    <div className="min-h-screen bg-admin-bg flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <svg className="animate-spin text-admin-primary" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M21 12a9 9 0 1 1-6.219-8.56" />
        </svg>
        <p className="font-sans text-[12px] text-admin-text-light">Loading admin panel…</p>
      </div>
    </div>
  )
}

export default function App() {
  const location = useLocation()

  return (
    <AdminAuthProvider>
      {/* Global toast notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          style: { fontFamily: 'Inter, system-ui, sans-serif', fontSize: 13 },
          success: { iconTheme: { primary: '#8b3252', secondary: '#fff' } },
        }}
      />

      <ScrollToTop />

      <Routes location={location}>
        {/* ── Admin routes ───────────────────────────────── */}
        <Route
          path="/admin/login"
          element={
            <Suspense fallback={<AdminFallback />}>
              <AdminLogin />
            </Suspense>
          }
        />
        <Route
          path="/admin"
          element={
            <Suspense fallback={<AdminFallback />}>
              <AdminLayout />
            </Suspense>
          }
        >
          <Route index element={<Suspense fallback={<AdminFallback />}><AdminDashboard /></Suspense>} />
          <Route path="inquiries" element={<Suspense fallback={<AdminFallback />}><AdminInquiries /></Suspense>} />
          <Route path="gallery" element={<Suspense fallback={<AdminFallback />}><AdminGallery /></Suspense>} />
          <Route path="quotations" element={<Suspense fallback={<AdminFallback />}><AdminQuotations /></Suspense>} />
          <Route path="quotations/new" element={<Suspense fallback={<AdminFallback />}><AdminQuotations /></Suspense>} />
          <Route path="events" element={<Suspense fallback={<AdminFallback />}><AdminEvents /></Suspense>} />
          <Route path="events/new" element={<Suspense fallback={<AdminFallback />}><AdminEvents /></Suspense>} />
        </Route>

        {/* ── Public site routes ─────────────────────────── */}
        <Route element={<MainLayout />}>
          <Route
            index
            element={
              <AnimatePresence mode="wait" initial={false}>
                <Page key={location.pathname}><Home /></Page>
              </AnimatePresence>
            }
          />
          <Route path="/about" element={<Suspense fallback={<div className="min-h-[60vh]" />}><AnimatePresence mode="wait" initial={false}><Page key={location.pathname}><About /></Page></AnimatePresence></Suspense>} />
          <Route path="/services" element={<Suspense fallback={<div className="min-h-[60vh]" />}><AnimatePresence mode="wait" initial={false}><Page key={location.pathname}><Services /></Page></AnimatePresence></Suspense>} />
          <Route path="/gallery" element={<Suspense fallback={<div className="min-h-[60vh]" />}><AnimatePresence mode="wait" initial={false}><Page key={location.pathname}><Gallery /></Page></AnimatePresence></Suspense>} />
          <Route path="/testimonials" element={<Suspense fallback={<div className="min-h-[60vh]" />}><AnimatePresence mode="wait" initial={false}><Page key={location.pathname}><Testimonials /></Page></AnimatePresence></Suspense>} />
          <Route path="/contact" element={<Suspense fallback={<div className="min-h-[60vh]" />}><AnimatePresence mode="wait" initial={false}><Page key={location.pathname}><Contact /></Page></AnimatePresence></Suspense>} />
          <Route path="*" element={<AnimatePresence mode="wait" initial={false}><Page key={location.pathname}><Home /></Page></AnimatePresence>} />
        </Route>
      </Routes>
    </AdminAuthProvider>
  )
}
