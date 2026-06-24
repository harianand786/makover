/**
 * ProductDropAnimation.jsx
 * ────────────────────────────────────────────────────────────────
 * Cinematic Dior-inspired hero product drop animation.
 *
 *  • GSAP handles entrance + idle float sequencing
 *  • Three.js renders ambient dust-particle atmosphere
 *  • Mouse-parallax: products shift toward the cursor on hover
 *    using GSAP quickTo for buttery smooth lerp — no jitter
 *  • Runs ONCE on mount; respects prefers-reduced-motion
 *  • Pointer-events: container detects mouse, canvas/imgs stay none
 *    so they NEVER block hero text, CTAs, or navbars
 * ────────────────────────────────────────────────────────────────
 */
import { useRef, useEffect, useCallback } from 'react'
import { gsap } from 'gsap'
import * as THREE from 'three'
// import brushImg from '../assets/luxury_brush.png'
import lipstickImg from '../assets/luxury_lipstick.webp'
import perfumeImg from '../assets/luxury_perfume.webp'
import leavesImg from '../assets/leaves.webp'
import leave1Img from '../assets/leave1.webp'


/* ── Detect motion preference ─────────────────────────────── */
const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ── Product definitions ──────────────────────────────────── */
/*  parallaxStrength: how far (px) a product moves on full-edge hover  *
 *  depth controls opacity; parallax magnified for closer products      */
const PRODUCTS = [

  {
    id: 'perfume',
    src: perfumeImg,
    alt: '',
    finalX: '25vw',
    finalY: '60vh',
    width: '14vw',
    maxWidth: '200px',
    minWidth: '108px',
    rotate: -18,
    entryRotate: -8,
    depth: 1,
    blur: 0,
    delay: 0.9,
    parallaxStrength: 10,   // weakest — farthest away
  },

  {
    id: 'leaves',
    src: leavesImg,
    alt: '',
    finalX: '30vw',
    finalY: '38vh',
    width: '14vw',
    maxWidth: '200px',
    minWidth: '108px',
    rotate: -50,
    entryRotate: -8,
    depth: 1,
    blur: 0,
    delay: 0.9,
    parallaxStrength: 10,   // weakest — farthest away
  },

  {
    id: 'leave1',
    src: leave1Img,
    alt: '',
    finalX: '10vw',
    finalY: '70vh',
    width: '14vw',
    maxWidth: '200px',
    minWidth: '108px',
    rotate: -75,
    entryRotate: -8,
    depth: 1,
    blur: 0,
    delay: 0.9,
    parallaxStrength: 10,   // weakest — farthest away
  },

  {
    id: 'leave1',
    src: leave1Img,
    alt: '',
    finalX: '35vw',
    finalY: '70vh',
    width: '14vw',
    // bottom leave
    maxWidth: '200px',
    minWidth: '108px',
    rotate: 75,
    entryRotate: -8,
    depth: 1,
    blur: 0,
    delay: 0.9,
    parallaxStrength: 10,   // weakest — farthest away
  },





  // {
  //   id: 'brush',
  //   src: brushImg,
  //   alt: '',
  //   finalX: '15vw',
  //   finalY: '72vh',
  //   width: '20vw',
  //   maxWidth: '260px',
  //   minWidth: '130px',
  //   rotate: -8,
  //   entryRotate: -48,
  //   depth: 1,
  //   blur: 0,
  //   delay: 0.15,
  //   parallaxStrength: 28,   // px — strongest for closest product
  // },
  {
    id: 'lipstick',
    src: lipstickImg,
    alt: '',
    finalX: '-1vw',
    finalY: '25vh',
    width: '11vw',
    maxWidth: '160px',
    minWidth: '90px',
    rotate: 12,
    entryRotate: 28,
    depth: 0.5,
    // left side differant flower 
    blur: 0,
    delay: 0.55,
    parallaxStrength: 18,
  },
  {
    id: 'perfume',
    src: perfumeImg,
    alt: '',
    finalX: '22vw',
    finalY: '10vh',
    width: '14vw',
    maxWidth: '200px',
    minWidth: '108px',
    rotate: -8,
    entryRotate: -18,
    depth: 1,
    // top flower
    blur: 0,
    delay: 0.9,
    parallaxStrength: 10,   // weakest — farthest away
  },

  {
    id: 'perfume',
    src: perfumeImg,
    alt: '',
    finalX: '58vw',
    finalY: '25vh',
    width: '14vw',
    maxWidth: '200px',
    minWidth: '108px',
    rotate: -18,
    entryRotate: -8,
    depth: 0.5,
    blur: 0,
    delay: 0.9,
    parallaxStrength: 10,   // weakest — farthest away
  },

  // {
  //   id: 'perfume',
  //   src: perfumeImg,
  //   alt: '',
  //   finalX: '61vw',
  //   finalY: '45vh',
  //   width: '14vw',
  //   maxWidth: '200px',
  //   minWidth: '108px',
  //   rotate: -18,
  //   entryRotate: -8,
  //   depth: 0.5,
  //   blur: 0,
  //   delay: 0.9,
  //   parallaxStrength: 10,   // weakest — farthest away
  // },

  {
    id: 'perfume',
    src: perfumeImg,
    alt: '',
    finalX: '78vw',
    finalY: '7vh',
    width: '14vw',
    maxWidth: '200px',
    minWidth: '108px',
    rotate: -18,
    entryRotate: -8,
    depth: 1,
    // right top flower
    blur: 0,
    delay: 0.9,
    parallaxStrength: 10,   // weakest — farthest away
  },

  // {
  //   id: 'earrings',
  //   src: earringsImg,
  //   alt: 'earrings',
  //   finalX: '25vw',
  //   finalY: '43vh',
  //   width: '14vw',
  //   maxWidth: '200px',
  //   minWidth: '108px',
  //   rotate: 50,
  //   entryRotate: -5,
  //   depth: 0.55,
  //   blur: 0,
  //   delay: 0.9,
  //   parallaxStrength: 10,   // weakest — farthest away
  // },

]

/* ── Three.js ambient dust scene ─────────────────────────── */
function initThreeDust(canvas) {
  const w = canvas.offsetWidth
  const h = canvas.offsetHeight

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
  renderer.setSize(w, h)

  const scene = new THREE.Scene()
  const camera = new THREE.OrthographicCamera(-w / 2, w / 2, h / 2, -h / 2, 0.1, 100)
  camera.position.z = 10

  const COUNT = 55
  const positions = new Float32Array(COUNT * 3)
  const sizes = new Float32Array(COUNT)
  const speeds = new Float32Array(COUNT)

  for (let i = 0; i < COUNT; i++) {
    positions[i * 3] = (Math.random() - 0.5) * w
    positions[i * 3 + 1] = (Math.random() - 0.5) * h
    positions[i * 3 + 2] = 0
    sizes[i] = Math.random() * 1.8 + 0.4
    speeds[i] = Math.random() * 0.12 + 0.04
  }

  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1))

  const mat = new THREE.PointsMaterial({
    color: 0xc9967a,
    size: 1.6,
    transparent: true,
    opacity: 0.22,
    sizeAttenuation: false,
    depthWrite: false,
  })

  const points = new THREE.Points(geo, mat)
  scene.add(points)

  let rafId = null
  let running = true

  const animate = () => {
    if (!running) return
    rafId = requestAnimationFrame(animate)
    const posArr = geo.attributes.position.array
    for (let i = 0; i < COUNT; i++) {
      posArr[i * 3 + 1] += speeds[i]
      if (posArr[i * 3 + 1] > h / 2 + 10) {
        posArr[i * 3 + 1] = -h / 2 - 10
        posArr[i * 3] = (Math.random() - 0.5) * w
      }
    }
    geo.attributes.position.needsUpdate = true
    renderer.render(scene, camera)
  }
  animate()

  const onResize = () => {
    const nw = canvas.offsetWidth
    const nh = canvas.offsetHeight
    renderer.setSize(nw, nh)
    camera.left = -nw / 2
    camera.right = nw / 2
    camera.top = nh / 2
    camera.bottom = -nh / 2
    camera.updateProjectionMatrix()
  }
  window.addEventListener('resize', onResize)

  return () => {
    running = false
    cancelAnimationFrame(rafId)
    window.removeEventListener('resize', onResize)
    geo.dispose()
    mat.dispose()
    renderer.dispose()
  }
}

/* ── Component ────────────────────────────────────────────── */
export default function ProductDropAnimation() {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const productRefs = useRef([])
  const shadowRefs = useRef([])
  const wrapperRefs = useRef([])          // outer div per product (for parallax)
  const cleanupThree = useRef(null)
  const ctx = useRef(null)
  const quickToX = useRef([])          // GSAP quickTo setters — one per product
  const quickToY = useRef([])
  const isHovering = useRef(false)
  const mouseListeners = useRef(null)        // cleanup handle

  const setProductRef = useCallback((el, i) => { productRefs.current[i] = el }, [])
  const setShadowRef = useCallback((el, i) => { shadowRefs.current[i] = el }, [])
  const setWrapperRef = useCallback((el, i) => { wrapperRefs.current[i] = el }, [])

  /* ── Main animation effect ────────────────────────────── */
  useEffect(() => {
    const reduced = prefersReducedMotion()
    const isMobileDevice = window.innerWidth <= 768

    /* Three.js dust — skip on mobile to preserve GPU/battery */
    if (!reduced && !isMobileDevice && canvasRef.current) {
      cleanupThree.current = initThreeDust(canvasRef.current)
    }

    if (reduced) {
      productRefs.current.forEach(el => {
        if (el) gsap.set(el, { opacity: 0.7, scale: 1 })
      })
      return
    }

    /* GSAP entrance + idle float */
    ctx.current = gsap.context(() => {
      const isMobile = window.innerWidth <= 768

      PRODUCTS.forEach((p, i) => {
        const el = productRefs.current[i]
        const sh = shadowRefs.current[i]
        if (!el) return

        gsap.set(el, {
          opacity: 0,
          y: isMobile ? '-55vh' : '-65vh',
          x: isMobile ? `${Math.random() * 10 - 5}vw` : 0,
          rotation: p.entryRotate,
          scale: isMobile ? 0.75 : 1,
          willChange: 'transform, opacity',
        })
        if (sh) gsap.set(sh, { opacity: 0, scaleX: 0.4 })

        const tl = gsap.timeline({ delay: p.delay })

        /* Phase 1 – fall */
        tl.to(el, {
          opacity: p.depth,
          y: isMobile ? '8vh' : '5vh',
          rotation: p.rotate * 0.6,
          duration: isMobile ? 2.2 : 2.8,
          ease: 'power1.out',
        })

        /* Phase 2 – settle */
        tl.to(el, {
          y: 0,
          rotation: p.rotate,
          duration: isMobile ? 1.4 : 1.8,
          ease: 'expo.out',
        }, '-=0.35')

        /* Shadow */
        if (sh) {
          tl.to(sh, {
            opacity: p.depth * 0.28,
            scaleX: 1,
            duration: 0.8,
            ease: 'power2.out',
          }, '-=1.0')
        }

        /* Phase 3 – idle float */
        tl.to(el, {
          y: isMobile ? -4 : -6,
          rotation: p.rotate + (i % 2 === 0 ? 1.2 : -1.2),
          duration: 3.5 + i * 0.6,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: 0.1,
        })
      })
    }, containerRef)

    return () => {
      ctx.current?.revert()
      cleanupThree.current?.()
    }
  }, [])  

  /* ── Mouse-parallax effect ────────────────────────────── */
  useEffect(() => {
    if (prefersReducedMotion()) return
    if (window.innerWidth <= 768) return   // skip on mobile

    /* Build quickTo setters after mount (elements exist) */
    const buildSetters = () => {
      wrapperRefs.current.forEach((wrap, i) => {
        if (!wrap) return
        quickToX.current[i] = gsap.quickTo(wrap, 'x', {
          duration: 0.9,
          ease: 'power3.out',
        })
        quickToY.current[i] = gsap.quickTo(wrap, 'y', {
          duration: 0.9,
          ease: 'power3.out',
        })
      })
    }

    /* Slight delay so entrance animation can register refs */
    const setupTimer = setTimeout(buildSetters, 200)

    const heroEl = containerRef.current?.closest('section') ?? containerRef.current

    const onMove = (e) => {
      if (!heroEl) return
      const rect = heroEl.getBoundingClientRect()
      /* Normalise cursor: -1 … +1 from center of hero */
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2

      PRODUCTS.forEach((p, i) => {
        if (!quickToX.current[i]) return
        quickToX.current[i](nx * p.parallaxStrength)
        quickToY.current[i](ny * p.parallaxStrength * 0.6)
      })
    }

    const onLeave = () => {
      /* Smoothly return to origin on mouse leave */
      PRODUCTS.forEach((_, i) => {
        if (!quickToX.current[i]) return
        quickToX.current[i](0)
        quickToY.current[i](0)
      })
      isHovering.current = false
    }

    const onEnter = () => { isHovering.current = true }

    heroEl?.addEventListener('mousemove', onMove, { passive: true })
    heroEl?.addEventListener('mouseleave', onLeave, { passive: true })
    heroEl?.addEventListener('mouseenter', onEnter, { passive: true })

    mouseListeners.current = () => {
      heroEl?.removeEventListener('mousemove', onMove)
      heroEl?.removeEventListener('mouseleave', onLeave)
      heroEl?.removeEventListener('mouseenter', onEnter)
    }

    return () => {
      clearTimeout(setupTimer)
      mouseListeners.current?.()
    }
  }, [])  

  /* ── Render ───────────────────────────────────────────── */
  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        /* Allow pointer-events so mousemove is detected on the hero section */
        pointerEvents: 'none',
        zIndex: 2,
        overflow: 'hidden',
      }}
    >
      {/* Three.js dust canvas — hidden on mobile via CSS (Three.js won't run, but canvas stays in DOM) */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          opacity: 0.6,
          display: window.innerWidth <= 768 ? 'none' : 'block',
        }}
      />

      {/* Product images */}
      {PRODUCTS.map((p, i) => (
        /*
         * Outer wrapper: receives GSAP x/y for mouse-parallax.
         * Inner img: receives GSAP y for idle-float + entrance.
         * Kept separate so parallax and float never conflict.
         */
        <div
          key={p.id}
          ref={el => setWrapperRef(el, i)}
          style={{
            position: 'absolute',
            left: p.finalX,
            top: p.finalY,
            width: p.width,
            maxWidth: p.maxWidth,
            minWidth: p.minWidth,
            willChange: 'transform',
            pointerEvents: 'none',
          }}
        >
          {/* Drop shadow */}
          <div
            ref={el => setShadowRef(el, i)}
            style={{
              position: 'absolute',
              bottom: '-8px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '75%',
              height: '20px',
              borderRadius: '50%',
              background: 'radial-gradient(ellipse, rgba(58,26,24,0.45) 0%, transparent 70%)',
              filter: 'blur(7px)',
              transformOrigin: 'center center',
              willChange: 'transform, opacity',
              pointerEvents: 'none',
            }}
          />

          {/* Product image — entrance + idle float target */}
          <img
            ref={el => setProductRef(el, i)}
            src={p.src}
            alt={p.alt}
            loading="eager"
            decoding="async"
            draggable={false}
            style={{
              display: 'block',
              width: '100%',
              height: 'auto',
              objectFit: 'contain',
              filter: `
                brightness(${0.92 + 0.14 * p.depth})
                contrast(${0.96 + 0.06 * p.depth})
              `,
              willChange: 'transform, opacity',
              transform: 'translateZ(0)',
              userSelect: 'none',
              WebkitUserDrag: 'none',
              pointerEvents: 'none',
            }}
          />

          {/* Glass specular highlight */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(135deg, rgba(255,248,240,0.14) 0%, transparent 50%)',
              pointerEvents: 'none',
              borderRadius: 4,
              mixBlendMode: 'screen',
            }}
          />
        </div>
      ))}
    </div>
  )
}
