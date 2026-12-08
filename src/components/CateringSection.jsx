'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function CateringSection({ onOpenModal, onOpenCatering }) {
  const handleOpen = () => {
    if (onOpenCatering) {
      onOpenCatering()
    } else if (onOpenModal) {
      onOpenModal()
    }
  }

  return (
    <section
      id="catering"
      className="relative min-h-[560px] sm:min-h-[680px] flex items-center justify-center overflow-hidden bg-[#1C120E] text-white px-6 py-24"
    >
      {/* 1. Full-Bleed Bespoke Background Image */}
      <img
        src="/assets/story-04-table-spread.jpg"
        alt="Flothe catering gift boxes, artisanal cookies, fudge brownies and iced coffee"
        loading="lazy"
        decoding="async"
        onError={(e) => {
          e.currentTarget.src = '/assets/story-01-espresso-pour.jpg'
        }}
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none transition-transform duration-1000 ease-out"
      />

      {/* 2. Atmospheric Dark-Espresso / Burgundy Scrim Overlays */}
      <div className="absolute inset-0 bg-[#1A0D0A]/65 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1A0D0A]/85 via-transparent to-[#1A0D0A]/70 pointer-events-none" />

      {/* 3. Centered Content Stack */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-2xl mx-auto text-center flex flex-col items-center"
      >
        {/* Top Eyebrow Divider */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <span className="w-6 h-[1px] bg-white/40" />
          <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-white/85">
            CATERING &amp; CELEBRATIONS
          </span>
          <span className="w-6 h-[1px] bg-white/40" />
        </div>

        {/* Stacked Bold Display Lines */}
        <div className="space-y-1 sm:space-y-2 text-center font-black uppercase tracking-tight leading-[0.95]">
          {/* Line 1: Hollow Outlined Text */}
          <div
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl"
            style={{
              WebkitTextStroke: '1.5px #FFFFFF',
              color: 'transparent',
            }}
          >
            BIG DAYS,
          </div>

          {/* Line 2: Solid Bold White */}
          <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white">
            FLOTHY
          </div>

          {/* Line 3: Solid Bold White */}
          <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white">
            SWEETER
          </div>
        </div>

        {/* Centered Description */}
        <p className="max-w-xl mx-auto text-center text-sm sm:text-base text-white/90 leading-relaxed mt-6 mb-8 font-normal">
          <strong className="font-semibold text-white">House parties</strong>,{' '}
          <strong className="font-semibold text-white">birthdays &amp; anniversaries</strong>, intimate wedding functions, festive gifting hampers, or an office team catch-up that calls for something special. We prepare{' '}
          <strong className="font-semibold text-white">custom coffee carafes, cookie boxes, and brownie platters</strong> for every celebration.
        </p>

        {/* Primary Pastel-Pink Pill CTA */}
        <button
          type="button"
          onClick={handleOpen}
          className="group rounded-full bg-[#F4A5D8] hover:bg-[#f7b8e1] text-[#140D0B] font-bold text-xs tracking-wider uppercase px-8 py-4 inline-flex items-center gap-2 transition-all duration-300 shadow-xl hover:shadow-[0_8px_30px_rgba(244,165,216,0.35)] hover:scale-[1.02] cursor-pointer"
        >
          <span>PLAN YOUR SPREAD</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5" />
        </button>
      </motion.div>
    </section>
  )
}
