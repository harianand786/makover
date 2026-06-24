import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import LayeredPhotoCard from '../components/LayeredPhotoCard.jsx'
import img1 from '@/assets/img1.webp'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-bio', { opacity: 0, y: 32, duration: 0.85, ease: 'power2.out', scrollTrigger: { trigger: '.about-bio', start: 'top 85%' } })
      gsap.from('.skill-card', { opacity: 0, y: 24, stagger: 0.12, duration: 0.75, ease: 'power2.out', scrollTrigger: { trigger: '.skill-card', start: 'top 88%' } })
      gsap.from('.cert-stat', { opacity: 0, y: 16, stagger: 0.1, duration: 0.65, ease: 'power2.out', scrollTrigger: { trigger: '.cert-stat', start: 'top 88%' } })
    })
    return () => ctx.revert()
  }, [])

  return (
    <>
      {/* ── PAGE BANNER ── */}
      <section className="page-section" style={{ backgroundColor: 'var(--rose-section)', height: '30vh', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 56 }}>
        <div className="max-w-container mx-auto px-6 md:px-16 text-center">
          <h1 className="font-heading" style={{ fontSize: 'clamp(46px,7vw,80px)', color: 'var(--text-dark)', fontStyle: 'italic', fontWeight: 300 }}>Karthika</h1>
        </div>
      </section>

      {/* ── STORY: biography LEFT, layered card RIGHT ── */}
      <section className="page-section py-24 px-6 md:px-12" style={{ backgroundColor: 'var(--soft-bg)' }}>
        <div className="max-w-container mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-start">

          {/* Biography — LEFT */}
          <div className="about-bio">
            <h2 className="font-heading" style={{ fontSize: 'clamp(32px,3.5vw,48px)', color: 'var(--text-dark)', fontStyle: 'italic', fontWeight: 300, lineHeight: 1.2 }}>
              Where Passion Meets Craft
            </h2>
            <div style={{ width: 40, height: 1, background: 'var(--terracotta)', margin: '24px 0' }} />
            <div className="font-body space-y-5" style={{ fontSize: '1rem', lineHeight: 1.9, color: 'var(--text-mid)' }}>
              <p>I&apos;m Karthika — a professional makeup artist based in Tamil Nadu. What began as a love for beauty became a dedication to craft, comfort, and timeless detail.</p>
              <p>Over the years I&apos;ve trained across bridal, HD, airbrush, and editorial work, building a calm, premium process that feels effortless on your most meaningful days.</p>
              <p>Every face is a canvas. Every look is a story — my goal is to help you feel like yourself, elevated.</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginTop: 40 }}>
              <div className="font-heading" style={{ fontSize: 36, color: 'var(--text-dark)', fontStyle: 'italic', fontWeight: 300 }}>Karthika</div>
              <div style={{ width: 1, height: 40, background: 'var(--terracotta)' }} />
              <div className="font-body" style={{ fontSize: '0.875rem', color: 'var(--text-mid)', lineHeight: 1.7 }}>Certified Makeup Artist<br />Tamil Nadu, India</div>
            </div>
          </div>

          {/* Layered photo card — RIGHT */}
          <div className="flex justify-center md:justify-end">
            <div style={{ maxWidth: 400, width: '100%' }}>
              <LayeredPhotoCard
                src={img1}
                alt="Karthika — premium makeup artist"
                caption="Karthika / Makeup Artist"
                aspect="aspect-[3/4]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section className="page-section py-24 px-6 md:px-12" style={{ backgroundColor: 'var(--blush)' }}>
        <div className="max-w-container mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading" style={{ fontSize: 'clamp(32px,4vw,50px)', color: 'var(--text-dark)', fontStyle: 'italic', fontWeight: 300 }}>Skills & Specialties</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { t: 'Bridal Makeup', d: 'Timeless looks with premium finish.' },
              { t: 'HD Makeup', d: 'Camera-ready detail and texture.' },
              { t: 'Airbrush', d: 'Lightweight seamless base for events.' },
              { t: 'Hair Styling', d: 'Traditional & modern styling options.' },
            ].map((c) => (
              <div key={c.t} className="skill-card p-6 text-center" style={{ border: '1px solid rgba(201,150,122,0.3)' }}>
                <div className="font-heading mb-3" style={{ fontSize: 28, color: 'var(--terracotta)' }} aria-hidden="true">✦</div>
                <div className="font-heading" style={{ fontSize: 20, color: 'var(--text-dark)', fontStyle: 'italic', fontWeight: 400, lineHeight: 1.3 }}>{c.t}</div>
                <div className="font-body mt-2" style={{ fontSize: '0.4rem', color: 'var(--text-mid)', lineHeight: 1.7 }}>{c.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CREDENTIALS ── */}
      <section className="page-section py-12" style={{ backgroundColor: '#5A0F2D' }}>
        <div className="max-w-container mx-auto px-6 md:px-12 flex flex-wrap justify-center gap-12 text-center">
          {[{ n: '8+', l: 'Years' }, { n: '500+', l: 'Brides' }, { n: '✓', l: 'Certified Artist' }, { n: '★', l: 'Award Winner' }].map((s) => (
            <div key={s.l} className="cert-stat">
              <div className="font-heading" aria-hidden="true" style={{ fontSize: 40, color: 'var(--terracotta)', fontStyle: 'italic', fontWeight: 300, lineHeight: 1 }}>{s.n}</div>
              <div className="font-body text-xs tracking-widest uppercase mt-2" style={{ color: 'var(--on-dark)' }}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
