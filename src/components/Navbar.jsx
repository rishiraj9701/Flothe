'use client'

import { useState, useEffect } from 'react'
import {
  motion,
  AnimatePresence,
  useScroll,
  useVelocity,
  useSpring,
  useTransform,
} from 'framer-motion'
import { X, ArrowRight } from 'lucide-react'
import FlotheWordmark from './FlotheWordmark'
import { flotheData } from '../data/flotheData'

// Three horizontal lines hamburger icon matching reference exactly
function MinimalMenuIcon({ className = 'w-6 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 16" fill="none" stroke="currentColor" strokeWidth="2.2">
      <line x1="0" y1="2" x2="24" y2="2" strokeLinecap="round" />
      <line x1="0" y1="8" x2="24" y2="8" strokeLinecap="round" />
      <line x1="0" y1="14" x2="24" y2="14" strokeLinecap="round" />
    </svg>
  )
}

export default function Navbar() {
  const [isDark, setIsDark] = useState(true)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [currentTime, setCurrentTime] = useState('')

  const { brand, location, hours, contact } = flotheData

  // 1. Subtle, smoothed scroll-driven movement
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 32,
    stiffness: 280,
    mass: 0.6,
  })

  // Controlled micro-inertial vertical offset (±10px clamped)
  const yOffset = useTransform(smoothVelocity, [-1800, 0, 1800], [-10, 0, 10], {
    clamp: true,
  })

  // Smooth horizontal hero offset: +16px rightward shift inside hero section, smoothly returning to 0px on scroll down
  const rawXOffset = useTransform(scrollY, [0, 360], [16, 0], { clamp: true })
  const xOffset = useSpring(rawXOffset, {
    stiffness: 220,
    damping: 28,
    mass: 0.6,
  })

  // 2. Dynamic Dark / Light Background Contrast Adaptation
  useEffect(() => {
    const checkContrast = () => {
      try {
        const isMobile = window.innerWidth < 640
        const x = isMobile ? 36 : 56
        const y = isMobile ? 36 : 48

        // Check overlapping elements under the floating trigger's viewport position
        if (typeof document !== 'undefined' && typeof document.elementsFromPoint === 'function') {
          const elements = document.elementsFromPoint(x, y) || []
          for (const el of elements) {
            if (!el || typeof el.closest !== 'function') continue
            // Ignore floating trigger and modal overlays
            if (el.closest('.z-40') || el.closest('.z-50')) continue

            // Explicit dark sections by selector
            if (
              el.closest(
                '#hero, #catering, #visit, footer, section[class*="bg-[#4A0414]"], section[class*="bg-[#1C120E]"]'
              )
            ) {
              setIsDark(true)
              return
            }

            // Inspect computed background color luminance
            let current = el
            while (current && current !== document.body && current !== document.documentElement) {
              const bg = window.getComputedStyle(current).backgroundColor
              const match = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/)
              if (match) {
                const alpha = match[4] !== undefined ? parseFloat(match[4]) : 1
                if (alpha > 0.4) {
                  const r = parseInt(match[1], 10)
                  const g = parseInt(match[2], 10)
                  const b = parseInt(match[3], 10)
                  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255
                  setIsDark(lum < 0.5)
                  return
                }
              }
              current = current.parentElement
            }
          }
        }

        // Fallback: Check boundingClientRect of dark sections
        const darkSections = document.querySelectorAll(
          '#hero, #catering, #visit, footer, section[class*="bg-[#4A0414]"], section[class*="bg-[#1C120E]"]'
        )
        for (const sec of darkSections) {
          const rect = sec.getBoundingClientRect()
          if (rect.top <= y && rect.bottom >= y) {
            setIsDark(true)
            return
          }
        }

        // Default to light cream background
        setIsDark(false)
      } catch {
        setIsDark(window.scrollY < 400)
      }
    }

    window.addEventListener('scroll', checkContrast, { passive: true })
    window.addEventListener('resize', checkContrast, { passive: true })
    checkContrast()

    return () => {
      window.removeEventListener('scroll', checkContrast)
      window.removeEventListener('resize', checkContrast)
    }
  }, [])

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      // Format Indian Standard Time (IST)
      setCurrentTime(
        now.toLocaleTimeString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        })
      )
    }
    updateTime()
    const interval = setInterval(updateTime, 30000)
    return () => clearInterval(interval)
  }, [])

  // Lock body scroll and listen for Escape key when full-screen overlay is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') setIsMenuOpen(false)
      }
      window.addEventListener('keydown', handleKeyDown)
      return () => {
        document.body.style.overflow = 'unset'
        window.removeEventListener('keydown', handleKeyDown)
      }
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [isMenuOpen])

  const navLinks = [
    { label: 'MENU', href: '#menu' },
    { label: 'CATERING', href: '#catering' },
    { label: 'VISIT', href: '#visit' },
    { label: 'CONTACT', href: '#contact' },
  ]

  const handleLinkClick = (href) => {
    setIsMenuOpen(false)
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Multi-layered editorial diagonal curtain variants
  const curtainVariants = {
    hidden: {
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
      opacity: 0.92,
    },
    visible: {
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      opacity: 1,
      transition: {
        duration: 0.65,
        ease: [0.76, 0, 0.24, 1],
      },
    },
    exit: {
      clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
      opacity: 0.9,
      transition: {
        duration: 0.5,
        ease: [0.76, 0, 0.24, 1],
      },
    },
  }

  return (
    <>
      {/* 1. Closed Corner-Pinned Floating Trigger with Smooth Scroll Drift & Contrast Adaptation */}
      <motion.div
        style={{ x: xOffset, y: yOffset }}
        className={`fixed top-6 left-6 sm:top-8 sm:left-8 md:left-9 z-40 inline-flex items-center gap-2.5 sm:gap-3 bg-transparent border-0 shadow-none transition-colors duration-300 pointer-events-auto select-none ${
          isDark
            ? 'text-[#FAF7F2] drop-shadow-[0_1px_8px_rgba(0,0,0,0.35)]'
            : 'text-[#4A0414] drop-shadow-none'
        }`}
      >
        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.15 }}
          onClick={() => setIsMenuOpen(true)}
          className={`p-1.5 -ml-1 rounded-lg transition-colors focus:outline-none cursor-pointer flex items-center justify-center group text-current ${
            isDark ? 'hover:bg-white/10' : 'hover:bg-black/5'
          }`}
          aria-label="Open full-screen navigation menu"
        >
          <MinimalMenuIcon className="w-5 h-3.5 sm:w-6 sm:h-4 transition-transform group-hover:scale-110" />
        </motion.button>

        <a href="#" className="inline-flex items-center focus:outline-none text-current" aria-label="Flothe home">
          <FlotheWordmark className="h-8 sm:h-9 md:h-10 w-auto text-current hover:opacity-85 transition-opacity" />
        </a>
      </motion.div>

      {/* 2. Full-Screen Menu Overlay (#4A0414 Deep Burgundy) with Advanced Motion Choreography */}
      <AnimatePresence mode="wait">
        {isMenuOpen && (
          <motion.div
            key="fullscreen-menu-overlay"
            variants={curtainVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-50 bg-[#4A0414] text-[#FAF7F2] overflow-y-auto flex flex-col justify-between"
          >
            {/* Warm Accent Leading Edge Bar */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              exit={{ scaleX: 0, opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
              className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#F4A5D8] via-[#C67D4E] to-[#F4A5D8] origin-left z-20 pointer-events-none"
            />

            {/* Top Overlay Bar: Close Button (× with rotation settle) + Wordmark */}
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-20 sm:h-24 w-full flex items-center justify-between shrink-0 relative z-10">
              <div className="flex items-center gap-5 sm:gap-7">
                <motion.button
                  type="button"
                  initial={{ rotate: -90, scale: 0.7, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                  whileTap={{ scale: 0.92 }}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 -ml-2 rounded-lg text-[#FAF7F2]/90 hover:text-white hover:bg-white/10 transition-colors focus:outline-none cursor-pointer"
                  aria-label="Close navigation overlay"
                >
                  <X size={26} />
                </motion.button>

                <motion.a
                  href="#"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setIsMenuOpen(false)}
                  className="inline-flex items-center focus:outline-none"
                  aria-label="Flothe home"
                >
                  <FlotheWordmark className="h-8 sm:h-10 w-auto text-[#FAF7F2]" />
                </motion.a>
              </div>

              {/* Clean right side — Strictly NO language or region toggle */}
              <div />
            </div>

            {/* Middle Main Content Grid */}
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full py-8 sm:py-12 my-auto relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                
                {/* Left Column: Rounded Photo Card with scale-down & vertical glide settle */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 36 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="hidden md:block lg:col-span-5"
                >
                  <div className="group relative aspect-[4/5] max-w-sm mx-auto rounded-3xl overflow-hidden shadow-2xl border border-white/15 bg-black/20">
                    <motion.img
                      src="/assets/story-04-table-spread.jpg"
                      alt="Flothe café interior and spread"
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        e.currentTarget.src = '/assets/story-01-espresso-pour.jpg'
                      }}
                      initial={{ scale: 1.08 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                    
                    {/* Location Caption Label in bottom-left */}
                    <div className="absolute bottom-5 left-5 text-[11px] font-bold uppercase tracking-[0.22em] text-white drop-shadow-md">
                      CIVIL LINES, KANPUR
                    </div>
                  </div>
                </motion.div>

                {/* Right Column: Masked Line-by-Line Typography Unmasking & Detailed Info */}
                <div className="lg:col-span-7 space-y-10 lg:pl-4">
                  {/* Eyebrow Label */}
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.25em] uppercase text-[#FAF7F2]/60"
                  >
                    <span className="w-4 h-[1px] bg-[#FAF7F2]/40" />
                    <span>NAVIGATE</span>
                  </motion.div>

                  {/* Line-by-Line Masked Navigation Items */}
                  <nav className="space-y-3 sm:space-y-4">
                    {navLinks.map((link, idx) => (
                      <div key={link.label} className="block overflow-hidden py-1">
                        <motion.div
                          initial={{ y: '110%', rotate: 2 }}
                          animate={{ y: '0%', rotate: 0 }}
                          exit={{ y: '-100%', opacity: 0 }}
                          transition={{
                            duration: 0.65,
                            delay: 0.14 + idx * 0.065,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          <motion.a
                            href={link.href}
                            whileHover={{ x: 12 }}
                            transition={{ duration: 0.22, ease: 'easeOut' }}
                            onClick={(e) => {
                              e.preventDefault()
                              handleLinkClick(link.href)
                            }}
                            className="group inline-flex items-center gap-4 font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-black uppercase tracking-tight text-[#FAF7F2] hover:text-[#F4A5D8] transition-colors leading-[0.95] cursor-pointer"
                          >
                            <span>{link.label}</span>
                            <ArrowRight className="w-6 h-6 sm:w-8 sm:h-8 opacity-0 -translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-[#F4A5D8]" />
                          </motion.a>
                        </motion.div>
                      </div>
                    ))}
                  </nav>

                  {/* Secondary Contact & Hours Block: Clean Fade-Up */}
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-white/15 text-xs text-[#FAF7F2]/80"
                  >
                    {/* Left: Contact Block */}
                    <div className="space-y-3">
                      <div className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#FAF7F2]/60">
                        CONTACT
                      </div>
                      <div className="space-y-1.5 text-sm">
                        <div>
                          <a
                            href={brand.socialUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-white hover:underline transition-colors"
                          >
                            Instagram ({brand.socialHandle})
                          </a>
                        </div>
                        <div>
                          <a
                            href={contact.whatsappUrl || 'https://wa.me/919839012450?text=Hello%20Flothe'}
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-white hover:underline transition-colors"
                          >
                            WhatsApp (+91 98390 12450)
                          </a>
                        </div>
                        <div>
                          <a
                            href={`mailto:${contact.generalEmail}`}
                            className="hover:text-white hover:underline transition-colors"
                          >
                            {contact.generalEmail}
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Right: Find Us & Hours Block */}
                    <div className="space-y-3">
                      <div className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#FAF7F2]/60">
                        FIND US
                      </div>
                      <div className="space-y-1 text-xs leading-relaxed text-[#FAF7F2]/90">
                        <p>{location.street}</p>
                        <p>{location.cityStateZip}</p>
                        <p className="text-[#FAF7F2]/70 pt-0.5">{contact.phone}</p>
                      </div>

                      <div className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#FAF7F2]/60 pt-2">
                        HOURS
                      </div>
                      <div className="space-y-0.5 text-xs text-[#FAF7F2]/90">
                        {hours.map((h, i) => (
                          <div key={i} className="flex justify-between max-w-xs">
                            <span className="text-[#FAF7F2]/70">{h.days}:</span>
                            <span className="font-semibold">{h.times}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>

              </div>
            </div>

            {/* Bottom Overlay Bar: Soft fade & rise */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-16 w-full flex items-center justify-between text-[10px] sm:text-[11px] tracking-[0.25em] uppercase text-[#FAF7F2]/60 border-t border-white/10 shrink-0 relative z-10"
            >
              <div className="flex items-center gap-2">
                <span>☼</span>
                <span>IT'S {currentTime || '16:42'} IN KANPUR</span>
              </div>
              <div>
                <span>FLOTHE COFFEE &amp; BAKEHOUSE</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
