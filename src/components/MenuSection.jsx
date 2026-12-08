'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function MenuSection() {
  const [activeFilter, setActiveFilter] = useState('all')

  const filterOptions = [
    { id: 'all', label: 'All' },
    { id: 'coffee', label: 'Coffee & Beverages' },
    { id: 'bakery', label: 'Cookies & Brownies' },
  ]

  const sections = [
    {
      id: 'coffee',
      title: 'Coffee & Beverages',
      items: [
        {
          id: 'latte',
          name: 'Signature Latte',
          image: '/assets/menu-coffee-latte.jpg',
        },
        {
          id: 'espresso',
          name: 'Double Espresso',
          image: '/assets/story-01-espresso-pour.jpg',
        },
        {
          id: 'coldbrew',
          name: 'Cold Brew',
          image: '/assets/menu-coffee-coldbrew.jpg',
        },
        {
          id: 'matcha',
          name: 'Iced Matcha',
          image: '/assets/menu-coffee-iced-matcha.jpg',
        },
      ],
    },
    {
      id: 'bakery',
      title: 'Cookies & Brownies',
      items: [
        {
          id: 'choc-chip',
          name: 'Sea-Salt Chocolate Chip Cookie',
          image: '/assets/menu-cookie-choc-chip.jpg',
        },
        {
          id: 'fudge-brownie',
          name: 'Dark Fudge Brownie',
          image: '/assets/menu-brownie-fudge.jpg',
        },
      ],
    },
  ]

  const visibleSections = sections.filter((section) => {
    if (activeFilter === 'all') return true
    return section.id === activeFilter
  })

  return (
    <section id="menu" className="py-28 sm:py-36 px-6 sm:px-8 lg:px-12 xl:px-16 bg-[#FAF7F2] text-[#4A0414] border-b border-[#E5DDD1]">
      <div className="max-w-7xl mx-auto">
        
        {/* 1. Wider, Confident Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
          {/* Eyebrow Divider */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="w-8 h-[1px] bg-[#4A0414]/30" />
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.3em] text-[#4A0414]/75">
              THE MENU
            </span>
            <span className="w-8 h-[1px] bg-[#4A0414]/30" />
          </div>

          {/* Stacked Display Headline */}
          <div className="mb-5 text-center space-y-1">
            <h2
              className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight leading-[0.95]"
              style={{
                WebkitTextStroke: '1.5px #4A0414',
                color: 'transparent',
              }}
            >
              DAILY FAVORITES
            </h2>
            <div className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold italic text-[#4A0414] leading-[1.05] -mt-1 sm:-mt-2">
              from the counter
            </div>
          </div>

          <p className="text-base sm:text-lg text-[#4A0414]/80 max-w-xl mx-auto font-normal leading-relaxed text-center">
            Small-batch brews pulled to order and oven-warm bakes from our daily counter.
          </p>

          {/* 2. Clean, Spaced Filter Tabs with Framer Motion Shared layoutId */}
          <div className="flex items-center justify-center gap-2 sm:gap-3 mt-10 sm:mt-12 flex-wrap p-1.5 rounded-full bg-[#FAF7F2] border border-[#4A0414]/20 max-w-fit mx-auto shadow-xs">
            {filterOptions.map((opt) => {
              const isActive = activeFilter === opt.id
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setActiveFilter(opt.id)}
                  className={`relative px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase transition-colors duration-200 cursor-pointer select-none ${
                    isActive
                      ? 'text-[#FAF7F2]'
                      : 'text-[#4A0414]/75 hover:text-[#4A0414]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeFilterPill"
                      className="absolute inset-0 rounded-full bg-[#4A0414] shadow-sm"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* 3. Editorial Category Containers */}
        <div className="space-y-20 sm:space-y-28">
          <AnimatePresence mode="sync">
            {visibleSections.map((section) => (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="space-y-8 sm:space-y-10"
              >
                {/* Category Editorial Header Row */}
                <div className="flex items-center justify-between border-b border-[#4A0414]/20 pb-5">
                  <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#4A0414] tracking-tight">
                    {section.title}
                  </h3>
                  <span className="font-mono text-xs sm:text-sm font-semibold text-[#4A0414]/60 tracking-[0.2em] uppercase">
                    {section.items.length.toString().padStart(2, '0')} ITEMS
                  </span>
                </div>

                {/* Balanced Card Grid: 4 columns for coffee, 2 spotlight columns for bakery */}
                <div
                  className={`grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-8 ${
                    section.id === 'coffee'
                      ? 'lg:grid-cols-4'
                      : 'lg:grid-cols-4'
                  }`}
                >
                  {section.items.map((item, index) => {
                    const isBakery = section.id === 'bakery'
                    return (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{
                          duration: 0.5,
                          delay: index * 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={`group flex flex-col cursor-pointer ${
                          isBakery ? 'lg:col-span-2' : 'lg:col-span-1'
                        }`}
                      >
                        {/* 4. Large Editorial Card Frame */}
                        <div
                          className={`w-full rounded-2xl sm:rounded-3xl overflow-hidden bg-[#F3EDE4] border border-[#4A0414]/15 relative shadow-xs ${
                            isBakery
                              ? 'aspect-[16/10] sm:aspect-[16/11]'
                              : 'aspect-[4/5]'
                          }`}
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            loading="lazy"
                            decoding="async"
                            onError={(e) => {
                              e.currentTarget.src = '/assets/menu-coffee-latte.jpg'
                            }}
                            className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-700 ease-out pointer-events-none"
                          />
                          <div className="absolute inset-0 bg-[#4A0414]/0 group-hover:bg-[#4A0414]/8 transition-colors duration-300 pointer-events-none" />
                        </div>

                        {/* Title-Only Label Below Each Card */}
                        <h4 className="font-serif text-xl sm:text-2xl font-bold text-[#4A0414] mt-4 sm:mt-5 tracking-tight group-hover:text-[#4A0414]/75 transition-colors">
                          {item.name}
                        </h4>
                      </motion.div>
                    )
                  })}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  )
}
