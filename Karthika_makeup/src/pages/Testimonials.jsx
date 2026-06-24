import { useEffect, useMemo, useState } from 'react'
import { SectionWrapper } from '../components/SectionWrapper.jsx'
import { cn } from '../utils/cn.js'
import { featuredTestimonials, reviewCards } from '../data/testimonials.js'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js'
import img2 from '@/assets/img2.webp'

const container = 'max-w-container mx-auto px-6 md:px-12'

function HeroBanner() {
  return (
    <section className="relative h-[30vh] bg-petal flex items-end pb-12 justify-center">
      <div className={`${container} px-6 md:px-16 text-center`}>
        <h1 className="font-heading font-normal italic text-[60px] text-plum mt-2">
          Kind Words
        </h1>
      </div>
    </section>
  )
}

function Stars({ count = 5 }) {
  const stars = useMemo(() => '★'.repeat(count), [count])
  return (
    <div className="font-body text-[14px] text-warm-gold tracking-wide">
      {stars}
    </div>
  )
}

export default function Testimonials() {
  const reduce = usePrefersReducedMotion()
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (reduce) return
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % featuredTestimonials.length)
    }, 5000)
    return () => window.clearInterval(id)
  }, [reduce])

  const current = featuredTestimonials[active]

  return (
    <>
      <HeroBanner />

      {/* FEATURED */}
      <section className="bg-rose-blush">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="min-h-[500px]">
            <img
              src={img2}
              alt="Client portrait"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>

          <div className="bg-cream p-10 md:p-16 flex flex-col justify-center">
            <button
              type="button"
              className="w-12 h-12 border border-dusty-rose inline-flex items-center justify-center mb-6"
              aria-label="Play testimonial video (UI only)"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 7l10 5-10 5V7Z" fill="currentColor" className="text-plum" />
              </svg>
            </button>
            <div className="font-body font-light text-[12px] text-dusty-rose mb-8">
              Watch Testimonial Video
            </div>
            <div className="font-heading text-[100px] text-petal leading-none">
              "
            </div>
            <p className="font-heading font-normal italic text-[20px] text-plum leading-[1.8] -mt-8">
              {current.quote}
            </p>

            <div className="mt-8 flex items-center gap-4">
              <img
                src={current.image}
                alt=""
                aria-hidden="true"
                className="w-12 h-12 rounded-full border-2 border-dusty-rose object-cover"
                loading="lazy"
              />
              <div>
                <div className="font-body font-medium text-[14px] text-plum">
                  {current.name}
                </div>
                <div className="font-body font-light text-[12px] text-dusty-rose mt-0.5">
                  {current.role}
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-2">
              {featuredTestimonials.map((t, i) => {
                const isActive = i === active
                return (
                  <button
                    key={t.id}
                    type="button"
                    aria-label={`Show testimonial ${i + 1}`}
                    onClick={() => setActive(i)}
                    className={cn(
                      'w-2 h-2 rounded-full border border-dusty-rose transition-colors duration-200',
                      isActive ? 'bg-plum border-plum' : 'bg-transparent',
                    )}
                  />
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS GRID */}
      <SectionWrapper className="bg-ivory">
        <div className={container}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviewCards.map((r) => (
              <div
                key={r.id}
                className="bg-cream border border-petal p-8"
              >
                <Stars count={r.stars} />
                <p className="mt-4 font-heading font-normal italic text-[17px] text-deep-rose leading-[1.8]">
                  {r.quote}
                </p>
                <div className="mt-6 flex items-center gap-3 border-t border-petal pt-4">
                  <div className="w-9 h-9 bg-plum rounded-full text-center font-body font-normal text-[12px] text-petal leading-9">
                    {r.name
                      .split(' ')
                      .map((p) => p[0])
                      .slice(0, 2)
                      .join('')
                      .toUpperCase()}
                  </div>
                  <div className="font-body font-normal text-[13px] text-plum">
                    {r.name}
                  </div>
                  <div className="ml-auto font-body font-light text-[10px] tracking-[0.06em] text-dusty-rose">
                    {r.service}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* RATING SUMMARY */}
      <section className="bg-plum py-12">
        <div className={`${container} grid grid-cols-2 md:grid-cols-4 gap-8 text-center`}>
          {[
            { n: '4.9★', l: 'Rating' },
            { n: '500+', l: 'Reviews' },
            { n: '100%', l: 'Recommended' },
            { n: '8+', l: 'Years' },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-heading font-normal text-[40px] text-warm-gold">
                {s.n}
              </div>
              <div className="mt-1 font-body font-light text-[10px] tracking-[0.06em] text-petal opacity-70">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

