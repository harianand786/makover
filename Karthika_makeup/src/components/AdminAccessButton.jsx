import { useNavigate } from 'react-router-dom'
import { useAuth } from '../admin/store/AdminAuthContext.jsx'
import { cn } from '../utils/cn.js'

export default function AdminAccessButton({ variant = 'desktop', className }) {
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const handleClick = () => {
    navigate(isAuthenticated ? '/admin' : '/admin/login')
  }

  const icon = (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
      />
    </svg>
  )

  const baseClasses =
    "group relative flex items-center justify-center text-plum overflow-hidden " +
    "border border-warm-gold/45 bg-white/45 backdrop-blur-md " +
    "shadow-[0_8px_24px_rgba(58,26,36,0.10)] " +
    "transition-all duration-300 ease-out " +
    "hover:-translate-y-0.5 hover:border-warm-gold hover:bg-petal/60 " +
    "hover:shadow-[0_12px_30px_rgba(196,149,106,0.22)] " +
    "focus-visible:outline-2 focus-visible:outline-warm-gold focus-visible:outline-offset-2"

  if (variant === 'mobile') {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-label="Admin access"
        title="Admin access"
        className={cn(
          "md:hidden fixed bottom-[28px] right-[24px] z-[9000] w-12 h-12 rounded-full",
          baseClasses,
          className
        )}
      >
        <span className="absolute inset-[3px] rounded-full border border-white/60 pointer-events-none" />
        <span className="absolute top-[10px] right-[10px] w-[6px] h-[6px] bg-warm-gold rounded-full shadow-[0_0_8px_rgba(196,149,106,0.9)]" />
        <span className="relative z-10 transition-transform duration-300 group-hover:scale-110">
          {icon}
        </span>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Admin access"
      title="Admin access"
      className={cn(
        "hidden md:flex ml-2 w-11 h-11 rounded-xl",
        baseClasses,
        className
      )}
    >
      <span className="absolute inset-[3px] rounded-lg border border-white/60 pointer-events-none" />
      <span className="absolute top-[9px] right-[9px] w-[5px] h-[5px] bg-warm-gold rounded-full shadow-[0_0_8px_rgba(196,149,106,0.9)]" />
      <span className="relative z-10 transition-transform duration-300 group-hover:scale-110">
        {icon}
      </span>
    </button>
  )
}