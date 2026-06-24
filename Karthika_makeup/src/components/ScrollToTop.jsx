import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * ScrollToTop — production-safe, animation-compatible scroll reset.
 *
 * Strategy:
 *  - Listens for pathname changes (after AnimatePresence exit completes).
 *  - Uses requestAnimationFrame to defer scroll until paint, preventing
 *    layout shift and double-scroll jitter.
 *  - `behavior: 'instant'` prevents iOS rubber-band fighting smooth scroll.
 *  - Returns null — renders nothing, purely a side-effect component.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation()
  const rafRef = useRef(null)

  useEffect(() => {
    // Cancel any pending RAF from a rapid route change
    if (rafRef.current) cancelAnimationFrame(rafRef.current)

    // Defer to next paint so Framer Motion exit animation has started
    // and the incoming page DOM is mounted at position 0.
    rafRef.current = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    })

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [pathname])

  return null
}