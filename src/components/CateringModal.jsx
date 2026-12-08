'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, Sparkles } from 'lucide-react'
import FlotheWordmark from './FlotheWordmark'
import { flotheData } from '../data/flotheData'

export default function CateringModal({ isOpen, onClose }) {
  const { catering } = flotheData
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    guests: '20–50 guests (House Party / Celebration)',
    selectedPackage: catering.packages[0].title,
    notes: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleReset = () => {
    setSubmitted(false)
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="catering-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/60 backdrop-blur-sm"
          onClick={handleReset}
        >
          <motion.div
            key="catering-modal-card"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl bg-[#FAF7F2] rounded-3xl border border-[#E5DDD1] shadow-2xl overflow-hidden my-8"
            role="dialog"
            aria-modal="true"
          >
            {/* Modal Close Button */}
            <button
              type="button"
              onClick={handleReset}
              className="absolute top-5 right-5 p-2 rounded-full text-[#6B5E54] hover:text-[#1C1917] hover:bg-[#E5DDD1] transition-colors z-10 cursor-pointer"
              aria-label="Close catering inquiry modal"
            >
              <X size={20} />
            </button>

            <div className="p-7 sm:p-10">
              {!submitted ? (
                <>
                  <div className="mb-6 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider text-[#C67D4E] bg-[#F3EDE4] border border-[#E5DDD1]">
                        <Sparkles className="w-3 h-3" />
                        <span>CATERING &amp; CELEBRATIONS</span>
                      </div>
                      <FlotheWordmark className="h-7 w-auto text-[#4A0414]" />
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917] tracking-tight">
                      Book Coffee &amp; Bakes
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6B5E54] font-normal leading-relaxed">
                      Tell us about your celebration or gathering. Our events team will prepare a personalized spread proposal within 24 hours.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="catering-name" className="block text-[11px] font-semibold tracking-wider uppercase text-[#1C1917] mb-1">
                          Your Name *
                        </label>
                        <input
                          id="catering-name"
                          required
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Aarav Sharma"
                          className="w-full px-4 py-2.5 rounded-xl border border-[#E5DDD1] bg-white text-sm text-[#1C1917] focus:outline-none focus:border-[#4A0414] focus:ring-1 focus:ring-[#4A0414] transition-colors"
                        />
                      </div>

                      <div>
                        <label htmlFor="catering-email" className="block text-[11px] font-semibold tracking-wider uppercase text-[#1C1917] mb-1">
                          Email Address *
                        </label>
                        <input
                          id="catering-email"
                          required
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="aarav@company.in"
                          className="w-full px-4 py-2.5 rounded-xl border border-[#E5DDD1] bg-white text-sm text-[#1C1917] focus:outline-none focus:border-[#4A0414] focus:ring-1 focus:ring-[#4A0414] transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="catering-phone" className="block text-[11px] font-semibold tracking-wider uppercase text-[#1C1917] mb-1">
                          Phone Number (WhatsApp) *
                        </label>
                        <input
                          id="catering-phone"
                          required
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="w-full px-4 py-2.5 rounded-xl border border-[#E5DDD1] bg-white text-sm text-[#1C1917] focus:outline-none focus:border-[#4A0414] focus:ring-1 focus:ring-[#4A0414] transition-colors"
                        />
                      </div>

                      <div>
                        <label htmlFor="catering-date" className="block text-[11px] font-semibold tracking-wider uppercase text-[#1C1917] mb-1">
                          Event Date *
                        </label>
                        <input
                          id="catering-date"
                          required
                          type="date"
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-[#E5DDD1] bg-white text-sm text-[#1C1917] focus:outline-none focus:border-[#4A0414] focus:ring-1 focus:ring-[#4A0414] transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="catering-guests" className="block text-[11px] font-semibold tracking-wider uppercase text-[#1C1917] mb-1">
                          Occasion &amp; Guest Count
                        </label>
                        <select
                          id="catering-guests"
                          value={formData.guests}
                          onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-[#E5DDD1] bg-white text-sm text-[#1C1917] focus:outline-none focus:border-[#4A0414] focus:ring-1 focus:ring-[#4A0414] transition-colors"
                        >
                          <option value="15-30 guests (House Party / High Tea)">15–30 guests (House Party / High Tea)</option>
                          <option value="20-50 guests (Birthday / Anniversary)">20–50 guests (Birthday / Anniversary)</option>
                          <option value="50-100 guests (Pre-Wedding / Sangeet / Mehendi)">50–100 guests (Pre-Wedding / Mehendi)</option>
                          <option value="25+ Hampers (Festive / Wedding Gifting)">25+ Hampers (Festive / Wedding Gifting)</option>
                          <option value="100+ guests (Full Barista Bar Pop-Up)">100+ guests (Full Barista Pop-Up Bar)</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="catering-package" className="block text-[11px] font-semibold tracking-wider uppercase text-[#1C1917] mb-1">
                          Preferred Package
                        </label>
                        <select
                          id="catering-package"
                          value={formData.selectedPackage}
                          onChange={(e) => setFormData({ ...formData, selectedPackage: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-[#E5DDD1] bg-white text-sm text-[#1C1917] focus:outline-none focus:border-[#4A0414] focus:ring-1 focus:ring-[#4A0414] transition-colors"
                        >
                          {catering.packages.map((pkg) => (
                            <option key={pkg.id} value={pkg.title}>
                              {pkg.title} ({pkg.price})
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="catering-notes" className="block text-[11px] font-semibold tracking-wider uppercase text-[#1C1917] mb-1">
                        Special Requests, Venue, or Dietary Notes
                      </label>
                      <textarea
                        id="catering-notes"
                        rows={3}
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        placeholder="E.g. eggless bake options, venue location in Civil Lines / Swaroop Nagar, cold brew preference for an evening terrace gathering..."
                        className="w-full px-4 py-2 rounded-xl border border-[#E5DDD1] bg-white text-sm text-[#1C1917] focus:outline-none focus:border-[#4A0414] focus:ring-1 focus:ring-[#4A0414] transition-colors resize-none"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full py-3.5 rounded-full bg-[#1C1917] text-[#FAF7F2] font-bold text-xs tracking-[0.18em] uppercase hover:bg-[#4A0414] transition-colors shadow-sm cursor-pointer"
                      >
                        Submit Catering Inquiry →
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                <div className="py-8 text-center space-y-4 animate-in zoom-in-95 duration-200">
                  <div className="w-16 h-16 rounded-full bg-[#4A0414]/15 text-[#4A0414] flex items-center justify-center mx-auto">
                    <CheckCircle size={36} />
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917]">
                    Inquiry Received!
                  </h3>

                  <p className="text-sm text-[#6B5E54] font-normal max-w-sm mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold text-[#1C1917]">{formData.name}</span>. Our team in Kanpur has received your celebration request for{' '}
                    <span className="font-semibold text-[#1C1917]">{formData.selectedPackage}</span> and will WhatsApp/email a custom menu proposal to{' '}
                    <span className="font-semibold text-[#1C1917]">{formData.phone || formData.email}</span> within 24 hours.
                  </p>

                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-6 py-2.5 rounded-full bg-[#1C1917] text-[#FAF7F2] text-[11px] font-bold uppercase tracking-[0.18em] hover:bg-[#4A0414] transition-colors cursor-pointer"
                    >
                      Close Window
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
