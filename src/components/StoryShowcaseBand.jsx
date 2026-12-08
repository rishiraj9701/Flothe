'use client'

import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'

// Minimalist single-line editorial café illustration matching reference
function CafeLineArt({ className = 'w-24 h-24' }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
      {/* Bistro Table Surface */}
      <line x1="14" y1="72" x2="86" y2="72" strokeLinecap="round" />
      {/* Table Center Stem & Base */}
      <path d="M50 72v18M38 90h24" strokeLinecap="round" />
      {/* Coffee Cup Saucer */}
      <ellipse cx="38" cy="68" rx="16" ry="3" />
      {/* Ceramic Coffee Cup */}
      <path d="M28 52h20v10a6 6 0 0 1-6 6h-8a6 6 0 0 1-6-6V52z" strokeLinecap="round" strokeLinejoin="round" />
      {/* Cup Handle */}
      <path d="M48 55h4a3 3 0 0 1 0 6h-4" strokeLinecap="round" />
      {/* Rising Steam Curves */}
      <path d="M35 45c0-3 2.5-5 2.5-7.5s-2.5-4.5-2.5-7" strokeLinecap="round" />
      <path d="M42 43c0-3 2.5-4.5 2.5-7s-2.5-4.5-2.5-7" strokeLinecap="round" />
      {/* Croissant / Warm Bake Outline on plate */}
      <ellipse cx="68" cy="69" rx="12" ry="2.5" />
      <path d="M60 67c1.5-4 7-6 13-5 4 1 6 3 5 5-4-1-11-1-18 0z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// Dedicated video component with clean autoplay & pause-on-blur handling and error resilience
function ShowcaseVideo({ src, isTop }) {
  const videoRef = useRef(null)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const el = videoRef.current
    if (!el || hasError) return
    if (isTop) {
      el.play().catch(() => {})
    } else {
      el.pause()
    }
  }, [isTop, hasError])

  if (hasError) {
    return (
      <img
        src="/assets/story-01-espresso-pour.jpg"
        alt="Artisanal espresso extraction"
        className="w-full h-full object-cover object-top pointer-events-none"
      />
    )
  }

  return (
    <video
      ref={videoRef}
      src={src}
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      onError={() => setHasError(true)}
      className="w-full h-full object-cover object-top pointer-events-none"
    />
  )
}

export default function StoryShowcaseBand() {
  const storySlides = [
    {
      id: 1,
      type: 'video',
      src: '/assets/story-iced-latte.mp4',
      alt: 'Artisanal iced latte swirl and stir',
    },
    {
      id: 2,
      type: 'image',
      src: '/assets/story-01-espresso-pour.jpg',
      alt: 'Precision espresso extraction',
    },
    {
      id: 3,
      type: 'image',
      src: '/assets/menu-cookie-choc-chip.jpg',
      alt: 'Sea-salt chocolate chip cookie',
    },
    {
      id: 4,
      type: 'image',
      src: '/assets/story-03-bakery-rack.jpg',
      alt: 'Warm morning bakery batch',
    },
    {
      id: 5,
      type: 'image',
      src: '/assets/story-04-table-spread.jpg',
      alt: 'Flothe café table spread',
    },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % storySlides.length)
  }

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + storySlides.length) % storySlides.length)
  }

  const handleDragEnd = (_, info) => {
    if (info.offset.x < -40 || info.velocity.x < -350) {
      handleNext()
    } else if (info.offset.x > 40 || info.velocity.x > 350) {
      handlePrev()
    }
  }

  return (
    <section className="relative bg-[#4A0414] text-[#FAF7F2] py-24 sm:py-32 px-6 overflow-hidden">
      {/* 1. Top Organic SVG Wave (Seamless transition from #FAF7F2 cream StorySection above) */}
      <div className="absolute top-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none z-10">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-10 sm:h-16 text-[#FAF7F2] fill-current"
        >
          <path d="M0,0 C300,85 900,85 1200,0 L1200,0 L0,0 Z" />
        </svg>
      </div>

      {/* 2. Bottom Organic SVG Wave (Seamless transition back to #FAF7F2 cream MenuSection below) */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none z-10">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-10 sm:h-16 text-[#FAF7F2] fill-current"
        >
          <path d="M0,120 C300,35 900,35 1200,120 L1200,120 L0,120 Z" />
        </svg>
      </div>

      {/* 3. Subtle Ambient Background Watermark Texture */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none bg-[radial-gradient(#FAF7F2_1px,transparent_1px)] [background-size:24px_24px]" />

      {/* 4. Two-Column Centered Layout */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16 items-center relative z-20 py-4">
        
        {/* Left Column: Line-Art Illustration, Caption & Pastel-Pink Arrow Controls */}
        <div className="flex flex-col items-start text-left">
          {/* Custom Minimalist White Line-Art SVG */}
          <div className="text-white/90 mb-5">
            <CafeLineArt className="w-20 h-20 sm:w-24 sm:h-24" />
          </div>

          {/* Editorial Caption */}
          <p className="max-w-xs text-xs sm:text-sm text-white/85 leading-relaxed mb-8 font-normal">
            Each batch is <strong className="font-semibold text-white">baked and brewed daily</strong> with estate-sourced Indian beans and browned butter, bringing warm comfort to morning catch-ups and slow evenings.
          </p>

          {/* Interactive Controls Row: Pastel-Pink Circles + Dynamic Counter */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              className="w-9 h-9 rounded-full bg-[#F4A5D8] hover:bg-[#f7b8e1] text-[#140D0B] flex items-center justify-center transition-all active:scale-95 shadow-md cursor-pointer"
              aria-label="Previous story item"
            >
              <ArrowLeft size={16} />
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="w-9 h-9 rounded-full bg-[#F4A5D8] hover:bg-[#f7b8e1] text-[#140D0B] flex items-center justify-center transition-all active:scale-95 shadow-md cursor-pointer"
              aria-label="Next story item"
            >
              <ArrowRight size={16} />
            </button>

            <span className="text-[11px] font-medium tracking-[0.2em] text-white/60 ml-2 font-mono">
              0{currentIndex + 1} / 0{storySlides.length}
            </span>
          </div>
        </div>

        {/* Right Column: Interactive Fanned & Draggable Card Deck */}
        <div className="flex flex-col items-center">
          <div className="relative w-64 sm:w-72 h-80 sm:h-96 flex items-center justify-center">
            {storySlides.map((slide, index) => {
              // Calculate stack position relative to active card
              const offset = (index - currentIndex + storySlides.length) % storySlides.length
              
              // Only render the top 3 cards for clean performance
              if (offset > 2) return null

              const isTop = offset === 0
              const rotation = offset === 0 ? 0 : offset === 1 ? 6 : -5
              const xOffset = offset === 0 ? 0 : offset === 1 ? 14 : -12
              const yOffset = offset * 10
              const scale = 1 - offset * 0.05
              const zIndex = 30 - offset

              return (
                <motion.div
                  key={slide.id}
                  drag={isTop ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.65}
                  onDragEnd={isTop ? handleDragEnd : undefined}
                  animate={{
                    rotate: rotation,
                    x: xOffset,
                    y: yOffset,
                    scale: scale,
                    opacity: 1,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 260,
                    damping: 24,
                  }}
                  style={{ zIndex }}
                  whileHover={isTop ? { scale: 1.02 } : {}}
                  className={`absolute inset-0 rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-[#35020D] select-none ${
                    isTop ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
                  }`}
                >
                  {slide.type === 'video' ? (
                    <ShowcaseVideo src={slide.src} isTop={isTop} />
                  ) : (
                    <img
                      src={slide.src}
                      alt={slide.alt}
                      draggable={false}
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        e.currentTarget.src = '/assets/story-04-table-spread.jpg'
                      }}
                      className="w-full h-full object-cover object-center pointer-events-none"
                    />
                  )}
                  {/* Subtle inner dark gradient for depth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                </motion.div>
              )
            })}
          </div>

          <p className="text-[10px] uppercase tracking-[0.25em] text-white/50 mt-6 font-medium">
            Swipe or use arrows to explore
          </p>
        </div>

      </div>
    </section>
  )
}
