import { BadgeCheck, Clock, DollarSign, Star, ThumbsUp, Wrench } from 'lucide-react'

const reasons = [
  { icon: BadgeCheck, title: 'Licensed & Insured', desc: 'Fully licensed in Virginia, Maryland, and DC. Fully bonded and insured for your complete peace of mind.', color: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40' },
  { icon: Clock, title: 'Fast Response Times', desc: 'Average 2-hour emergency response. Same-day service available for non-emergency repairs Monday through Saturday.', color: 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30' },
  { icon: DollarSign, title: 'Upfront Pricing', desc: 'No surprise fees. We give you a full written quote before any work begins — and we stick to it. Always.', color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30' },
  { icon: Wrench, title: 'Expert Technicians', desc: 'All technicians are NATE-certified with an average of 12 years of field experience. Background-checked and drug-tested.', color: 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-950/30' },
  { icon: Star, title: '4.9-Star Rated', desc: 'Over 600 verified Google reviews. We\'ve earned our reputation one satisfied customer at a time.', color: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30' },
  { icon: ThumbsUp, title: '100% Satisfaction', desc: 'Not happy with the work? We\'ll make it right — free of charge. Our satisfaction guarantee is in writing.', color: 'text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/30' },
]

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-14 items-start">
          {/* Left: sticky copy */}
          <div className="lg:col-span-2 lg:sticky lg:top-28">
            <p className="text-sm font-semibold text-blue-700 dark:text-blue-400 uppercase tracking-widest mb-3">Why AirPro</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-5">
              The HVAC Company That Shows Up — and Delivers
            </h2>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-8">
              We know you have options. Here&apos;s why thousands of homeowners and businesses in Arlington trust AirPro for every HVAC need.
            </p>

            <div className="grid grid-cols-3 gap-5 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              {[
                { value: '15+', label: 'Yrs experience' },
                { value: '4.9★', label: 'Google rating' },
                { value: '4,800+', label: 'Jobs done' },
              ].map(s => (
                <div key={s.label} className="text-center">
                  <p className="text-xl font-extrabold text-blue-700 dark:text-blue-400">{s.value}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: feature list */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {reasons.map(r => {
              const Icon = r.icon
              return (
                <div key={r.title} className="p-6 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 hover:shadow-md transition-shadow">
                  <div className={`w-11 h-11 rounded-xl ${r.color} flex items-center justify-center mb-4`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white mb-2">{r.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{r.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
