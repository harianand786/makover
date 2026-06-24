import { useEffect, useRef } from 'react'

/**
 * LayeredPhotoCard — Belenava-style editorial stacked portrait
 *
 * Accessibility:
 * - `alt` is required for meaningful images; pass empty string "" for decorative ones
 * - Caption bar uses font-weight 500 (not 300) for legibility at small size
 * - Fade-up reveal respects prefers-reduced-motion (CSS override in index.css)
 *
 * @param {string}  src       Image URL or import
 * @param {string}  alt       Alt text (required). Use "" for decorative images.
 * @param {string}  [caption] Optional caption text beneath the image
 * @param {string}  [aspect]  Tailwind aspect-ratio class, default 'aspect-[3/4]'
 * @param {string}  [className] Extra wrapper classes
 * @param {"lazy"|"eager"} [loading] Image loading strategy, default "lazy"
 */
export default function LayeredPhotoCard({
  src,
  alt,
  caption,
  aspect = 'aspect-[3/4]',
  className = '',
  loading = 'lazy',
}) {
  const wrapRef = useRef(null)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return

    // CSS will instantly show element if prefers-reduced-motion: reduce
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          obs.disconnect()
        }
      },
      { threshold: 0.1 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <figure
      ref={wrapRef}
      className={`photo-card reveal-up ${className}`}
      /* figure is a semantic container — caption below maps to figcaption */
    >
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        className={`photo-card__img ${aspect}`}
      />
      {caption && (
        <figcaption className="photo-card__caption">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
