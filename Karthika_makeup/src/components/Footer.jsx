import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/contact', label: 'Contact' },
]

function SocialIcon({ label, href, children }) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noreferrer"
      /* 44×44 touch target */
      className="inline-flex items-center justify-center w-11 h-11 text-warm-gold hover:text-petal transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-warm-gold focus-visible:outline-offset-2 rounded"
    >
      {children}
    </a>
  )
}

export function Footer() {
  return (
    <footer className="bg-plum overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-12 md:py-16 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
        <div>
          <div className="leading-none">
            <div className="font-script text-[26px] text-petal">Karthika</div>
            <div className="font-body font-light text-[12px] tracking-widest text-dusty-rose uppercase mt-1">
              Makeup Artist
            </div>
          </div>
          <p className="font-body font-light text-[14px] text-petal mt-4 max-w-sm leading-relaxed">
            Premium bridal and occasion artistry crafted with grace, comfort, and
            camera-ready detail.
          </p>

          <div className="flex items-center gap-4 mt-4">
            <SocialIcon label="Instagram" href="https://instagram.com/">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <path
                  d="M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <path
                  d="M17.5 6.5h.01"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </SocialIcon>

            <SocialIcon label="Facebook" href="https://facebook.com/">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M14 9h3V6h-3c-1.7 0-3 1.3-3 3v3H8v3h3v6h3v-6h3l1-3h-4V9c0-.6.4-1 1-1Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </svg>
            </SocialIcon>

            <SocialIcon label="YouTube" href="https://youtube.com/">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M22 12s0-4-1-6c-1-1-3-1-9-1s-8 0-9 1c-1 2-1 6-1 6s0 4 1 6c1 1 3 1 9 1s8 0 9-1c1-2 1-6 1-6Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <path
                  d="M10 9l6 3-6 3V9Z"
                  fill="currentColor"
                />
              </svg>
            </SocialIcon>
          </div>
        </div>

        <div>
          <div className="font-body font-medium text-[11px] uppercase tracking-[0.2em] text-warm-gold">
            Pages
          </div>
          <div className="mt-3 flex flex-col gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                /* min-height 44px for touch accessibility */
                className="font-body font-light text-[14px] text-petal hover:text-warm-gold transition-colors duration-200 inline-flex items-center min-h-[44px] focus-visible:outline-2 focus-visible:outline-warm-gold focus-visible:outline-offset-2 rounded-sm"
              >
                {l.label}
              </NavLink>
            ))}
          </div>
        </div>

        <div>
          <div className="font-body font-medium text-[11px] uppercase tracking-[0.2em] text-warm-gold">
            Get in Touch
          </div>
          <div className="mt-3 space-y-3 font-body font-light text-[14px] text-petal">
            <div className="flex gap-3 items-start">
              <span aria-hidden="true">📍</span>
              <span>Pollachi - 642002, Tamil Nadu, India</span>
            </div>
            <div className="flex gap-3 items-start">
              <span aria-hidden="true">📞</span>
              <span>+91 98765 43210</span>
            </div>
            <div className="flex gap-3 items-start">
              <span aria-hidden="true">✉</span>
              <span>karthikakanakaraj6@gmail.com</span>
            </div>
            <div className="flex gap-3 items-start">
              <span aria-hidden="true">🕐</span>
              <span>Mon–Sat: 8am – 7pm</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <div className="border-t border-deep-rose/30 mt-0 pt-6 pb-8">
          <p className="text-center font-body font-light text-[12px] text-petal/60">
            © 2025 Karthika Makeup. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

