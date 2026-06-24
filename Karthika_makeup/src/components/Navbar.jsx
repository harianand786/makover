import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { cn } from '../utils/cn.js'
import { useLockBodyScroll } from '../hooks/useLockBodyScroll.js'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/contact', label: 'Contact' },
]

function Logo() {
  return (
    <NavLink to="/" className="leading-none group" aria-label="Karthika Makeup — Home">
      <span className="block font-script text-[26px] text-plum leading-none">
        Karthika
      </span>
      <span className="block font-body text-[10px] tracking-[0.35em] text-warm-gold uppercase -mt-1">
        Makeup Artist
      </span>
    </NavLink>
  )
}

function Hamburger({ open, onClick }) {
  return (
    <button
      type="button"
      /* 44×44px tap target */
      className="md:hidden inline-flex items-center justify-center w-11 h-11 text-plum"
      aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
      aria-expanded={open}
      aria-controls="mobile-drawer"
      onClick={onClick}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        {open ? (
          /* X icon when open */
          <>
            <path d="M5 5L19 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M19 5L5 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </>
        ) : (
          /* Hamburger icon when closed */
          <>
            <path d="M4 7H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M4 12H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M4 17H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </>
        )}
      </svg>
    </button>
  )
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const rafRef = useRef(null)
  const drawerRef = useRef(null)
  const firstFocusableRef = useRef(null)
  const lastFocusableRef = useRef(null)

  useLockBodyScroll(open)

  /* Scroll-elevation: flat at top, shadowed when scrolled */
  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current) return
      rafRef.current = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24)
        rafRef.current = null
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  /* Close on Escape */
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
      }
    }
    if (open) window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  /* Focus trap in mobile drawer */
  useEffect(() => {
    if (!open || !drawerRef.current) return

    const focusable = drawerRef.current.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    )
    if (!focusable.length) return

    firstFocusableRef.current = focusable[0]
    lastFocusableRef.current = focusable[focusable.length - 1]

    // Move focus into drawer
    firstFocusableRef.current.focus()

    const handleTab = (e) => {
      if (e.key !== 'Tab') return
      if (e.shiftKey) {
        if (document.activeElement === firstFocusableRef.current) {
          e.preventDefault()
          lastFocusableRef.current.focus()
        }
      } else {
        if (document.activeElement === lastFocusableRef.current) {
          e.preventDefault()
          firstFocusableRef.current.focus()
        }
      }
    }
    drawerRef.current.addEventListener('keydown', handleTab)
    return () => drawerRef.current?.removeEventListener('keydown', handleTab)
  }, [open])

  return (
    <header
      className="fixed top-0 left-0 w-full z-50 bg-white transition-all duration-300"
      style={{
        borderBottom: scrolled
          ? '1px solid rgba(90,15,45,0.10)'
          : '1px solid transparent',
        boxShadow: scrolled
          ? '0 2px 24px rgba(58,26,24,0.07)'
          : 'none',
      }}
    >
      <nav
        aria-label="Navigation"
        className="relative flex items-center justify-between py-4 px-8 md:px-16"
      >
        <Logo />

        {/* Desktop nav links — absolutely centered in the header */}
        <ul
          className="hidden md:flex items-center gap-8 list-none m-0 p-0 absolute left-1/2 -translate-x-1/2"
          role="list"
        >
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    /* 14px min — was 13px */
                    'font-body text-[14px] tracking-[0.05em] text-deep-rose transition-colors duration-200 pb-1 border-b-[1.5px] border-transparent',
                    'hover:text-plum hover:border-dusty-rose',
                    'focus-visible:outline-2 focus-visible:outline-plum focus-visible:outline-offset-2 focus-visible:rounded-sm',
                    isActive && 'text-plum border-dusty-rose',
                  )
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <Hamburger open={open} onClick={() => setOpen((v) => !v)} />
      </nav>

      {/* Mobile backdrop */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={cn(
          'fixed inset-0 bg-plum/40 transition-opacity md:hidden',
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none',
        )}
      />

      {/* Mobile drawer — role=dialog with focus trap */}
      <div
        id="mobile-drawer"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={cn(
          'fixed top-0 right-0 h-full w-[320px] max-w-[85vw] bg-cream border-l border-petal md:hidden transform transition-transform duration-300',
          open ? 'translate-x-0' : 'translate-x-full',
        )}
        /* hide from AT when closed */
        aria-hidden={!open}
        inert={!open ? '' : undefined}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-petal">
          <span className="font-body text-[11px] tracking-[0.2em] uppercase text-dusty-rose">
            Menu
          </span>
          <button
            type="button"
            className="inline-flex items-center justify-center w-11 h-11 text-plum"
            aria-label="Close navigation menu"
            onClick={() => setOpen(false)}
          >
            <span className="text-[20px] leading-none" aria-hidden="true">✕</span>
          </button>
        </div>

        <nav aria-label="Mobile navigation">
          <ul className="px-6 py-6 flex flex-col gap-2 list-none m-0 p-0 px-6 py-6" role="list">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      /* 16px on mobile, uppercase for editorial feel */
                      'block font-body text-[16px] tracking-[0.08em] uppercase text-deep-rose py-3',
                      'hover:text-plum transition-colors duration-200',
                      'focus-visible:outline-2 focus-visible:outline-plum focus-visible:rounded-sm',
                      isActive && 'text-plum font-medium',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
