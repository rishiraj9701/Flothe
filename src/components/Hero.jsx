'use client'

import { useState, useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

// Authentic multicolor Google 'G' icon
function GoogleGIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
      />
    </svg>
  )
}

// Minimalist coffee-wave emblem for the circular stamp center
function CoffeeWaveEmblem({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M17 8h1a4 4 0 1 1 0 8h-1" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="6" y1="2" x2="6" y2="4" strokeLinecap="round" />
      <line x1="10" y1="2" x2="10" y2="4" strokeLinecap="round" />
      <line x1="14" y1="2" x2="14" y2="4" strokeLinecap="round" />
    </svg>
  )
}

export default function Hero() {
  const [heroEl, setHeroEl] = useState(null)
  const heroRef = useRef(null)

  // Callback ref safely captures DOM node and ensures target ref is hydrated before useScroll binds
  const setRefCallback = (node) => {
    heroRef.current = node
    if (node && node !== heroEl) {
      setHeroEl(node)
    }
  }

  // Safely pass target only when element is mounted to avoid React 19 StrictMode invariant errors
  const { scrollYProgress } = useScroll({
    target: heroEl ? heroRef : undefined,
    offset: ['start start', 'end start'],
  })

  // Smooth scroll progress with fluid spring physics
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    mass: 0.6,
  })

  // Animate insets and corner radius from inset rounded frame to full-bleed edge over first portion of scroll
  const insetX = useTransform(smoothProgress, [0, 0.35], [20, 0], { clamp: true })
  const insetTop = useTransform(smoothProgress, [0, 0.35], [16, 0], { clamp: true })
  const insetBottom = useTransform(smoothProgress, [0, 0.35], [16, 0], { clamp: true })
  const borderRadius = useTransform(smoothProgress, [0, 0.35], [32, 0], { clamp: true })

  // Subtle image parallax & scale over full scroll
  const imageScale = useTransform(smoothProgress, [0, 1], [1.06, 1.18], { clamp: true })
  const imageY = useTransform(smoothProgress, [0, 1], ['0%', '10%'], { clamp: true })

  return (
    <section
      ref={setRefCallback}
      id="hero"
      className="relative bg-[#FAF7F2] w-full overflow-hidden"
    >
      <motion.div
        style={{
          paddingLeft: insetX,
          paddingRight: insetX,
          paddingTop: insetTop,
          paddingBottom: insetBottom,
        }}
        className="w-full"
      >
        <motion.div
          style={{
            borderRadius,
          }}
          className="min-h-[calc(100vh-32px)] sm:min-h-[calc(100vh-40px)] relative overflow-hidden bg-[#140D0B] text-white flex flex-col justify-center w-full shadow-2xl"
        >
          {/* 1. Full-Bleed Hero Background Image with Fallback and Parallax */}
          <motion.img
            src="/assets/hero-flothe-latte-cookie.jpg"
            alt="Flothe crafted iced latte and sea-salt cookie"
            fetchPriority="high"
            decoding="async"
            onError={(e) => {
              e.currentTarget.src = '/assets/hero-flothe-spread.jpg'
            }}
            style={{
              scale: imageScale,
              y: imageY,
            }}
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
          />

          {/* 2. Atmospheric Directional Dark Scrim Overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#140B08]/75 via-[#140B08]/45 to-[#140B08]/20 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#140B08]/85 via-transparent to-[#140B08]/30 pointer-events-none" />

          {/* 3. Left-Aligned Hero Content Stack */}
          <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full pt-28 pb-16 md:pt-36 md:pb-24 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl space-y-6 sm:space-y-8"
            >
              {/* Google Rating Row (Micro UX Tier) */}
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/15 text-xs text-white/90">
                <GoogleGIcon className="w-4 h-4 shrink-0" />
                <span className="text-[#FBBF24] tracking-widest font-serif text-xs">★★★★★</span>
                <span className="text-white/60">·</span>
                <span className="font-semibold tracking-wider text-[11px] uppercase">340+ reviews</span>
              </div>

              {/* Large Display Tier: Two-Line Stacked Display Headline */}
              <div className="space-y-1 sm:space-y-2">
                {/* Line 1: Hollow Outlined Text */}
                <h1
                  className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[5.5rem] font-black uppercase tracking-tight leading-[0.95]"
                  style={{
                    WebkitTextStroke: '1.5px #FFFFFF',
                    color: 'transparent',
                  }}
                >
                  CRAFTED ESPRESSO.
                </h1>

                {/* Line 2: Solid Bold White Text */}
                <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[5.5rem] font-black uppercase tracking-tight text-white leading-[0.95]">
                  WARM BAKES.
                </div>
              </div>

              {/* Medium / Subheading Tier: Supporting Copy */}
              <p className="max-w-lg text-sm sm:text-base leading-[1.65] text-white/80 font-normal">
                Something warm is brewing at <span className="font-semibold text-white">Flothe</span>. Small-batch{' '}
                <span className="font-semibold text-white">specialty coffee</span> poured to order with single-estate Indian beans, paired with{' '}
                <span className="font-semibold text-white">flaky sea-salt cookies</span> and{' '}
                <span className="font-semibold text-white">dark fudge brownies</span> baked fresh every morning.
              </p>

              {/* Small / Micro UX Tier: Action CTA Row */}
              <div className="flex flex-wrap items-center gap-6 sm:gap-8 pt-4">
                {/* Primary Pastel Pink Pill Button */}
                <a
                  href="#menu"
                  className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#F4A5D8] hover:bg-[#f7b8e1] text-[#140D0B] font-bold text-[11px] sm:text-xs tracking-[0.18em] uppercase transition-all duration-300 shadow-xl hover:shadow-[0_8px_30px_rgba(244,165,216,0.35)] hover:scale-[1.02]"
                >
                  <span>FIND YOUR FAVORITE</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5" />
                </a>

                {/* Secondary Underlined Text Link */}
                <a
                  href="#story"
                  className="text-[11px] sm:text-xs tracking-[0.2em] uppercase text-white/90 hover:text-white border-b border-white/40 hover:border-white pb-1 transition-all duration-300 font-semibold"
                >
                  ABOUT FLOTHE
                </a>
              </div>
            </motion.div>
          </div>

          {/* 4. Bottom-Right Rotating Circular Scroll Stamp */}
          <a
            href="#story"
            aria-label="Scroll to our story"
            className="absolute bottom-8 right-8 hidden sm:flex items-center justify-center w-24 h-24 md:w-28 md:h-28 z-20 group cursor-pointer"
          >
            <div className="absolute inset-0 animate-[spin_18s_linear_infinite]">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <path
                  id="heroCircleTextPath"
                  d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  fill="none"
                />
                <text className="text-[8.5px] uppercase tracking-[0.25em] fill-white/80 font-medium">
                  <textPath href="#heroCircleTextPath" startOffset="0%">
                    KEEP · SCROLLING · KEEP · SCROLLING ·
                  </textPath>
                </text>
              </svg>
            </div>

            <div className="relative w-10 h-10 md:w-11 md:h-11 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white/90 group-hover:text-[#F4A5D8] group-hover:border-[#F4A5D8]/50 group-hover:scale-110 transition-all duration-300 shadow-lg">
              <CoffeeWaveEmblem className="w-5 h-5" />
            </div>
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
