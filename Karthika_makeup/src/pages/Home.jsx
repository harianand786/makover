import { useRef, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import HeroSlider from '../components/HeroSlider.jsx'
import LayeredPhotoCard from '../components/LayeredPhotoCard.jsx'
import NavbarHero from '../components/NavbarHero.jsx'
import NavbarSticky from '../components/NavbarSticky.jsx'
import bridal2 from '@/assets/bridal_2.webp'
import bridal1 from '@/assets/bridal_1.webp'
import img1 from '@/assets/img1.webp'
import img2 from '@/assets/img2.webp'
import img3 from '@/assets/img3.webp'

gsap.registerPlugin(ScrollTrigger)

const isMobile = () => window.innerWidth <= 768

const PRICING = [
  { service: 'Bridal Makeup', price: '₹18,000', desc: 'Our stylist consults & delivers you a precision bridal makeup.' },
  { service: 'Hair Makeup', price: '₹3,000', desc: 'Our stylist consults & delivers you a precision hair makeup.' },
  { service: 'Face Makeup', price: '₹3,500', desc: 'Our stylist consults & delivers you a precision face makeup.' },
  { service: 'Event Makeup', price: '₹8,000', desc: 'Our stylist consults & delivers you a precision event makeup.' },
  { service: 'Hair Color', price: '₹4,500', desc: 'Our stylist consults & delivers you a precision hair color.' },
  { service: 'Nails', price: '₹2,500', desc: 'Our stylist consults & delivers you a precision nail service.' },
]

const STATS = [
  { n: '500+', l: 'Brides' },
  { n: '8+', l: 'Years Experience' },
  { n: '50+', l: 'Signature Looks' },
  { n: '100%', l: 'Satisfaction' },
]

const SERVICES = [
  { title: 'Bridal Makeup', img: img1, desc: 'Radiant, timeless bridal looks for comfort and camera.' },
  { title: 'Party & Occasion', img: img2, desc: 'Glamorous finishes that stay fresh through every celebration.' },
  { title: 'Editorial & Shoot', img: img3, desc: 'Creative looks with precision for photographers and brands.' },
]

export default function Home() {
  const heroNavRef = useRef(null)
  const stickyNavRef = useRef(null)

  /* Dual navbar scroll */
  useEffect(() => {
    const mobile = isMobile()
    if (mobile) {
      if (heroNavRef.current) gsap.set(heroNavRef.current, { opacity: 0, pointerEvents: 'none' })
      if (stickyNavRef.current) gsap.set(stickyNavRef.current, { opacity: 1, y: 0 })
      return
    }
    gsap.set(heroNavRef.current, { opacity: 1, y: 0 })
    gsap.set(stickyNavRef.current, { opacity: 0, y: -60 })
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 'top top-=50',
        onEnter: () => {
          gsap.to(heroNavRef.current, { opacity: 0, y: -24, duration: 0.45, ease: 'power2.out', pointerEvents: 'none' })
          gsap.to(stickyNavRef.current, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', pointerEvents: 'auto' })
        },
        onLeaveBack: () => {
          gsap.to(heroNavRef.current, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', pointerEvents: 'auto' })
          gsap.to(stickyNavRef.current, { opacity: 0, y: -60, duration: 0.40, ease: 'power2.in', pointerEvents: 'none' })
        },
      })
    })
    return () => ctx.revert()
  }, [])

  /* Scroll reveals */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.stat-item', {
        opacity: 0, y: 20, stagger: 0.12, duration: 0.7, ease: 'power2.out',
        scrollTrigger: { trigger: '.stat-item', start: 'top 88%', once: true },
      })
      gsap.from('.about-reveal', {
        opacity: 0, y: 32, duration: 0.85, ease: 'power2.out',
        scrollTrigger: { trigger: '.about-reveal', start: 'top 85%', once: true },
      })
      gsap.from('.svc-preview', {
        opacity: 0, y: 30, stagger: 0.1, duration: 0.6, ease: 'power2.out',
        scrollTrigger: { trigger: '.svc-preview', start: 'top 85%', once: true },
      })
      gsap.from('.pricing-row', {
        opacity: 0, y: 16, stagger: 0.08, duration: 0.6, ease: 'power2.out',
        scrollTrigger: { trigger: '.pricing-row', start: 'top 85%', once: true },
      })
      gsap.from('.testi-quote', {
        opacity: 0, y: 24, duration: 0.9, ease: 'power2.out',
        scrollTrigger: { trigger: '.testi-quote', start: 'top 88%', once: true },
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────── */}
      <HeroSlider>
        <NavbarHero ref={heroNavRef} />
        <NavbarSticky ref={stickyNavRef} />
      </HeroSlider>

      {/* ── STATS BAR ─────────────────────────────────────────── */}
      <section
        aria-label="At a glance"
        className="page-section py-10 md:py-12 px-4 sm:px-6 md:px-8"
        style={{ backgroundColor: '#5A0F2D' }}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center">
          {STATS.map((s, i) => (
            <div
              key={s.l}
              className="stat-item py-2"
              style={{
                /* Only show dividers on md+ to avoid overflow on 2-col mobile */
                borderRight: undefined,
              }}
            >
              <div
                aria-hidden="true"
                className="font-heading"
                style={{ fontSize: 'clamp(32px,5vw,52px)', color: '#F5B8A0', fontStyle: 'italic', fontWeight: 400, lineHeight: 1 }}
              >
                {s.n}
              </div>
              <div
                className="font-body font-medium mt-2"
                style={{ fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(253,248,244,0.85)' }}
              >
                <span className="sr-only">{s.n} </span>{s.l}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT TEASER ──────────────────────────────────────── */}
      <section
        className="page-section py-16 md:py-24 px-4 sm:px-6 md:px-12"
        style={{ backgroundColor: 'var(--blush)' }}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">

          {/* Photo card — centered on mobile */}
          <div className="flex justify-center md:justify-start">
            <div className="w-full max-w-[340px] sm:max-w-[380px] md:max-w-[420px]">
              <LayeredPhotoCard
                src={bridal2}
                alt="Karthika — professional bridal makeup artist portrait"
                caption="Karthika / Makeup Artist"
                aspect="aspect-[3/4]"
              />
            </div>
          </div>

          {/* Text — centered on mobile */}
          <div className="about-reveal text-center md:text-left">
            <h2
              className="font-heading"
              style={{ fontSize: 'clamp(30px,4vw,54px)', color: 'var(--text-dark)', fontStyle: 'italic', fontWeight: 400, lineHeight: 1.15 }}
            >
              Passion for Beauty,<br />Artistry in Every Stroke
            </h2>
            <div
              aria-hidden="true"
              className="mx-auto md:mx-0"
              style={{ width: 40, height: 1, background: 'var(--terracotta)', margin: '20px auto' }}
            />
            <p className="font-body" style={{ fontStyle: 'italic', fontSize: '1rem', lineHeight: 1.9, color: 'var(--text-mid)' }}>
              I am Karthika, a professional makeup artist based in Tamil Nadu with over 8 years of experience in bridal, editorial, and occasion makeup.
            </p>
            <p className="font-body mt-4" style={{ fontStyle: 'italic', fontSize: '1rem', lineHeight: 1.9, color: 'var(--text-mid)' }}>
              From soft bridal elegance to high-impact editorial glam — I create premium looks that feel comfortable, timeless, and truly you.
            </p>
            <div className="flex justify-center md:justify-start mt-7">
              <NavLink
                to="/about"
                className="font-heading inline-flex items-center"
                style={{ color: 'var(--text-dark)', borderBottom: '2px solid var(--terracotta)', fontStyle: 'italic', fontSize: '1rem', minHeight: 44, paddingBottom: 4 }}
              >
                Read My Story →
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES PREVIEW ──────────────────────────────────── */}
      <section
        className="page-section py-16 md:py-24 px-4 sm:px-6 md:px-12"
        style={{ backgroundColor: 'var(--soft-bg)' }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 md:mb-16">
            <h2
              className="font-heading"
              style={{ fontSize: 'clamp(32px,4vw,52px)', color: 'var(--text-dark)', fontStyle: 'italic', fontWeight: 300 }}
            >
              My Services
            </h2>
          </div>

          {/* 1 col mobile → 2 col sm → 3 col md */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {SERVICES.map((card) => (
              <article
                key={card.title}
                className="svc-preview overflow-hidden"
                style={{ backgroundColor: 'var(--cream)' }}
              >
                <LayeredPhotoCard
                  src={card.img}
                  alt={`${card.title} makeup by Karthika — luxury editorial look`}
                  aspect="aspect-[4/3]"
                />
                <div className="p-5 md:p-7">
                  <h3 className="font-heading" style={{ fontSize: '1.4rem', color: 'var(--text-dark)', fontStyle: 'italic', fontWeight: 400 }}>
                    {card.title}
                  </h3>
                  <div aria-hidden="true" style={{ width: 32, height: 1, background: 'var(--terracotta)', margin: '12px 0' }} />
                  <p className="font-body" style={{ fontStyle: 'italic', fontSize: '1rem', lineHeight: 1.8, color: 'var(--text-mid)' }}>
                    {card.desc}
                  </p>
                  <NavLink
                    to="/services"
                    className="font-body font-medium inline-flex items-center"
                    style={{ marginTop: 18, color: 'var(--text-dark)', fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', borderBottom: '1px solid var(--terracotta)', paddingBottom: 2, minHeight: 44 }}
                    aria-label={`View details about ${card.title}`}
                  >
                    View Details
                  </NavLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── PARALLAX PRICING ──────────────────────────────────── */}
      <section
        className="parallax-section page-section"
        style={{ backgroundImage: `url(${bridal1})`, minHeight: 'auto' }}
      >
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(245,237,232,0.82)', zIndex: 0 }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-16 md:py-24" style={{ zIndex: 1 }}>
          <div className="text-center mb-10 md:mb-14">
            <h2 className="font-heading" style={{ fontSize: 'clamp(36px,5vw,68px)', color: 'var(--text-dark)', fontStyle: 'italic', fontWeight: 400 }}>
              Pricing Plan
            </h2>
          </div>
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-20 gap-y-8 md:gap-y-10 max-w-4xl mx-auto">
            {PRICING.map((item) => (
              <div key={item.service} className="pricing-row">
                <div className="price-row mb-1">
                  <dt className="price-row__name">{item.service}</dt>
                  <span aria-hidden="true" className="price-row__dots" />
                  <dd className="price-row__price">{item.price}</dd>
                </div>
                <p className="font-body" style={{ fontStyle: 'italic', fontSize: '1rem', color: 'var(--text-mid)', lineHeight: 1.7 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </dl>
          <div className="text-center mt-10 md:mt-14">
            <NavLink to="/services" className="btn-outline-luxury">View All Services</NavLink>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIAL TEASER ────────────────────────────────── */}
      <section
        aria-label="Client testimonial"
        className="page-section py-16 md:py-24 px-4 sm:px-6 text-center"
        style={{ backgroundColor: 'var(--rose-section)' }}
      >
        <div className="max-w-2xl mx-auto testi-quote">
          <div
            aria-hidden="true"
            className="font-heading select-none"
            style={{ fontSize: 'clamp(80px,14vw,160px)', color: 'rgba(201,150,122,0.22)', lineHeight: 0.9, marginBottom: 16 }}
          >
            &ldquo;
          </div>
          <blockquote cite="https://karthikamakeup.com/testimonials">
            <p className="font-heading" style={{ fontSize: 'clamp(17px,2.5vw,24px)', color: 'var(--text-dark)', fontStyle: 'italic', fontWeight: 400, lineHeight: 1.75 }}>
              Karthika made me feel like the most beautiful version of myself on my wedding day. Pure magic.
            </p>
            <footer className="mt-6 md:mt-7">
              <cite className="font-body not-italic" style={{ fontSize: '0.875rem', color: 'var(--text-mid)', letterSpacing: '0.08em' }}>
                &mdash; Priya S. &middot; Bride &middot; Chennai
              </cite>
            </footer>
          </blockquote>
          <div className="mt-8 md:mt-10">
            <NavLink to="/testimonials" className="btn-outline-luxury">Read All Reviews</NavLink>
          </div>
        </div>
      </section>

      {/* ── BOOKING CTA ───────────────────────────────────────── */}
      <section
        aria-labelledby="cta-heading"
        className="page-section py-16 md:py-20 px-4 sm:px-6 md:px-8 text-center"
        style={{ backgroundColor: '#5A0F2D' }}
      >
        <div className="max-w-7xl mx-auto">
          <div aria-hidden="true" style={{ width: 64, height: 1, background: 'var(--terracotta)', margin: '0 auto 28px' }} />
          <h2
            id="cta-heading"
            className="font-heading"
            style={{ fontSize: 'clamp(26px,4vw,46px)', color: 'var(--cream)', fontStyle: 'italic', fontWeight: 400 }}
          >
            Ready to Transform Your Look?
          </h2>
          <p
            className="font-body mt-4 md:mt-5 max-w-lg mx-auto"
            style={{ fontSize: '1rem', color: 'rgba(253,248,244,0.9)', lineHeight: 1.8 }}
          >
            Whether it&apos;s your wedding day, a special occasion, or a photoshoot — let&apos;s create something beautiful together.
          </p>
          <div className="mt-8 md:mt-10">
            <NavLink to="/contact" className="btn-outline-luxury btn-outline-luxury--light">
              Book Now
            </NavLink>
          </div>
        </div>
      </section>
    </>
  )
}
