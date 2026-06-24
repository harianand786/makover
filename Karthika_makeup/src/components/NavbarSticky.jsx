import { useState, forwardRef, useCallback, useEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { cn } from '../utils/cn.js'
import { useLockBodyScroll } from '../hooks/useLockBodyScroll.js'
import AdminAccessButton from './AdminAccessButton.jsx'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

function Logo() {
  return (
    <NavLink to="/" className="leading-none" aria-label="Karthika Bridal Studio — Home">
      <span className="block font-script text-[24px] text-plum leading-none">
        Karthika
      </span>
      <span className="block font-body text-[8px] tracking-[0.35em] text-warm-gold uppercase mt-0.5">
        Bridal Studio
      </span>
    </NavLink>
  )
}

const NavbarSticky = forwardRef(function NavbarSticky(_, ref) {
  const [open, setOpen] = useState(false)
  const drawerRef = useRef(null)
  useLockBodyScroll(open)

  /* Close on Escape */
  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  /* Focus trap */
  useEffect(() => {
    if (!open || !drawerRef.current) return
    const focusable = drawerRef.current.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
    if (!focusable.length) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    first.focus()
    const trap = (e) => {
      if (e.key !== 'Tab') return
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last.focus() }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    drawerRef.current.addEventListener('keydown', trap)
    return () => drawerRef.current?.removeEventListener('keydown', trap)
  }, [open])

  const closeMenu = useCallback(() => setOpen(false), [])
  const toggleMenu = useCallback(() => setOpen((v) => !v), [])

  return (
    <header
      ref={ref}
      style={{ willChange: 'transform, opacity' }}
      className="fixed top-0 left-0 w-full z-50 bg-white border-b border-[rgba(90,15,45,0.10)]"
    >
      {/* ── Main nav bar ─────────────────────────────────── */}
      <nav
        aria-label="Main navigation"
        className="flex items-center justify-between px-4 sm:px-6 md:px-10 lg:px-16 py-3 md:py-4"
      >
        <Logo />

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'font-body text-[12px] tracking-[0.08em] uppercase text-deep-rose hover:text-plum transition-colors duration-200 pb-0.5 border-b border-transparent focus-visible:outline-2 focus-visible:outline-plum focus-visible:outline-offset-2 rounded-sm',
                  isActive && 'text-plum border-dusty-rose',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-2">
          {/* Desktop Book Now CTA */}
          <NavLink
            to="/contact"
            className="inline-flex items-center justify-center font-body text-[11px] tracking-[0.12em] uppercase bg-plum text-cream px-5 py-2.5 min-h-[44px] hover:bg-deep-rose transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
          >
            Book Now
          </NavLink>
          <AdminAccessButton variant="desktop" />
        </div>

        {/* Hamburger — 44×44px tap target */}
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center w-11 h-11 text-plum focus-visible:outline-2 focus-visible:outline-plum focus-visible:outline-offset-2 rounded"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="sticky-mobile-drawer"
          onClick={toggleMenu}
        >
          <svg width="22" height="18" viewBox="0 0 22 18" fill="none" aria-hidden="true">
            {open ? (
              <>
                <path d="M2 2L20 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M20 2L2 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </>
            ) : (
              <>
                <path d="M1 1H21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M1 9H21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M1 17H21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </>
            )}
          </svg>
        </button>
      </nav>

      {/* ── Mobile backdrop ────────────────────────────────── */}
      <div
        aria-hidden="true"
        onClick={closeMenu}
        className="md:hidden fixed inset-0 bg-plum/40 transition-opacity duration-300"
        style={{
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
        }}
      />

      {/* ── Mobile drawer ─────────────────────────────────── */}
      <aside
        id="sticky-mobile-drawer"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        aria-hidden={!open}
        inert={!open ? '' : undefined}
        className={cn(
          'fixed top-0 right-0 h-full w-[300px] max-w-[85vw] bg-white border-l border-petal md:hidden transform transition-transform duration-300 ease-in-out',
          open ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-petal">
          <span className="font-body text-[10px] tracking-[0.25em] uppercase text-dusty-rose">
            Menu
          </span>
          {/* 44×44 close tap target */}
          <button
            type="button"
            className="inline-flex items-center justify-center w-11 h-11 text-plum focus-visible:outline-2 focus-visible:outline-plum rounded"
            aria-label="Close navigation menu"
            onClick={closeMenu}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M2 2L14 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M14 2L2 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Drawer links */}
        <nav aria-label="Mobile navigation">
          <ul className="px-5 py-5 flex flex-col gap-1 list-none m-0" role="list">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    cn(
                      'block font-body text-[15px] tracking-[0.06em] uppercase py-3 border-b border-[rgba(90,15,45,0.06)] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-plum rounded-sm',
                      isActive ? 'text-plum font-medium' : 'text-deep-rose hover:text-plum',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Book Now in drawer */}
          <div className="px-5 pt-2">
            <NavLink
              to="/contact"
              onClick={closeMenu}
              className="block text-center font-body text-[11px] tracking-[0.15em] uppercase bg-plum text-cream py-3 min-h-[48px] flex items-center justify-center hover:bg-deep-rose transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
            >
              Book Now
            </NavLink>
          </div>
        </nav>
      </aside>
    </header>
  )
})

export default NavbarSticky
