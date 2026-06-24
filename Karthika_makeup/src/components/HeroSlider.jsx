import { useRef, useState, useEffect, useCallback } from 'react'
import { gsap } from 'gsap'
import { NavLink } from 'react-router-dom'
import bridal1 from '@/assets/bridal_1.webp'
import bridal2 from '@/assets/bridal_2.webp'
import makeup_1 from '@/assets/makeup_1.webp'
import ProductDropAnimation from './ProductDropAnimation.jsx'

const SLIDES = [
  {
    id: 1,
    image: bridal1,
    tag: 'Bridal · Editorial · Occasion',
    title: 'Karthika',
    titleItalic: 'Bridal Studio',
    subtitle: 'Where every glance becomes poetry. Crafted for the bride who dreams in silk and candlelight.',
  },
  {
    id: 2,
    image: makeup_1,
    tag: 'Artistry · Elegance · Grace',
    title: 'Timeless',
    titleItalic: 'Bridal Looks',
    subtitle: 'Eight years of mastery distilled into one perfect moment — your most beautiful day.',
  },
  {
    id: 3,
    image: bridal2,
    tag: 'Luxury · Premium · You',
    title: 'Pure',
    titleItalic: 'Editorial Glamour',
    subtitle: 'From soft bridal radiance to high-fashion editorial — every look tells your story.',
  },
]

const INTERVAL = 5500
const CROSSFADE = 1.3
const ZOOM_DUR = 6
const TEXT_OUT = 0.35
const TEXT_IN = 0.65

/** Respect prefers-reduced-motion OS setting */
const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function HeroSlider({ children }) {
  const [current, setCurrent] = useState(0)
  const isAnimatingRef = useRef(false)
  const currentIndexRef = useRef(0)

  const currentImgRef = useRef(null)
  const nextImgRef = useRef(null)
  const zoomTweenRef = useRef(null)

  const tagRef = useRef(null)
  const titleRef = useRef(null)
  const titleItalicRef = useRef(null)
  const subtitleRef = useRef(null)
  const buttonsRef = useRef(null)

  const tweensRef = useRef([])
  const timerRef = useRef(null)

  const textEls = useCallback(() => [
    tagRef.current,
    titleRef.current,
    titleItalicRef.current,
    subtitleRef.current,
  ], [])

  const setTextContent = useCallback((slide) => {
    if (tagRef.current) tagRef.current.textContent = slide.tag
    if (titleRef.current) titleRef.current.textContent = slide.title
    if (titleItalicRef.current) titleItalicRef.current.textContent = slide.titleItalic
    if (subtitleRef.current) subtitleRef.current.textContent = slide.subtitle
  }, [])

  const startZoom = useCallback(() => {
    if (prefersReducedMotion()) return  // skip Ken Burns for motion-sensitive users
    if (zoomTweenRef.current) zoomTweenRef.current.kill()
    gsap.set(currentImgRef.current, { scale: 1, transformOrigin: 'center center', force3D: true })
    zoomTweenRef.current = gsap.to(currentImgRef.current, {
      scale: 1.06, duration: ZOOM_DUR, ease: 'none', force3D: true,
    })
  }, [])

  useEffect(() => { currentIndexRef.current = current }, [current])

  const transitionTo = useCallback((nextIndex) => {
    if (isAnimatingRef.current) return
    isAnimatingRef.current = true

    const nextSlide = SLIDES[nextIndex]
    const reduced = prefersReducedMotion()

    nextImgRef.current.src = nextSlide.image
    gsap.set(nextImgRef.current, { opacity: 0, scale: 1 })

    if (reduced) {
      // Instant swap for reduced-motion users
      currentImgRef.current.src = nextSlide.image
      gsap.set(currentImgRef.current, { opacity: 1, scale: 1 })
      gsap.set(nextImgRef.current, { opacity: 0 })
      setTextContent(nextSlide)
      setCurrent(nextIndex)
      isAnimatingRef.current = false
      return
    }

    const tl = gsap.timeline({
      onComplete: () => {
        currentImgRef.current.src = nextSlide.image
        gsap.set(currentImgRef.current, { opacity: 1, scale: 1 })
        gsap.set(nextImgRef.current, { opacity: 0 })
        setCurrent(nextIndex)
        isAnimatingRef.current = false
        startZoom()
      },
    })
    tweensRef.current.push(tl)

    tl.to(textEls(), { opacity: 0, y: -10, duration: TEXT_OUT, ease: 'power2.in', stagger: 0.04 })
    tl.to(nextImgRef.current, { opacity: 1, duration: CROSSFADE, ease: 'power2.inOut' }, '<0.05')
    tl.to(currentImgRef.current, { opacity: 0, scale: 1.03, duration: CROSSFADE, ease: 'power2.inOut' }, '<')
    tl.call(() => setTextContent(nextSlide), [], `<${CROSSFADE * 0.6}`)
    tl.fromTo(textEls(),
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: TEXT_IN, ease: 'power2.out', stagger: 0.11 },
      `<${CROSSFADE * 0.25}`,
    )
  }, [textEls, startZoom, setTextContent])

  // Auto-advance (paused when user prefers reduced motion)
  useEffect(() => {
    if (prefersReducedMotion()) return
    timerRef.current = setInterval(() => {
      transitionTo((currentIndexRef.current + 1) % SLIDES.length)
    }, INTERVAL)
    return () => clearInterval(timerRef.current)
  }, [transitionTo])

  // Entrance animation
  useEffect(() => {
    gsap.set(currentImgRef.current, { opacity: 1, scale: 1 })
    gsap.set(nextImgRef.current, { opacity: 0 })

    if (prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap.fromTo(textEls(),
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power2.out', stagger: 0.12, delay: 0.3 },
      )
      gsap.fromTo(currentImgRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1.4, ease: 'power2.out', delay: 0.05 },
      )
    })
    const zoomStart = setTimeout(startZoom, 500)
    return () => { ctx.revert(); clearTimeout(zoomStart) }
  }, [textEls, startZoom])

  // Cleanup
  useEffect(() => () => {
    tweensRef.current.forEach(t => t.kill())
    if (zoomTweenRef.current) zoomTweenRef.current.kill()
    clearInterval(timerRef.current)
  }, [])

  const slide = SLIDES[current]

  return (
    <section
      aria-label="Karthika Makeup — Hero Slideshow"
      className="relative w-full overflow-hidden"
      style={{ height: '100vh', minHeight: 600 }}
    >
      {/* ── z-index layer 0: background images (absolute, below everything) */}
      {/* ── z-index layer 2: product animation (behind text) */}
      <ProductDropAnimation />

      {/* ── z-index layer 10+: navbars + text content (above products) */}
      {/* Navbars injected by Home.jsx */}
      {children}

      <div className="flex flex-col md:flex-row w-full h-full" style={{ position: 'relative', zIndex: 10 }}>

        {/* ── LEFT / TEXT PANEL ────────────────────────────── */}
        <div
          className="
            order-2 md:order-1
            w-full md:w-1/2
            flex flex-col justify-center
            px-5 sm:px-8 md:px-14 lg:px-20 xl:px-24
            pt-6 pb-8 md:py-0
            h-[52vh] sm:h-[55vh] md:h-full
          "
        >
          {/* Decorative tag — aria-hidden, visual only */}
          <p
            ref={tagRef}
            aria-hidden="true"
            style={{ willChange: 'transform, opacity' }}
            className="font-body font-medium text-[11px] tracking-[0.25em] uppercase text-warm-gold mb-5"
          >
            {slide.tag}
          </p>

          {/* Page H1 — changes content via DOM, not re-render */}
          <h1
            ref={titleRef}
            style={{ willChange: 'transform, opacity' }}
            className="font-heading font-normal text-plum leading-[1.0] text-[clamp(36px,6vw,82px)]"
          >
            {slide.title}
          </h1>

          {/* Subtitle heading — use p+styling to avoid h2 breaking hierarchy */}
          <p
            ref={titleItalicRef}
            role="heading"
            aria-level="2"
            style={{ willChange: 'transform, opacity' }}
            className="font-heading font-normal italic text-deep-rose leading-[1.0] text-[clamp(32px,5.5vw,76px)] -mt-1"
          >
            {slide.titleItalic}
          </p>

          {/* Decorative divider */}
          {/* <div className="w-12 h-px bg-warm-gold my-6" aria-hidden="true" /> */}

          {/* Subtitle — min 16px, font-normal (400) for legibility */}
          <p
            ref={subtitleRef}
            style={{ willChange: 'transform, opacity' }}
            className="font-body font-normal text-[15px] md:text-[16px] text-deep-rose leading-[1.75] md:leading-[1.85] max-w-sm hidden sm:block"
          >
            {slide.subtitle}
          </p>

          {/* CTA Buttons — minimum 44px tall tap targets */}
          <div
            ref={buttonsRef}
            style={{ willChange: 'transform, opacity' }}
            className="mt-5 md:mt-8 flex flex-wrap gap-3 md:gap-4"
          >
            <NavLink
              to="/contact"
              className="relative font-body font-medium text-[11px] md:text-[12px] tracking-[0.18em] uppercase text-plum px-2 py-3 min-h-[44px] inline-flex items-center after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-plum after:transition-all after:duration-500 hover:after:w-full focus-visible:outline-2 focus-visible:outline-plum focus-visible:outline-offset-2 rounded-sm"
            >
              Book Appointment
            </NavLink>
            <NavLink
              to="/gallery"
              className="relative font-body font-medium text-[11px] md:text-[12px] tracking-[0.18em] uppercase text-plum px-5 md:px-7 py-3 min-h-[44px] inline-flex items-center justify-center border border-[rgba(90,15,45,0.3)] transition-all duration-500 ease-out hover:border-plum hover:bg-[rgba(90,15,45,0.05)] hover:-translate-y-[2px] focus-visible:outline-2 focus-visible:outline-plum focus-visible:outline-offset-2"
            >
              View Portfolio
            </NavLink>
          </div>

          {/* Slide dots — 44×44px tap targets */}
          <div
            role="tablist"
            aria-label="Slideshow controls"
            className="mt-5 md:mt-8 flex items-center gap-0.5"
          >
            {SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={i === current}
                aria-label={`Show slide ${i + 1}: ${s.title} ${s.titleItalic}`}
                onClick={() => !isAnimatingRef.current && transitionTo(i)}
                className="slide-dot-btn flex items-center justify-center focus-visible:outline-2 focus-visible:outline-plum focus-visible:outline-offset-1 rounded"
              >
                <span
                  className={[
                    'slide-dot',
                    i === current
                      ? 'w-6 h-2 bg-plum'
                      : 'w-2 h-2 bg-transparent border-2 border-dusty-rose opacity-60',
                  ].join(' ')}
                />
              </button>
            ))}
          </div>
        </div>

        {/* ── RIGHT / IMAGE PANEL ───────────────────────── */}
        <figure
          className="order-1 md:order-2 w-full md:w-1/2 h-[48vh] sm:h-[50vh] md:h-full overflow-hidden relative m-0"
          aria-hidden="true"
        >
          <img
            ref={currentImgRef}
            src={slide.image}
            alt=""             /* decorative — context given by h1/subtitle */
            style={{ willChange: 'transform, opacity', objectPosition: 'center 20%', position: 'absolute', inset: 0 }}
            className="w-full h-full object-cover"
          />
          <img
            ref={nextImgRef}
            src=""
            alt=""
            aria-hidden="true"
            style={{ willChange: 'transform, opacity', objectPosition: 'center 20%', position: 'absolute', inset: 0, opacity: 0 }}
            className="w-full h-full object-cover"
          />
        </figure>

      </div>
    </section>
  )
}
