import { Star } from 'lucide-react'

const reviews = [
  { name: 'Marcus T.', location: 'Arlington, VA', initials: 'MT', color: 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300', rating: 5, service: 'AC Repair', text: 'My AC went out at 9pm on the hottest day of the year. AirPro had a tech at my house by 11pm and the unit was running again by midnight. I was floored. Best service call I have ever experienced.' },
  { name: 'Jennifer L.', location: 'Falls Church, VA', initials: 'JL', color: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300', rating: 5, service: 'Furnace Replacement', text: "Our furnace died in February. AirPro came out the next morning, gave us an honest quote with no pressure, and had the new system installed the same day. The price was fair and the crew was respectful of our home. Highly recommend." },
  { name: 'David R.', location: 'McLean, VA', initials: 'DR', color: 'bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300', rating: 5, service: 'Maintenance Plan', text: "I have been on their annual maintenance plan for 3 years. No breakdowns in that time, my energy bill dropped about 15%, and scheduling is always easy. Worth every penny." },
  { name: 'Priya M.', location: 'Tysons, VA', initials: 'PM', color: 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300', rating: 5, service: 'Duct Cleaning', text: "After the duct cleaning, the air quality in our house genuinely changed. My allergies have been so much better. The technician was thorough, professional, and explained everything. Really impressed." },
  { name: 'Tom C.', location: 'Rosslyn, VA', initials: 'TC', color: 'bg-sky-100 dark:bg-sky-900/40 text-sky-700 dark:text-sky-300', rating: 5, service: 'Commercial HVAC', text: "We have used AirPro for our office building for two years. Responsive, reliable, and they always show up on time. Our facilities manager says they are the best contractor we work with." },
]

function Stars({ n }: { n: number }) {
  return <div className="flex gap-0.5">{Array.from({ length: n }).map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}</div>
}

export function Testimonials() {
  return (
    <section className="py-20 bg-white dark:bg-[#0b1120]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold text-blue-700 dark:text-blue-400 uppercase tracking-widest mb-3">Customer Reviews</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">What Our Customers Say</h2>
          <div className="flex items-center justify-center gap-2">
            <Stars n={5} />
            <span className="text-slate-600 dark:text-slate-300 font-semibold">4.9 out of 5</span>
            <span className="text-slate-400 text-sm">· 600+ Google reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map(r => (
            <div key={r.name} className="flex flex-col p-6 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <Stars n={r.rating} />
                <span className="text-xs text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">{r.service}</span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1 mb-5">&ldquo;{r.text}&rdquo;</p>
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className={`w-9 h-9 rounded-full ${r.color} flex items-center justify-center text-xs font-bold shrink-0`}>{r.initials}</div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{r.name}</p>
                  <p className="text-xs text-slate-400">{r.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
