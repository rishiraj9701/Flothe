import FlotheWordmark from './FlotheWordmark'

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#4A0414] text-[#FAF7F2] pt-2 pb-12 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        
        {/* Massive, Centered Flowing Flothe Script Wordmark */}
        <div className="text-center my-10 sm:my-16 select-none">
          <a href="#" className="inline-flex items-center focus:outline-none" aria-label="Flothe home">
            <FlotheWordmark className="h-16 sm:h-24 md:h-28 w-auto text-[#FAF7F2] mx-auto hover:opacity-90 transition-opacity" />
          </a>
        </div>

        {/* Bottom Thin Hairline & Metadata Strip */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between text-[10px] tracking-[0.18em] text-white/40 uppercase gap-4">
          <div>
            © 2026 FLOTHE · ALL RIGHTS RESERVED
          </div>
          <div className="flex items-center gap-3">
            <a href="#" className="hover:text-white/80 transition-colors">
              PRIVACY
            </a>
            <span className="text-white/20">|</span>
            <a href="#" className="hover:text-white/80 transition-colors">
              TERMS
            </a>
          </div>
        </div>

      </div>
    </footer>
  )
}
