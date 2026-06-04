import { MapPin } from 'lucide-react'

const areas = [
  'Arlington, VA', 'Falls Church, VA', 'McLean, VA', 'Tysons, VA',
  'Alexandria, VA', 'Rosslyn, VA', 'Clarendon, VA', 'Ballston, VA',
  'Bethesda, MD', 'Silver Spring, MD', 'Washington, DC', 'Reston, VA',
]

export function ServiceArea() {
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Copy */}
          <div>
            <p className="text-sm font-semibold text-blue-700 dark:text-blue-400 uppercase tracking-widest mb-3">Service Area</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-5">
              Serving Arlington, VA and the Entire DMV
            </h2>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-8">
              We proudly serve homeowners and businesses across Northern Virginia, Maryland, and Washington, DC. Not sure if we cover your area? Give us a call — we probably do.
            </p>
            <div className="flex flex-wrap gap-2.5">
              {areas.map(area => (
                <div key={area} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900 text-blue-700 dark:text-blue-300 text-xs font-medium">
                  <MapPin className="w-3 h-3" /> {area}
                </div>
              ))}
            </div>
          </div>

          {/* Map placeholder */}
          <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-gradient-to-br from-blue-50 to-slate-100 dark:from-blue-950/30 dark:to-slate-800 h-80 flex flex-col items-center justify-center gap-3 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center">
              <MapPin className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="text-center">
              <p className="font-bold text-slate-700 dark:text-slate-200">Arlington, VA & DMV Area</p>
              <p className="text-sm text-slate-400 mt-1">Serving a 40-mile radius</p>
            </div>
            <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer"
              className="text-xs text-blue-600 dark:text-blue-400 underline hover:text-blue-800 dark:hover:text-blue-300 transition-colors">
              View on Google Maps
            </a>
            {/* Grid overlay for map feel */}
            <div className="absolute inset-0 opacity-5"
              style={{ backgroundImage: 'linear-gradient(rgba(0,0,200,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,200,0.5) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          </div>
        </div>
      </div>
    </section>
  )
}
