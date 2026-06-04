'use client'

import { useState, useEffect } from 'react'
import { Phone } from 'lucide-react'
import { cn } from '@/lib/utils'

export function EmergencyButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 200)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href="tel:+17035550142"
      aria-label="Emergency HVAC call"
      className={cn(
        'fixed bottom-6 left-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-full bg-red-600 text-white text-sm font-bold shadow-2xl shadow-red-600/40 hover:bg-red-700 transition-all duration-300',
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      )}
    >
      {/* Pulsing ring */}
      <span className="relative flex items-center justify-center w-5 h-5 shrink-0">
        <span className="pulse-ring absolute inset-0 rounded-full bg-red-600 opacity-60" />
        <Phone className="w-4 h-4 relative z-10" />
      </span>
      <span className="hidden sm:block">Emergency Call</span>
    </a>
  )
}
