import { useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import LayeredPhotoCard from '../components/LayeredPhotoCard.jsx'
import makeup1 from '@/assets/makeup_1.webp'
import makeup2 from '@/assets/makeup2.webp'
import makeup3 from '@/assets/makeup3.webp'
// import makeup4 from '@/assets/makeup4.webp'
// import makeup5 from '@/assets/makeup5.webp'
// import makeup6 from '@/assets/makeup4.webp'
gsap.registerPlugin(ScrollTrigger)

const SERVICES = [
  { title: 'Bridal Makeup', price: '₹18,000', label: 'Bridal', img: makeup1, desc: 'Luxury bridal artistry crafted for timeless elegance.' },
  { title: 'Engagement', price: '₹5,000', label: 'Engagement', img: makeup2, desc: 'Elegant, camera-ready looks for your special evening.' },
  { title: 'Party & Reception', price: '₹3,500', label: 'Party', img: makeup3, desc: 'Glamorous looks designed to last through every celebration.' },
  { title: 'Editorial & Shoot', price: '₹4,500', label: 'Editorial', img: makeup1, desc: 'Creative, high-fashion looks crafted for photographers and brands.' },
  { title: 'HD Makeup', price: '₹4,000', label: 'HD', img: makeup3, desc: 'Flawless finish engineered for cameras and close-ups.' },
  { title: 'Hair Styling', price: '₹2,500', label: 'Hair', img: makeup2, desc: 'Traditional and contemporary styles for every occasion.' },
]

const PACKAGES = [
  { tag: 'VALUE', name: 'Bridal Essential', price: 'From ₹12,000', features: ['✓ Bridal Makeup', '✓ Hair Styling', '✓ Basic drape'] },
  { tag: 'POPULAR', name: 'Complete Bridal', price: 'From ₹18,000', features: ['✓ Bridal Makeup + Trial', '✓ Hair Styling', '✓ Premium drape'] },
  { tag: 'PREMIUM', name: 'Premium Shoot', price: 'From ₹15,000', features: ['✓ Editorial Makeup', '✓ Hair Styling', '✓ On-set touch-ups'] },
]

export default function Services() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      const svcTl = gsap.timeline({ scrollTrigger: { trigger: '.svc-card', start: 'top 87%' } });
      svcTl.from('.svc-card', { opacity: 0, y: 60, duration: 1, stagger: 0.15, ease: 'back.out(1.5)' })
           .to('.svc-card', { y: -12, duration: 2.5, ease: 'sine.inOut', stagger: { each: 0.4, repeat: -1, yoyo: true } });

      const pkgTl = gsap.timeline({ scrollTrigger: { trigger: '.pkg-card', start: 'top 88%' } });
      pkgTl.from('.pkg-card', { opacity: 0, y: 60, duration: 1, stagger: 0.15, ease: 'back.out(1.5)' })
           .to('.pkg-card', { y: -10, duration: 2.2, ease: 'sine.inOut', stagger: { each: 0.3, repeat: -1, yoyo: true } });
    })
    return () => ctx.revert()
  }, [])

  return (
    <>
      {/* ── BANNER ── */}
      <section className="page-section" style={{ backgroundColor: 'var(--blush)', height: '40vh', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 56 }}>
        <div className="max-w-container mx-auto px-6 md:px-16 text-center">
          <h1 className="font-heading" style={{ fontSize: 'clamp(46px,7vw,80px)', color: 'var(--text-dark)', fontStyle: 'italic', fontWeight: 300 }}>My Services</h1>
        </div>
      </section>

      {/* ── INTRO SPLIT — layered card LEFT, text RIGHT ── */}
      <section className="page-section py-24 px-6 md:px-12" style={{ backgroundColor: 'var(--soft-bg)' }}>
        <div className="max-w-container mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

          {/* Layered photo card — LEFT */}
          <div className="flex justify-center md:justify-start">
            <div style={{ maxWidth: 400, width: '100%' }}>
              <LayeredPhotoCard src={makeup1} alt="Karthika makeup artistry" caption="Karthika / Makeup Artist" aspect="aspect-[3/4]" />
            </div>
          </div>

          {/* CTA text — RIGHT */}
          <div>
            <h2 className="font-heading" style={{ fontSize: 'clamp(32px,4vw,50px)', color: 'var(--text-dark)', fontStyle: 'italic', fontWeight: 300, lineHeight: 1.15 }}>
              Every Look, Crafted<br />with Intention
            </h2>
            <div style={{ width: 40, height: 1, background: 'var(--terracotta)', margin: '24px 0' }} />
            <p className="font-body" style={{ fontSize: '1rem', lineHeight: 1.9, color: 'var(--text-mid)' }}>
              From bridal artistry to editorial precision, each service is designed to feel premium, comfortable, and camera-ready — while staying true to you.
            </p>
            <NavLink to="/contact" className="btn-outline-luxury" style={{ marginTop: 32, display: 'inline-block' }}>Book a Consultation</NavLink>
          </div>
        </div>
      </section>

      {/* ── SERVICES GRID — layered card on each ── */}
      <section className="page-section py-24 px-6 md:px-12" style={{ backgroundColor: 'var(--blush)' }}>
        <div className="max-w-container mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading" style={{ fontSize: 'clamp(32px,4vw,50px)', color: 'var(--text-dark)', fontStyle: 'italic', fontWeight: 300 }}>What I Offer</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.map((s) => (
              <div key={s.title} className="svc-card overflow-hidden" style={{ backgroundColor: 'var(--cream)', border: '1px solid rgba(201,150,122,0.2)' }}>
                {/* Layered photo card per service */}
                <div className="px-6 pt-6">
                  <LayeredPhotoCard src={s.img} alt={`${s.title} by Karthika`} caption={s.label} aspect="aspect-[4/3]" />
                </div>
                <div className="p-6">
                  <h3 className="font-heading" style={{ fontSize: 22, color: 'var(--text-dark)', fontStyle: 'italic', fontWeight: 400 }}>{s.title}</h3>
                  {/* FIXED: use terracotta-dk for AA contrast on small text */}
                  <p className="font-body mt-1" style={{ fontSize: '0.875rem', color: 'var(--terracotta-dk)', fontWeight: 500 }}>{s.price}</p>
                  <div style={{ width: 32, height: 1, background: 'var(--terracotta)', opacity: 0.5, margin: '12px 0' }} />
                  <p className="font-body" style={{ fontSize: '0.875rem', lineHeight: 1.8, color: 'var(--text-mid)' }}>{s.desc}</p>
                  <NavLink to="/contact" className="font-body text-xs uppercase tracking-widest" style={{ display: 'inline-block', marginTop: 16, color: 'var(--terracotta-dk)', cursor: 'pointer' }}>Enquire Now →</NavLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PACKAGES ── */}
      <section className="page-section py-24 px-6 md:px-12" style={{ backgroundColor: '#5A0F2D' }}>
        <div className="max-w-container mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading" style={{ fontSize: 'clamp(32px,4vw,50px)', color: 'var(--cream)', fontStyle: 'italic', fontWeight: 300 }}>Combo Packages</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PACKAGES.map((p) => (
              <div key={p.name} className="pkg-card p-8" style={{ border: '1px solid rgba(201,150,122,0.3)' }}>
                <div className="font-body text-[10px] tracking-widest uppercase px-3 py-1 inline-block mb-4" style={{ backgroundColor: 'var(--terracotta)', color: 'var(--cream)' }}>{p.tag}</div>
                <div className="font-heading" style={{ fontSize: 30, color: 'var(--on-dark)', fontStyle: 'italic', fontWeight: 300 }}>{p.name}</div>
                <p className="font-body mt-2" style={{ fontSize: '0.875rem', color: 'var(--terracotta)' }}>{p.price}</p>
                <div style={{ width: 40, height: 1, background: 'rgba(201,150,122,0.4)', margin: '20px 0' }} />
                <ul className="flex flex-col gap-2 list-none m-0 p-0" aria-label={`${p.name} features`}>
                  {p.features.map(f => <li key={f} className="font-body" style={{ fontSize: '0.875rem', color: 'var(--on-dark-mid)' }}>{f}</li>)}
                </ul>
                <NavLink to="/contact" className="btn-outline-luxury" style={{ marginTop: 32, display: 'inline-block', width: '100%', textAlign: 'center', borderColor: 'var(--terracotta)', color: 'var(--cream)' }}>
                  Book This Package
                </NavLink>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
