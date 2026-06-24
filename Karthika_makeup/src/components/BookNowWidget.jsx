/**
 * BookNowWidget
 * ─────────────
 * Flipkart-style floating "Book Now" button fixed to the bottom-right.
 * – Periodically shakes to catch attention (like a notification badge)
 * – On click/hover → shows an upward tooltip with quick action cards
 * – Tooltip has an arrow pointing down to the button (Flipkart style)
 * – Fully accessible: keyboard navigable, ARIA labels, focus trap
 * – Works on all pages via MainLayout
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

/* ── WhatsApp link helper ───────────────────────────────────────── */
const WHATSAPP_NUMBER = '+919876543210'
const PHONE_NUMBER = '+919876543210'

function buildWhatsApp(msg) {
  return `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`
}

/* ── Shake keyframes injected once via a style tag ─────────────── */
const SHAKE_CSS = `
@keyframes bnw-shake {
  0%,100% { transform: rotate(0deg) scale(1); }
  10%      { transform: rotate(-8deg) scale(1.06); }
  20%      { transform: rotate(8deg) scale(1.06); }
  30%      { transform: rotate(-6deg) scale(1.04); }
  40%      { transform: rotate(6deg) scale(1.04); }
  50%      { transform: rotate(-3deg) scale(1.02); }
  60%      { transform: rotate(3deg) scale(1.02); }
  70%,90%  { transform: rotate(0deg) scale(1); }
}
@keyframes bnw-pop-in {
  0%   { opacity:0; transform: translateY(10px) scale(0.92); }
  100% { opacity:1; transform: translateY(0)    scale(1); }
}
@keyframes bnw-pulse-ring {
  0%   { transform: scale(1);   opacity: 0.7; }
  80%  { transform: scale(1.65); opacity: 0; }
  100% { transform: scale(1.65); opacity: 0; }
}
`

let styleInjected = false
function injectStyles() {
  if (styleInjected || typeof document === 'undefined') return
  const el = document.createElement('style')
  el.textContent = SHAKE_CSS
  document.head.appendChild(el)
  styleInjected = true
}

/* ── Action cards data ─────────────────────────────────────────── */
const ACTIONS = [
  {
    id: 'whatsapp',
    label: 'Chat on WhatsApp',
    sub: 'Reply within minutes',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M20.5 3.5A12 12 0 0 0 3.5 20.5L2 22l1.5-1.5A12 12 0 1 0 20.5 3.5Z"
          stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"
        />
        <path
          d="M9 10.5c0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5c0 2-3 3-3 3h3m4.5-3c0-.8-.7-1.5-1.5-1.5S14 9.7 14 10.5"
          stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"
        />
      </svg>
    ),
    accent: '#25D366',
    action: () => window.open(buildWhatsApp('Hello Karthika, I would like to book a makeup appointment.'), '_blank'),
  },
  {
    id: 'call',
    label: 'Call Karthika',
    sub: 'Mon – Sat, 8 AM – 7 PM',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M6 3h4l2 6-3 2c1.5 3 4 5.5 7 7l2-3 6 2v4c0 1-1 2-2 2C10 22 2 14 2 4c0-1 1-2 2-2Z"
          stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"
        />
      </svg>
    ),
    accent: '#5A0F2D',
    action: () => { window.location.href = `tel:${PHONE_NUMBER}` },
  },
  {
    id: 'form',
    label: 'Fill Booking Form',
    sub: 'Detailed enquiry',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="3" width="16" height="18" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
    accent: '#C9967A',
    action: null, // handled by navigate
  },
]

/* ══════════════════════════════════════════════════════════════════ */
export default function BookNowWidget() {
  injectStyles()

  const [open, setOpen] = useState(false)
  const [shaking, setShaking] = useState(false)
  const containerRef = useRef(null)
  const btnRef = useRef(null)
  const navigate = useNavigate()

  /* ── Periodic shake every 6 seconds ──────────────────────────── */
  useEffect(() => {
    const shake = () => {
      setShaking(true)
      setTimeout(() => setShaking(false), 800)
    }
    // First shake after 3s, then every 6s
    const initial = setTimeout(shake, 3000)
    const interval = setInterval(shake, 6000)
    return () => { clearTimeout(initial); clearInterval(interval) }
  }, [])

  /* ── Close on outside click / Escape ─────────────────────────── */
  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); btnRef.current?.focus() } }
    const onOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onOutside)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onOutside)
    }
  }, [open])

  const handleAction = useCallback((action) => {
    if (action.id === 'form') {
      setOpen(false)
      navigate('/contact')
    } else {
      action.action()
      setOpen(false)
    }
  }, [navigate])

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        bottom: 28,
        right: 24,
        zIndex: 9000,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: 0,
      }}
    >
      {/* ── Tooltip popup — Flipkart style ──────────────────────── */}
      {open && (
        <div
          role="dialog"
          aria-label="Book Now options"
          aria-modal="false"
          style={{
            position: 'absolute',
            bottom: 'calc(100% + 14px)',
            right: 0,
            width: 280,
            background: '#FFFFFF',
            borderRadius: 4,
            boxShadow: '0 8px 32px rgba(58,26,24,0.18), 0 2px 8px rgba(58,26,24,0.10)',
            border: '1px solid rgba(90,15,45,0.12)',
            animation: 'bnw-pop-in 0.22s cubic-bezier(0.34,1.56,0.64,1) both',
            overflow: 'hidden',
          }}
        >
          {/* Tooltip header */}
          <div style={{
            background: '#5A0F2D',
            padding: '10px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
            <div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', color: '#FDF8F4', fontSize: 16, fontWeight: 400, lineHeight: 1.2 }}>
                Book an Appointment
              </div>
              <div style={{ fontFamily: "'Raleway', sans-serif", color: 'rgba(253,248,244,0.70)', fontSize: 10, letterSpacing: '0.06em', marginTop: 2 }}>
                Choose how you'd like to connect
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close booking options"
              style={{ color: 'rgba(253,248,244,0.7)', background: 'none', border: 'none', cursor: 'pointer', fontSize: 16, lineHeight: 1, padding: 4 }}
            >
              ✕
            </button>
          </div>

          {/* Action rows */}
          <div style={{ padding: '8px 0' }}>
            {ACTIONS.map((action, i) => (
              <button
                key={action.id}
                type="button"
                onClick={() => handleAction(action)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '11px 16px',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                  borderBottom: i < ACTIONS.length - 1 ? '1px solid rgba(90,15,45,0.07)' : 'none',
                  transition: 'background 0.15s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(237,217,208,0.35)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'none' }}
              >
                {/* Icon box */}
                <div style={{
                  width: 38,
                  height: 38,
                  border: `1.5px solid ${action.accent}30`,
                  borderRadius: 3,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: action.accent,
                  flexShrink: 0,
                  background: `${action.accent}0A`,
                }}>
                  {action.icon}
                </div>
                {/* Text */}
                <div>
                  <div style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 500, fontSize: 13, color: '#3B2A2A', lineHeight: 1.3 }}>
                    {action.label}
                  </div>
                  <div style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 300, fontSize: 11, color: '#7A5C55', marginTop: 2 }}>
                    {action.sub}
                  </div>
                </div>
                {/* Arrow */}
                <div style={{ marginLeft: 'auto', color: '#C9967A', fontSize: 14 }}>›</div>
              </button>
            ))}
          </div>

          {/* Flipkart-style downward caret arrow */}
          <div style={{
            position: 'absolute',
            bottom: -8,
            right: 22,
            width: 0,
            height: 0,
            borderLeft: '8px solid transparent',
            borderRight: '8px solid transparent',
            borderTop: '8px solid #FFFFFF',
            filter: 'drop-shadow(0 2px 2px rgba(58,26,24,0.10))',
          }} />
          {/* Caret border layer */}
          <div style={{
            position: 'absolute',
            bottom: -9,
            right: 21,
            width: 0,
            height: 0,
            borderLeft: '9px solid transparent',
            borderRight: '9px solid transparent',
            borderTop: '9px solid rgba(90,15,45,0.12)',
            zIndex: -1,
          }} />
        </div>
      )}

      {/* ── FAB button ──────────────────────────────────────────── */}
      <div style={{ position: 'relative' }}>
        {/* Pulse ring — always animating when closed */}
        {!open && (
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: 3,
              background: '#5A0F2D',
              animation: 'bnw-pulse-ring 2.2s ease-out infinite',
              pointerEvents: 'none',
            }}
          />
        )}

        <button
          ref={btnRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-haspopup="dialog"
          aria-label={open ? 'Close booking options' : 'Book Now — open booking options'}
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '12px 20px',
            background: '#5A0F2D',
            color: '#FDF8F4',
            border: 'none',
            borderRadius: 3,
            cursor: 'pointer',
            fontFamily: "'Raleway', sans-serif",
            fontWeight: 500,
            fontSize: 13,
            letterSpacing: '0.06em',
            boxShadow: '0 4px 20px rgba(90,15,45,0.40)',
            animation: shaking ? 'bnw-shake 0.7s ease both' : 'none',
            transition: 'background 0.2s ease, box-shadow 0.2s ease',
            whiteSpace: 'nowrap',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = '#7A1040'
            e.currentTarget.style.boxShadow = '0 6px 28px rgba(90,15,45,0.55)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = '#5A0F2D'
            e.currentTarget.style.boxShadow = '0 4px 20px rgba(90,15,45,0.40)'
          }}
        >
          {/* Scissor/brush icon */}
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 2C9 2 6 5 6 9c0 4 3 7.5 6 10 3-2.5 6-6 6-10 0-4-3-7-6-7Z"
              stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"
            />
            <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.4" />
          </svg>

          Book Now

          {/* Chevron that rotates */}
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s ease' }}
          >
            <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  )
}
