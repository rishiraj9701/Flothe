'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { flotheData } from '../data/flotheData'

function InstagramIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

export default function SocialStrip() {
  const { brand } = flotheData

  return (
    <section className="py-20 md:py-28 bg-[#FAF7F2] text-[#4A0414] border-b border-[#E5DDD1]/50 overflow-hidden">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-5 sm:space-y-6"
        >
          {/* 1. Subtle Bordered Pill Eyebrow */}
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.2em] uppercase bg-[#FAF7F2] border border-[#4A0414]/20 text-[#4A0414]">
              <InstagramIcon className="w-3.5 h-3.5 text-[#4A0414]" />
              <span>COMMUNITY &amp; MORNING DROPS</span>
            </div>
          </div>

          {/* 2. Bold Serif Display Title */}
          <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#4A0414] tracking-tight">
            Flothe on Instagram
          </h3>

          {/* 3. Concise Two-Line Body Text */}
          <p className="text-sm sm:text-base text-[#4A0414]/80 font-normal leading-relaxed max-w-lg mx-auto">
            Daily glass pours, small-batch oven bakes, and fresh morning drops. Follow along for counter rituals and weekly specials.
          </p>

          {/* 4. Instagram Handle Link */}
          <div className="pt-2">
            <a
              href={brand.socialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.16em] uppercase text-[#4A0414] hover:text-[#4A0414]/75 transition-colors group"
            >
              <span>{brand.socialHandle.toUpperCase()} ON IG</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5" />
            </a>
          </div>

          {/* 5. Bottom Scroll Cue Leading to Location & Visit Section */}
          <div className="pt-8 sm:pt-10 flex flex-col items-center">
            <a
              href="#visit"
              className="inline-flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-[#4A0414]/70 hover:text-[#4A0414] transition-colors group cursor-pointer"
            >
              <span>SCROLL TO VISIT</span>
              <div className="w-[1.5px] h-6 bg-[#4A0414]/40 group-hover:bg-[#4A0414] transition-colors group-hover:translate-y-0.5 duration-300" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
