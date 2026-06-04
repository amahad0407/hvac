import Link from 'next/link'
import { Wind, Flame, Wrench, Filter, Shield, Zap, CheckCircle, Phone } from 'lucide-react'

const services = [
  {
    id: 'ac-repair',
    icon: Wind,
    title: 'AC Repair',
    tagline: 'Stay cool — we fix all makes and models, same day.',
    description: 'When your air conditioning fails, every hour counts. Our NATE-certified technicians diagnose and repair all AC brands and systems quickly and correctly. We carry a full parts inventory so most repairs are completed in a single visit.',
    benefits: ['Same-day service available', 'All brands & models', 'Parts carried on every truck', 'Written repair warranty', 'Free diagnostic with repair', 'No fix, no charge guarantee'],
    color: 'bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400',
    border: 'border-sky-100 dark:border-sky-900',
  },
  {
    id: 'heating-repair',
    icon: Flame,
    title: 'Heating Repair',
    tagline: 'Furnace, heat pump, or boiler — we restore warmth fast.',
    description: 'A broken heater in winter is a genuine emergency. AirPro provides rapid heating repair for furnaces, heat pumps, boilers, and radiant systems. We are available 24/7 for emergency calls and prioritize no-heat situations.',
    benefits: ['24/7 emergency response', 'Furnace, heat pump & boiler', 'Gas & electric systems', 'Carbon monoxide safety checks', 'Honest repair vs. replace advice', 'Financing available'],
    color: 'bg-orange-50 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400',
    border: 'border-orange-100 dark:border-orange-900',
  },
  {
    id: 'installation',
    icon: Wrench,
    title: 'HVAC Installation',
    tagline: 'New system, new efficiency — installed right the first time.',
    description: 'Whether you\'re replacing an aging system or installing HVAC in a new build, AirPro handles the full project from load calculation to start-up. We install Carrier, Lennox, Trane, and other top-rated brands with a 10-year labor warranty.',
    benefits: ['Free in-home assessment', 'Energy efficiency analysis', 'All major brands available', '10-year labor warranty', 'Permits pulled & handled', 'Utility rebate assistance'],
    color: 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400',
    border: 'border-blue-100 dark:border-blue-900',
  },
  {
    id: 'duct-cleaning',
    icon: Filter,
    title: 'Air Duct Cleaning',
    tagline: 'Cleaner ducts, cleaner air, lower energy bills.',
    description: 'Over time, your ductwork accumulates dust, allergens, mold spores, and debris that circulate through your home every time the system runs. Our professional duct cleaning removes years of buildup using commercial-grade vacuum equipment.',
    benefits: ['NADCA-certified process', 'Before/after photos provided', 'Allergen & mold remediation', 'Improves system efficiency', 'Dryer vent cleaning available', 'Air quality testing add-on'],
    color: 'bg-teal-50 dark:bg-teal-950/30 text-teal-600 dark:text-teal-400',
    border: 'border-teal-100 dark:border-teal-900',
  },
  {
    id: 'maintenance',
    icon: Shield,
    title: 'Maintenance Plans',
    tagline: 'Prevent breakdowns before they cost you.',
    description: 'Our seasonal maintenance plans keep your HVAC system running at peak efficiency year-round. Two tune-ups per year (spring AC, fall heating), priority scheduling, and exclusive discounts on repairs make our plans the smart investment.',
    benefits: ['2 tune-ups per year', 'Priority emergency scheduling', '15% discount on all repairs', 'Filter replacement included', 'Full system inspection report', 'Transferable with home sale'],
    color: 'bg-violet-50 dark:bg-violet-950/30 text-violet-600 dark:text-violet-400',
    border: 'border-violet-100 dark:border-violet-900',
  },
  {
    id: 'emergency',
    icon: Zap,
    title: 'Emergency Service',
    tagline: 'No heat? No AC? We answer 24/7 — including holidays.',
    description: 'HVAC emergencies don\'t wait for business hours. Our dedicated emergency line is staffed around the clock, every day of the year. A live dispatcher — not a machine — answers your call and routes the nearest available technician.',
    benefits: ['Live dispatcher answers 24/7', 'Avg. 2-hour response time', 'No after-hours upcharge*', 'All emergency types covered', 'Temporary cooling/heating solutions', '*Standard emergency rate applies'],
    color: 'bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400',
    border: 'border-red-100 dark:border-red-900',
  },
]

export default function ServicesPage() {
  return (
    <div className="bg-white dark:bg-[#0b1120]">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 py-20 px-6 text-center">
        <p className="text-sm font-semibold text-blue-400 uppercase tracking-widest mb-3">Our Services</p>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-5">Complete HVAC Services</h1>
        <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-8">
          Licensed, insured, and experienced technicians ready to solve any heating or cooling problem — same day in most cases.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="tel:+17035550142" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 transition-colors shadow-lg">
            <Phone className="w-4 h-4" /> (703) 555-0142
          </a>
          <Link href="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg border border-white/20 text-white font-semibold text-sm hover:bg-white/5 transition-colors">
            Request Service Online
          </Link>
        </div>
      </div>

      {/* Services */}
      <div className="max-w-6xl mx-auto px-6 py-16 space-y-10">
        {services.map(s => {
          const Icon = s.icon
          return (
            <div key={s.id} id={s.id} className={`rounded-2xl border ${s.border} bg-slate-50 dark:bg-slate-900 overflow-hidden`}>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-0">
                {/* Left */}
                <div className="md:col-span-3 p-8 md:p-10">
                  <div className={`w-12 h-12 rounded-xl ${s.color} flex items-center justify-center mb-5`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-1">{s.title}</h2>
                  <p className="text-blue-700 dark:text-blue-400 font-medium text-sm mb-4">{s.tagline}</p>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{s.description}</p>
                  <Link href="/contact" className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-lg bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition-colors">
                    Request This Service
                  </Link>
                </div>
                {/* Right — benefits */}
                <div className="md:col-span-2 p-8 md:p-10 border-t md:border-t-0 md:border-l border-slate-100 dark:border-slate-800">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-4">What&apos;s Included</p>
                  <ul className="space-y-3">
                    {s.benefits.map(b => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                        <CheckCircle className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" /> {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
