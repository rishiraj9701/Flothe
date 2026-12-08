'use client'

import { useState } from 'react'
import { Plus, Minus, MapPin, ArrowRight } from 'lucide-react'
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

function WhatsAppIcon({ className = 'w-4 h-4' }) {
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
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  )
}

export default function LocationMapSection() {
  const { location, contact } = flotheData
  const [zoomLevel, setZoomLevel] = useState(1)

  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(prev + 0.25, 1.75))
  }

  const handleZoomOut = () => {
    setZoomLevel((prev) => Math.max(prev - 0.25, 0.75))
  }

  const hoursList = [
    { day: 'Mon–Thu', hours: '11:00 AM – 10:30 PM' },
    { day: 'Fri–Sat', hours: '11:00 AM – 11:30 PM' },
    { day: 'Sunday', hours: '10:00 AM – 10:30 PM' },
  ]

  return (
    <section id="visit" className="bg-[#4A0414] text-[#FAF7F2] relative pt-24 pb-12 px-6 overflow-hidden">
      {/* 1. Top Organic Curved Boundary Transition from cream to deep burgundy */}
      <div className="absolute top-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-10 sm:h-16 text-[#FAF7F2] fill-current"
        >
          <path d="M0,0 C300,85 900,85 1200,0 L1200,0 L0,0 Z" />
        </svg>
      </div>

      <div className="max-w-6xl xl:max-w-7xl mx-auto px-6 sm:px-12 pt-6">
        
        {/* 2. Section Heading */}
        <div className="text-center">
          {/* Eyebrow with subtle horizontal lines */}
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="w-6 h-[1px] bg-white/40" />
            <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-white/80">
              COME ON OVER
            </span>
            <span className="w-6 h-[1px] bg-white/40" />
          </div>

          {/* Two-Line Centered Display Headline */}
          <div className="text-center">
            {/* Line 1: Hollow Outlined Uppercase */}
            <div
              className="text-4xl sm:text-6xl font-black uppercase tracking-tight leading-[0.95]"
              style={{
                WebkitTextStroke: '1.25px #FFFFFF',
                color: 'transparent',
              }}
            >
              FIND US IN
            </div>

            {/* Line 2: Solid Italic Script */}
            <div className="font-serif text-4xl sm:text-6xl font-bold italic text-[#FAF7F2] leading-[1.05] -mt-1">
              Civil Lines.
            </div>
          </div>
        </div>

        {/* 3. Side-by-Side Dual-Card Composition (Wider spread & generous horizontal gap) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 xl:gap-32 items-center mt-12 sm:mt-16">
          
          {/* Left Card: Custom Styled Map */}
          <div className="w-full max-w-xl aspect-[4/3] sm:aspect-square mx-auto rounded-2xl overflow-hidden bg-[#35020D] relative border border-white/15 shadow-2xl flex items-center justify-center">
            
            {/* Floating zoom controls */}
            <div className="absolute top-4 right-4 z-20 flex flex-col gap-1 bg-[#260107]/90 backdrop-blur-md rounded-xl border border-white/15 p-1 shadow-md">
              <button
                type="button"
                onClick={handleZoomIn}
                className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                title="Zoom in"
                aria-label="Zoom in on map"
              >
                <Plus size={16} />
              </button>
              <div className="w-full h-[1px] bg-white/15" />
              <button
                type="button"
                onClick={handleZoomOut}
                className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                title="Zoom out"
                aria-label="Zoom out on map"
              >
                <Minus size={16} />
              </button>
            </div>

            {/* Deep Burgundy/Rose-Tinted Vector Map Canvas */}
            <div
              className="w-full h-full transition-transform duration-300 ease-out flex items-center justify-center relative select-none"
              style={{ transform: `scale(${zoomLevel})` }}
            >
              <svg
                className="w-full h-full absolute inset-0"
                viewBox="0 0 600 600"
                preserveAspectRatio="xMidYMid slice"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Dark Burgundy Map Base */}
                <rect width="600" height="600" fill="#35020D" />

                {/* Parks / Green Park / Riverside zones */}
                <rect x="40" y="40" width="130" height="110" rx="12" fill="#290109" />
                <rect x="440" y="420" width="120" height="130" rx="14" fill="#290109" />

                {/* Ganges Bend / Canal Curve */}
                <path
                  d="M-40,480 C 180,510 380,450 640,530"
                  stroke="#240107"
                  strokeWidth="24"
                  fill="none"
                />

                {/* Arterial avenues — Mall Road & MG Road */}
                <line x1="-30" y1="180" x2="630" y2="180" stroke="#480514" strokeWidth="16" />
                <line x1="-30" y1="360" x2="630" y2="360" stroke="#540718" strokeWidth="20" />
                <line x1="-30" y1="360" x2="630" y2="360" stroke="#7A0B23" strokeWidth="1.5" strokeDasharray="4,4" />

                {/* Cross streets — Lane 3 corridor */}
                <line x1="180" y1="-30" x2="180" y2="630" stroke="#480514" strokeWidth="14" />
                <line x1="340" y1="-30" x2="340" y2="630" stroke="#540718" strokeWidth="20" />
                <line x1="480" y1="-30" x2="480" y2="630" stroke="#480514" strokeWidth="14" />

                {/* Secondary Laneways */}
                <line x1="180" y1="270" x2="480" y2="270" stroke="#420412" strokeWidth="10" />
                <line x1="260" y1="180" x2="260" y2="360" stroke="#420412" strokeWidth="8" />
                <line x1="410" y1="180" x2="410" y2="360" stroke="#420412" strokeWidth="8" />

                {/* Building Blocks */}
                <rect x="200" y="200" width="45" height="55" rx="6" fill="#3D0310" />
                <rect x="280" y="200" width="45" height="55" rx="6" fill="#3D0310" />
                <rect x="360" y="200" width="38" height="55" rx="6" fill="#3D0310" />
                <rect x="200" y="285" width="45" height="60" rx="6" fill="#3D0310" />
                <rect x="280" y="285" width="45" height="60" rx="6" fill="#4E0717" stroke="#F4A5D8" strokeWidth="1.2" />
                <rect x="360" y="285" width="38" height="60" rx="6" fill="#3D0310" />

                {/* Street Names Labels */}
                <text x="340" y="380" fill="#8C1732" fontSize="9" fontFamily="Plus Jakarta Sans" letterSpacing="2.5" textAnchor="middle" fontWeight="600">
                  LANE 3, CIVIL LINES
                </text>
                <text x="210" y="172" fill="#8C1732" fontSize="8" fontFamily="Plus Jakarta Sans" letterSpacing="1.5" fontWeight="600">
                  CIVIL LINES
                </text>
              </svg>

              {/* Central Animated Location Pin with Flothe Wordmark */}
              <div className="absolute top-[49%] left-[53%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none z-10">
                <div className="w-8 h-8 rounded-full bg-[#F4A5D8]/20 animate-ping absolute -top-1" />

                <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-[#FAF7F2] text-[#4A0414] shadow-xl border border-white">
                  <MapPin className="w-4 h-4 fill-current" />
                </div>

                <div className="mt-1 px-2.5 py-0.5 rounded-full bg-[#1A0106] text-[#FAF7F2] text-[9px] font-bold tracking-wider uppercase shadow-lg border border-white/20 whitespace-nowrap">
                  Flothe
                </div>
              </div>
            </div>

            {/* Bottom Floating Address Card Overlay */}
            <div className="absolute bottom-3 left-3 right-3 z-20 bg-[#260107]/90 backdrop-blur-md rounded-xl border border-white/15 p-3.5 shadow-lg flex items-center justify-between text-left">
              <div>
                <p className="text-xs font-semibold text-[#FAF7F2] tracking-wide">
                  {location.street}
                </p>
                <p className="text-[10px] text-white/60">
                  {location.cityStateZip}
                </p>
              </div>

              <a
                href={location.mapQueryUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F4A5D8] hover:bg-[#f7b8e1] text-[#140D0B] text-[10px] font-bold tracking-wider uppercase transition-colors shrink-0 shadow-sm"
              >
                <span>DIRECTIONS</span>
                <ArrowRight className="w-3 h-3" />
              </a>
            </div>

          </div>

          {/* Right Card: Hours & Contact Information */}
          <div className="flex flex-col justify-center text-left space-y-8 w-full max-w-xl mx-auto">
            
            {/* Opening Hours Block */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold tracking-[0.22em] uppercase text-white/70">
                OPENING HOURS
              </h4>

              <div className="space-y-2.5">
                {hoursList.map((slot) => (
                  <div
                    key={slot.day}
                    className="flex items-center justify-between border-b border-white/10 pb-2 text-sm sm:text-base font-normal"
                  >
                    <span className="text-[#FAF7F2]/85">{slot.day}</span>
                    <span className="font-mono text-xs sm:text-sm font-semibold text-[#F4A5D8] tracking-wider">
                      {slot.hours}
                    </span>
                  </div>
                ))}
              </div>

              <p className="text-[11px] text-white/50 pt-1">
                Fresh bakes ready from 11:00 AM · Kitchen and espresso close 30 minutes before closing.
              </p>
            </div>

            {/* Address & Landmark Block */}
            <div className="space-y-2 pt-2 border-t border-white/15">
              <h4 className="text-xs font-bold tracking-[0.22em] uppercase text-white/70">
                LOCATION &amp; LANDMARKS
              </h4>
              <p className="text-sm sm:text-base font-semibold text-white">
                {location.subheading}
              </p>
              <p className="text-xs sm:text-sm text-[#FAF7F2]/80 leading-relaxed">
                {location.street}, {location.cityStateZip}
              </p>
              <p className="text-xs text-[#FAF7F2]/60 pt-0.5">
                {location.transitNote}
              </p>
            </div>

            {/* Direct Connect / Quick Action Links */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={contact.whatsappUrl || `https://wa.me/919839012450?text=Hello%20Flothe`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-[#FAF7F2] text-xs font-semibold tracking-wider transition-colors border border-white/20"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                <span>WHATSAPP US</span>
              </a>

              <a
                href={`mailto:${contact.generalEmail}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-[#FAF7F2] text-xs font-semibold tracking-wider transition-colors border border-white/20"
              >
                <span>EMAIL US</span>
              </a>

              <a
                href="https://instagram.com/flothe.coffee"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-[#FAF7F2] text-xs font-semibold tracking-wider transition-colors border border-white/20"
              >
                <InstagramIcon className="w-4 h-4 text-[#F4A5D8]" />
                <span>@FLOTHE.COFFEE</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
