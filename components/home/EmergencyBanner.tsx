import { Phone, Zap } from 'lucide-react'

export function EmergencyBanner() {
  return (
    <div className="bg-red-600 text-white">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <p className="font-bold text-sm sm:text-base">24/7 Emergency HVAC Repair Available</p>
            <p className="text-red-100 text-xs sm:text-sm">AC down in summer? No heat in winter? We respond fast — day or night.</p>
          </div>
        </div>
        <a href="tel:+17035550142"
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-red-600 text-sm font-bold hover:bg-red-50 transition-colors shadow-md shrink-0 whitespace-nowrap">
          <Phone className="w-4 h-4" /> Call Now
        </a>
      </div>
    </div>
  )
}
