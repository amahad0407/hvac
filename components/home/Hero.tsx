import Link from 'next/link'
import { Phone, ArrowRight, CheckCircle } from 'lucide-react'

const badges = ['Licensed & Insured', 'Same-Day Service', 'Free Estimates', '10-Year Warranty']

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
      {/* Geometric background pattern */}
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      {/* Blue glow */}
      <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-blue-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-800/20 rounded-full blur-3xl translate-y-1/2" />

      <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        {/* Left */}
        <div>
          {/* Emergency badge */}
          <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-600/20 border border-red-500/40 text-red-400 text-sm font-semibold mb-8">
            <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
            24/7 Emergency Service Available
          </div>

          <h1 className="animate-fade-up-2 text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-6">
            Fast & Reliable<br />
            <span className="text-blue-400">HVAC Services</span><br />
            You Can Trust
          </h1>

          <p className="animate-fade-up-2 text-lg text-slate-300 leading-relaxed mb-8 max-w-lg">
            Heating and cooling solutions for your home and business — delivered by licensed technicians with over 15 years of experience in the DMV area.
          </p>

          <div className="animate-fade-up-3 flex flex-col sm:flex-row gap-4 mb-10">
            <Link href="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-lg bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/30">
              Request Service <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="tel:+17035550142"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-lg border-2 border-white/20 text-white font-bold text-sm hover:border-white/40 hover:bg-white/5 transition-all">
              <Phone className="w-4 h-4" /> (703) 555-0142
            </a>
          </div>

          {/* Trust badges */}
          <div className="animate-fade-up-3 flex flex-wrap gap-3">
            {badges.map(b => (
              <div key={b} className="flex items-center gap-1.5 text-xs text-slate-300 bg-white/5 border border-white/10 rounded-full px-3 py-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-blue-400" /> {b}
              </div>
            ))}
          </div>
        </div>

        {/* Right — stat cards */}
        <div className="hidden lg:grid grid-cols-2 gap-4">
          {[
            { value: '15+', label: 'Years in Business', sub: 'Serving the DMV since 2009', color: 'from-blue-600/20 to-blue-800/10' },
            { value: '4,800+', label: 'Jobs Completed', sub: 'Homes & businesses served', color: 'from-slate-700/40 to-slate-800/20' },
            { value: '4.9★', label: 'Google Rating', sub: '600+ verified reviews', color: 'from-slate-700/40 to-slate-800/20' },
            { value: '<2 hr', label: 'Avg. Response', sub: 'For emergency calls', color: 'from-red-600/20 to-red-800/10' },
          ].map(card => (
            <div key={card.label} className={`bg-gradient-to-br ${card.color} border border-white/10 rounded-2xl p-6`}>
              <p className="text-3xl font-extrabold text-white mb-1">{card.value}</p>
              <p className="text-sm font-semibold text-slate-200">{card.label}</p>
              <p className="text-xs text-slate-400 mt-1">{card.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
