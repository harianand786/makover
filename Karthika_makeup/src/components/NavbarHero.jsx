import { useRef, forwardRef } from 'react'
import { NavLink } from 'react-router-dom'
import AdminAccessButton from './AdminAccessButton.jsx'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

// forwardRef so Home.jsx can pass the GSAP ref down
const NavbarHero = forwardRef(function NavbarHero(_, ref) {
  return (
    <header
      ref={ref}
      style={{ willChange: 'transform, opacity' }}
      className="
        hidden md:flex
        absolute top-0 left-0 w-full z-40
        items-center justify-between
        px-10 lg:px-16 py-6
      "
    >
      {/* Logo */}
      <NavLink to="/" className="leading-none">
        <span className="block font-script text-[28px] text-[#3D2314] leading-none">
          Karthika
        </span>
        <span className="block font-body text-[8px] tracking-[0.4em] text-dark uppercase mt-0.5">
          Bridal Studio
        </span>
      </NavLink>

      {/* Nav links */}
      <nav className="flex items-center gap-10">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              [
                'font-body text-[11px] tracking-[0.15em] uppercase transition-colors duration-200',
                isActive
                  ? 'text-[#3D2314] border-b border-[#3D2314] pb-0.5'
                  : 'text-[#5a3e2b] hover:text-[#3D2314]'
              ].join(' ')
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Actions */}
      <div className="flex items-center gap-2">
        {/* CTA */}
        <NavLink
          to="/contact"
          className="
            font-body text-[11px] tracking-[0.15em] uppercase
            border border-[#3D2314]/60 text-[#3D2314]
            px-5 py-2.5
            hover:bg-[#3D2314] hover:text-white
            transition-colors duration-300
          "
        >
          Book Now
        </NavLink>
        <AdminAccessButton variant="desktop" className="text-[#3D2314] hover:bg-[#3D2314]/10" />
      </div>
    </header>
  )
})

export default NavbarHero
