import Link from 'next/link'
import { Phone, ArrowRight } from 'lucide-react'

export function CTABanner() {
  return (
    <section className="py-20 bg-white dark:bg-[#0b1120]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-blue-700 via-blue-800 to-blue-900 p-12 text-center shadow-2xl shadow-blue-700/20">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          <div className="relative">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
              24/7 Emergency Line Open Now
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              Need HVAC Help Today?
            </h2>
            <p className="text-blue-100 text-lg mb-8 max-w-xl mx-auto">
              Don&apos;t sweat it — or freeze. Our licensed technicians are ready to respond fast. Call now or submit a request online.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="tel:+17035550142"
                className="flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-blue-800 font-bold text-sm hover:bg-blue-50 transition-colors shadow-lg">
                <Phone className="w-4 h-4" /> (703) 555-0142
              </a>
              <Link href="/contact"
                className="flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-white/30 text-white font-bold text-sm hover:bg-white/10 hover:border-white/50 transition-all">
                Request Service Online <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
