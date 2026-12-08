'use client'

import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StorySection from './components/StorySection'
import StoryShowcaseBand from './components/StoryShowcaseBand'
import MenuSection from './components/MenuSection'
import CateringSection from './components/CateringSection'
import SocialStrip from './components/SocialStrip'
import LocationMapSection from './components/LocationMapSection'
import Footer from './components/Footer'
import CateringModal from './components/CateringModal'

export default function App() {
  const [isCateringModalOpen, setIsCateringModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1C1917] selection:bg-[#4A0414]/15 selection:text-[#4A0414] flex flex-col font-sans">
      {/* 1. Transparent Floating Header with Contrast Adaptation */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 2. Inset / Full-Bleed Scroll-Linked Hero */}
        <Hero />

        {/* 3. Our Story (Centered Editorial Header) */}
        <StorySection />

        {/* 4. Story Showcase Band (Organic Curved Burgundy Ribbon, Video & Photo Deck) */}
        <StoryShowcaseBand />

        {/* 5. Menu Section — Spacious Editorial Grid */}
        <MenuSection />

        {/* 6. Catering & Events Feature Banner */}
        <CateringSection onOpenModal={() => setIsCateringModalOpen(true)} />

        {/* 7. Social / Community Strip */}
        <SocialStrip />

        {/* 8. Location & Architectural Interactive Vector Map */}
        <LocationMapSection />
      </main>

      {/* 9. Multi-Column Editorial Footer */}
      <Footer />

      {/* Interactive Catering Inquiry Modal */}
      <CateringModal
        isOpen={isCateringModalOpen}
        onClose={() => setIsCateringModalOpen(false)}
      />
    </div>
  )
}
