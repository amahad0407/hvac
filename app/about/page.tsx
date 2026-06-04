import Link from 'next/link'
import { CheckCircle, Award, Users, Phone } from 'lucide-react'

const team = [
  { initials: 'MR', name: 'Mike Rodriguez', title: 'Founder & Master HVAC Technician', exp: '22 yrs experience', certs: 'NATE Certified · EPA 608 · VA Master License', bio: 'Mike founded AirPro in 2009 after spending a decade as a senior technician at two major HVAC firms in the DMV. His goal was simple: build an HVAC company that he himself would want to call.', color: 'from-blue-600 to-blue-800' },
  { initials: 'SA', name: 'Sandra Alvarez', title: 'Lead Installation Technician', exp: '14 yrs experience', certs: 'NATE Certified · BPI Building Analyst', bio: 'Sandra specializes in complex residential and light commercial installations. Known for clean, efficient work and her ability to explain technical details in plain English.', color: 'from-teal-600 to-teal-800' },
  { initials: 'DJ', name: 'Darius Johnson', title: 'Senior Service Technician', exp: '11 yrs experience', certs: 'NATE Certified · EPA 608 · MD License', bio: 'Darius handles our most challenging diagnostic cases. His customers frequently request him by name and he maintains a 4.99-star personal rating across 300+ jobs.', color: 'from-violet-600 to-violet-800' },
  { initials: 'PL', name: 'Patricia Lee', title: 'Office Manager & Dispatch', exp: '9 yrs with AirPro', certs: 'Customer Service Excellence Award 2023', bio: 'Patricia is the voice most customers hear first. She coordinates all scheduling, handles emergency dispatch, and makes sure every appointment runs on time.', color: 'from-emerald-600 to-emerald-800' },
]

const values = [
  { icon: CheckCircle, title: 'Honesty First', desc: 'We tell you exactly what\'s wrong, what it costs, and what we recommend — with no upselling.' },
  { icon: Award, title: 'Technical Excellence', desc: 'Every technician is NATE-certified and completes ongoing training on new systems and refrigerants.' },
  { icon: Users, title: 'Community Roots', desc: 'We live and work here. Supporting the Arlington community isn\'t a slogan — it\'s why we do what we do.' },
]

export default function AboutPage() {
  return (
    <div className="bg-white dark:bg-[#0b1120]">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 py-20 px-6 text-center">
        <p className="text-sm font-semibold text-blue-400 uppercase tracking-widest mb-3">About AirPro HVAC</p>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-5">Local. Licensed. Trusted.</h1>
        <p className="text-lg text-slate-300 max-w-2xl mx-auto">
          Serving Northern Virginia and the DMV since 2009 — built on honest work, fair prices, and a team that genuinely cares.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-16 space-y-20">
        {/* Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div>
            <p className="text-sm font-semibold text-blue-700 dark:text-blue-400 uppercase tracking-widest mb-3">Our Story</p>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-5">Started in a Truck. Built on Referrals.</h2>
            <div className="space-y-4 text-slate-600 dark:text-slate-300 leading-relaxed">
              <p>AirPro HVAC was founded in 2009 by Mike Rodriguez, a master technician who had spent a decade watching homeowners get overcharged and underserved by large HVAC companies. He started AirPro with one truck, one apprentice, and a commitment to doing things differently.</p>
              <p>Within two years, AirPro was fully booked through word of mouth alone. Today, we operate a fleet of fully-stocked service vehicles, employ 12 full-time technicians, and have completed over 4,800 jobs across the DMV area.</p>
              <p>We haven&apos;t run a single paid ad. Every customer we have came from a neighbor&apos;s recommendation, an online review, or a return call from a satisfied homeowner. That&apos;s the metric we care about most.</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">
            {[
              { value: '2009', label: 'Founded in Arlington, VA' },
              { value: '12', label: 'Full-time technicians' },
              { value: '4,800+', label: 'Jobs completed' },
              { value: '4.9★', label: '600+ Google reviews' },
            ].map(s => (
              <div key={s.label} className="p-6 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-center">
                <p className="text-3xl font-extrabold text-blue-700 dark:text-blue-400 mb-1">{s.value}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div>
          <div className="text-center mb-10">
            <p className="text-sm font-semibold text-blue-700 dark:text-blue-400 uppercase tracking-widest mb-3">Our Values</p>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">What We Stand For</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map(v => {
              const Icon = v.icon
              return (
                <div key={v.title} className="p-8 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white mb-2">{v.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{v.desc}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Credentials */}
        <div className="rounded-2xl border border-blue-100 dark:border-blue-900 bg-blue-50 dark:bg-blue-950/20 p-8">
          <p className="text-sm font-semibold text-blue-700 dark:text-blue-400 uppercase tracking-widest mb-5">Licenses & Credentials</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              'Virginia HVAC Contractor License #2705145832',
              'Maryland Home Improvement License #133064',
              'DC Business License #404-HVAC-2019',
              'EPA 608 Universal Certification',
              'NATE (North American Technician Excellence)',
              'Carrier Factory Authorized Dealer',
              'Lennox Premier Dealer',
              'BBB Accredited Business — A+ Rating',
              '$2M General Liability Insurance',
            ].map(c => (
              <div key={c} className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                <CheckCircle className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" /> {c}
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div>
          <div className="text-center mb-10">
            <p className="text-sm font-semibold text-blue-700 dark:text-blue-400 uppercase tracking-widest mb-3">The Team</p>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">The People Behind AirPro</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {team.map(m => (
              <div key={m.name} className="flex gap-5 p-7 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:shadow-md transition-shadow">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${m.color} flex items-center justify-center text-white text-xl font-bold shrink-0`}>
                  {m.initials}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">{m.name}</h3>
                  <p className="text-sm text-blue-700 dark:text-blue-400 font-medium mb-0.5">{m.title}</p>
                  <p className="text-xs text-slate-400 mb-3">{m.exp} · {m.certs}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{m.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-slate-600 dark:text-slate-300 mb-6 text-lg font-medium">Ready to experience the AirPro difference?</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="px-8 py-3.5 rounded-lg bg-blue-700 text-white font-bold text-sm hover:bg-blue-800 transition-colors">
              Request Service
            </Link>
            <a href="tel:+17035550142" className="flex items-center gap-2 px-8 py-3.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              <Phone className="w-4 h-4" /> (703) 555-0142
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
