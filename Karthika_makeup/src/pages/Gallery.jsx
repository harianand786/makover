import { useEffect, useState, useRef, useCallback } from 'react'
import useSWR from 'swr'
import useSWRInfinite from 'swr/infinite'
import axios from 'axios'
import { useLockBodyScroll } from '../hooks/useLockBodyScroll.js'

// Simple fetcher for SWR
const fetcher = url => axios.get(url).then(res => res.data)

function Lightbox({ open, items, index, onClose, onPrev, onNext }) {
  useLockBodyScroll(open)
  useEffect(() => {
    if (!open) return
    const handler = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, onClose, onPrev, onNext])

  if (!open) return null
  const item = items[index]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: 'rgba(46,26,24,0.96)' }}>
      <button type="button" className="absolute inset-0 cursor-default" aria-label="Close overlay" onClick={onClose} />
      <div className="relative z-10 w-full px-6">
        <button type="button" onClick={onClose} className="absolute top-6 right-6 font-body text-[20px] hover:opacity-60" style={{ color: 'var(--cream)' }} aria-label="Close">✕</button>
        <button type="button" onClick={onPrev} className="absolute left-4 top-1/2 -translate-y-1/2 font-body text-[32px] hover:opacity-60" style={{ color: 'var(--cream)' }} aria-label="Previous">‹</button>
        <button type="button" onClick={onNext} className="absolute right-4 top-1/2 -translate-y-1/2 font-body text-[32px] hover:opacity-60" style={{ color: 'var(--cream)' }} aria-label="Next">›</button>
        {item && (
          <img src={item.src} alt={item.alt || 'Gallery image'} className="mx-auto max-w-3xl max-h-[85vh] object-contain" />
        )}
      </div>
    </div>
  )
}

export default function Gallery() {
  const [active, setActive] = useState('All')
  const [lightboxOpen, setOpen] = useState(false)
  const [lightboxIndex, setIndex] = useState(0)

  // -- SWR FETCH CATEGORIES --
  const { data: categoriesResponse } = useSWR('/api/public/categories', fetcher)
  const dynamicCategories = ['All', ...(categoriesResponse?.data?.map(c => c.name) || [])]

  // -- SWR INFINITE SCROLL FETCHING --
  const getKey = (pageIndex, previousPageData) => {
    // Reached the end
    if (previousPageData && !previousPageData.has_more) return null;
    
    const cursor = previousPageData ? previousPageData.next_cursor : '';
    // Call our Laravel API
    return `/api/public/gallery?category=${encodeURIComponent(active)}&cursor=${cursor || ''}`;
  }

  const { data, error, size, setSize, isValidating } = useSWRInfinite(getKey, fetcher, {
    revalidateFirstPage: false,
    persistSize: true
  })

  // Flatten the paginated data into a single array
  const filtered = data ? data.map(page => page.data).flat() : []
  
  const isLoadingInitialData = !data && !error;
  const isLoadingMore = isLoadingInitialData || (size > 0 && data && typeof data[size - 1] === "undefined");
  const isEmpty = data?.[0]?.data.length === 0;
  const isReachingEnd = isEmpty || (data && data[data.length - 1]?.has_more === false);

  // -- INTERSECTION OBSERVER FOR INFINITE SCROLL --
  const observerTarget = useRef(null);

  useEffect(() => {
    const target = observerTarget.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !isReachingEnd && !isLoadingMore) {
          setSize(size + 1);
        }
      },
      { rootMargin: '400px' } // Trigger load slightly before they reach the bottom
    );

    observer.observe(target);
    return () => observer.unobserve(target);
  }, [isReachingEnd, isLoadingMore, size, setSize]);


  // -- LIGHTBOX CONTROLS --
  const open = (i) => { setIndex(i); setOpen(true) }
  const close = () => setOpen(false)
  const prev = () => setIndex(i => (i - 1 + filtered.length) % filtered.length)
  const next = () => setIndex(i => (i + 1) % filtered.length)

  return (
    <>
      {/* ── BANNER ── */}
      <section className="page-section" style={{ backgroundColor: 'var(--soft-bg)', height: '30vh', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 56 }}>
        <div className="max-w-container mx-auto px-6 md:px-16 text-center">
          <h1 className="font-heading" style={{ fontSize: 'clamp(46px,7vw,80px)', color: 'var(--text-dark)', fontStyle: 'italic', fontWeight: 300 }}>My Portfolio</h1>
        </div>
      </section>

      {/* ── FILTER BAR ── */}
      <section className="page-section py-10" style={{ backgroundColor: 'var(--soft-bg)' }}>
        <div className="max-w-container mx-auto px-6 md:px-12">
          <div className="flex flex-wrap justify-center gap-3">
            {dynamicCategories.map((c) => (
              <button
                key={c} type="button" 
                onClick={() => {
                  setActive(c);
                  setSize(1); // Reset pagination on filter change
                }}
                className="font-body text-xs tracking-widest uppercase px-6 py-2.5 transition-all duration-200"
                style={{
                  border: '1px solid',
                  borderColor: c === active ? 'var(--terracotta)' : 'rgba(201,150,122,0.4)',
                  background: c === active ? 'var(--terracotta)' : 'transparent',
                  color: c === active ? 'var(--cream)' : 'var(--text-mid)',
                }}
              >{c}</button>
            ))}
          </div>
        </div>
      </section>

      {/* ── MASONRY GRID ── */}
      <section className="page-section pb-24 px-6 md:px-12" style={{ backgroundColor: 'var(--blush)', minHeight: '50vh' }}>
        <div className="max-w-container mx-auto">
          
          {isEmpty && !isLoadingInitialData && (
            <div className="text-center py-20 font-body text-[14px] text-warm-gold tracking-wide">
              No images found in this category.
            </div>
          )}

          <div className="columns-2 md:columns-3 lg:columns-4 gap-4">
            {filtered.map((item, idx) => (
              <button
                type="button" key={item.id}
                onClick={() => open(idx)}
                className="break-inside-avoid mb-4 overflow-hidden group relative cursor-pointer w-full text-left"
                aria-label={`Open: ${item.alt}`}
                style={{ animation: 'fadeIn 0.6s ease-out' }}
              >
                <img 
                  src={item.src} 
                  alt={item.alt} 
                  loading="lazy" 
                  decoding="async"
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.04]" 
                />
                <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: 'rgba(59,42,42,0.45)' }}>
                  <span className="font-body text-[28px]" style={{ color: 'var(--cream)' }}>+</span>
                </span>
              </button>
            ))}
          </div>

          {/* Loader & Intersection Target */}
          <div ref={observerTarget} className="flex justify-center py-12">
            {isLoadingMore && (
              <div className="font-body text-[12px] tracking-widest uppercase text-dusty-rose animate-pulse">
                Loading...
              </div>
            )}
          </div>
          
        </div>
      </section>

      <Lightbox open={lightboxOpen} items={filtered} index={lightboxIndex} onClose={close} onPrev={prev} onNext={next} />
      
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  )
}
