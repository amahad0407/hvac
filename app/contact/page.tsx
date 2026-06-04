import { ServiceForm } from '@/components/contact/ServiceForm'
import { Phone, Mail, MapPin, Clock, Zap } from 'lucide-react'

export default function ContactPage() {
  return (
    <div className="bg-slate-50 dark:bg-[#0b1120]">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 py-20 px-6 text-center">
        <p className="text-sm font-semibold text-blue-400 uppercase tracking-widest mb-3">Get In Touch</p>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-5">Request HVAC Service</h1>
        <p className="text-lg text-slate-300 max-w-xl mx-auto">
          Fill out the form and we&apos;ll call you within 30 minutes during business hours. For emergencies, call us directly.
        </p>
      </div>

      {/* Emergency strip */}
      <div className="bg-red-600 text-white py-3 px-6 text-center text-sm font-semibold">
        <Zap className="inline w-4 h-4 mr-1.5 mb-0.5" />
        24/7 Emergency Line: &nbsp;
        <a href="tel:+17035550142" className="underline font-bold hover:text-red-100 transition-colors">(703) 555-0142</a>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left: contact info */}
          <div className="lg:col-span-2 space-y-5">
            {/* Contact cards */}
            {[
              { icon: Phone, label: 'Phone', value: '(703) 555-0142', href: 'tel:+17035550142', sub: 'Call or text anytime' },
              { icon: Mail, label: 'Email', value: 'service@airprohvac.com', href: 'mailto:service@airprohvac.com', sub: 'Response within 2 hours' },
              { icon: MapPin, label: 'Address', value: '2850 Columbia Pike\nArlington, VA 22204', href: null, sub: 'Service throughout DMV' },
            ].map(item => {
              const Icon = item.icon
              const content = (
                <div className="flex items-start gap-4 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:shadow-md transition-shadow group">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-0.5">{item.label}</p>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 whitespace-pre-line group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">{item.value}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{item.sub}</p>
                  </div>
                </div>
              )
              return item.href ? <a key={item.label} href={item.href}>{content}</a> : <div key={item.label}>{content}</div>
            })}

            {/* Hours */}
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Business Hours</p>
              </div>
              <ul className="space-y-2 text-sm">
                {[
                  { day: 'Mon – Fri', hours: '7:00 AM – 7:00 PM' },
                  { day: 'Saturday', hours: '8:00 AM – 5:00 PM' },
                  { day: 'Sunday', hours: '9:00 AM – 3:00 PM' },
                ].map(h => (
                  <li key={h.day} className="flex justify-between text-slate-600 dark:text-slate-300">
                    <span className="font-medium">{h.day}</span><span>{h.hours}</span>
                  </li>
                ))}
                <li className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between">
                  <span className="font-bold text-red-600 dark:text-red-400">Emergency</span>
                  <span className="font-bold text-red-600 dark:text-red-400">24 / 7 / 365</span>
                </li>
              </ul>
            </div>

            {/* Map placeholder */}
            <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 h-52 bg-gradient-to-br from-blue-50 to-slate-100 dark:from-blue-950/30 dark:to-slate-800 relative flex flex-col items-center justify-center gap-2">
              <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'linear-gradient(rgba(0,0,200,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,200,0.5) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
              <MapPin className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              <p className="font-bold text-slate-700 dark:text-slate-200 text-sm">Arlington, VA 22204</p>
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 dark:text-blue-400 underline hover:text-blue-800 transition-colors">Open in Google Maps</a>
            </div>

            {/* Service area note */}
            <div className="p-5 rounded-2xl border border-blue-100 dark:border-blue-900 bg-blue-50 dark:bg-blue-950/20">
              <p className="text-xs font-semibold text-blue-700 dark:text-blue-400 uppercase tracking-wide mb-1.5">Service Area</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Arlington, Falls Church, McLean, Alexandria, Tysons, Rosslyn, Bethesda, Silver Spring, Washington DC, and surrounding communities within 40 miles.
              </p>
            </div>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mb-1">Service Request Form</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-7">We&apos;ll call you back within 30 minutes. Fields marked * are required.</p>
            <ServiceForm />
          </div>
        </div>
      </div>
    </div>
  )
}
