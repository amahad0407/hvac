import Link from 'next/link'
import { Wind, Flame, Wrench, Filter, Shield, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: Wind,
    title: 'AC Repair',
    description: 'Fast diagnosis and repair for all makes and models. We restore your cooling quickly — often same day.',
    href: '/services#ac-repair',
    color: 'bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400',
    border: 'hover:border-sky-200 dark:hover:border-sky-800',
  },
  {
    icon: Flame,
    title: 'Heating Repair',
    description: 'Furnace, heat pump, or boiler issues? Our technicians get your heat back on fast — no matter the season.',
    href: '/services#heating-repair',
    color: 'bg-orange-50 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400',
    border: 'hover:border-orange-200 dark:hover:border-orange-800',
  },
  {
    icon: Wrench,
    title: 'HVAC Installation',
    description: 'New construction or system replacement — we install top-rated brands with precision and a 10-year labor warranty.',
    href: '/services#installation',
    color: 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400',
    border: 'hover:border-blue-200 dark:hover:border-blue-800',
  },
  {
    icon: Filter,
    title: 'Air Duct Cleaning',
    description: 'Remove years of dust, allergens, and debris from your ductwork. Breathe cleaner air and improve system efficiency.',
    href: '/services#duct-cleaning',
    color: 'bg-teal-50 dark:bg-teal-950/30 text-teal-600 dark:text-teal-400',
    border: 'hover:border-teal-200 dark:hover:border-teal-800',
  },
  {
    icon: Shield,
    title: 'Maintenance Plans',
    description: 'Prevent breakdowns before they happen with our seasonal tune-up plans. Priority scheduling included.',
    href: '/services#maintenance',
    color: 'bg-violet-50 dark:bg-violet-950/30 text-violet-600 dark:text-violet-400',
    border: 'hover:border-violet-200 dark:hover:border-violet-800',
  },
]

export function Services() {
  return (
    <section className="py-20 bg-white dark:bg-[#0b1120]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold text-blue-700 dark:text-blue-400 uppercase tracking-widest mb-3">What We Do</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            Complete HVAC Services
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            From emergency repairs to full system replacements — we handle everything so you stay comfortable year-round.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(s => {
            const Icon = s.icon
            return (
              <Link key={s.title} href={s.href}
                className={`group p-7 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:shadow-lg transition-all duration-300 ${s.border}`}>
                <div className={`w-12 h-12 rounded-xl ${s.color} flex items-center justify-center mb-5`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">{s.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4">{s.description}</p>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400 group-hover:gap-2.5 transition-all">
                  Learn more <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            )
          })}

          {/* CTA card */}
          <div className="p-7 rounded-2xl border-2 border-dashed border-blue-200 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-950/20 flex flex-col items-center justify-center text-center">
            <p className="font-bold text-slate-900 dark:text-white mb-2">Not sure what you need?</p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">Our technicians will diagnose your system for free.</p>
            <Link href="/contact"
              className="px-5 py-2.5 rounded-lg bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition-colors">
              Get Free Diagnosis
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
