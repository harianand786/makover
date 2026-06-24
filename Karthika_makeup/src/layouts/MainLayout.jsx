import { Outlet, useLocation } from 'react-router-dom'
import { Navbar } from '../components/Navbar.jsx'
import { Footer } from '../components/Footer.jsx'
import BookNowWidget from '../components/BookNowWidget.jsx'
import AdminAccessButton from '../components/AdminAccessButton.jsx'

export default function MainLayout() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <>
      {/* Skip-to-content — first focusable element on every page.
          Keyboard users press Tab → Enter to jump past navigation. */}
      <a href="#main-content" className="skip-link">

      </a>

      <div className="min-h-screen" style={{ background: 'transparent' }}>
        {/*
          Home page has its own dual-navbar (NavbarHero + NavbarSticky)
          embedded inside HeroSlider. Shared Navbar hidden on Home.
        */}
        {!isHome && <Navbar />}

        <main
          id="main-content"
          style={!isHome ? { paddingTop: '4rem' } : {}}
          tabIndex={-1}  /* allows programmatic focus from skip link */
        >
          <Outlet />
        </main>

        <Footer />

        {/* Floating Book Now widget — visible on all pages */}
        <BookNowWidget />
        
        {/* Admin Access Mobile Widget — visible on all pages */}
        <AdminAccessButton variant="mobile" />
      </div>
    </>
  )
}
