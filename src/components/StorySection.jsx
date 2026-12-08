'use client'

import { motion } from 'framer-motion'

export default function StorySection() {
  return (
    <section id="story" className="py-28 sm:py-36 px-6 bg-[#FAF7F2] text-[#4A0414] border-b border-[#E5DDD1]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-2xl mx-auto text-center flex flex-col items-center"
      >
        {/* 1. Eyebrow Divider with Flanking Hairlines */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <span className="w-6 h-[1px] bg-[#4A0414]/30" />
          <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#4A0414]/70">
            OUR STORY
          </span>
          <span className="w-6 h-[1px] bg-[#4A0414]/30" />
        </div>

        {/* 2. Two-Line Contrasting Display Headline */}
        <div className="mb-10 text-center">
          {/* Line 1: Hollow Outlined Uppercase */}
          <h2
            className="text-4xl sm:text-6xl font-black uppercase tracking-tight leading-[0.95]"
            style={{
              WebkitTextStroke: '1.25px #4A0414',
              color: 'transparent',
            }}
          >
            A DAILY RITUAL
          </h2>

          {/* Line 2: Solid Italic Burgundy */}
          <div className="text-4xl sm:text-6xl font-serif font-bold italic text-[#4A0414] leading-[1.05] -mt-1">
            reimagined
          </div>
        </div>

        {/* 3. Centered Three-Beat Editorial Copy */}
        {/* Lead Line */}
        <p className="text-sm sm:text-base text-[#4A0414]/85 mb-6 font-normal">
          At Flothe we believe a <em className="italic font-medium">daily ritual</em> can turn simple morning catch-ups and evening cravings into something memorable.
        </p>

        {/* Main Paragraph */}
        <p className="text-sm sm:text-base text-[#4A0414]/80 leading-relaxed max-w-xl mx-auto mb-6 font-normal">
          It all starts with shade-grown estate beans from Chikmagalur roasted lightly for crisp floral clarity, and browned-butter doughs rested overnight. A slow, deliberate preparation where the aroma of freshly pulled espresso, chilled iced teas, and oven-warm cookies and brownies lingers from morning catch-ups to slow evening conversations.
        </p>

        {/* Closing Signature Line */}
        <p className="text-sm sm:text-base text-[#4A0414]/90 font-normal">
          That unhurried craft is the heart of <strong className="font-bold uppercase tracking-wider text-[#4A0414]">FLOTHE</strong>.
        </p>
      </motion.div>
    </section>
  )
}
