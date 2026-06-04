import Link from 'next/link'
import { Wind, Phone, Mail, MapPin, Clock } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-slate-300">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2.5 font-bold text-xl text-white mb-4">
              <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center">
                <Wind className="w-5 h-5 text-white" />
              </div>
              AirPro <span className="text-blue-400 ml-1">HVAC</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              Fast, reliable HVAC services for homes and businesses across Arlington, VA and the DMV area.
            </p>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600/20 border border-red-500/30 text-red-400 text-xs font-semibold">
              <div className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
              24/7 Emergency Service
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wide mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {[
                { href: '/', label: 'Home' },
                { href: '/services', label: 'Our Services' },
                { href: '/about', label: 'About Us' },
                { href: '/contact', label: 'Request Service' },
              ].map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-slate-400 hover:text-blue-400 transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wide mb-4">Business Hours</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="flex items-center gap-2"><Clock className="w-3.5 h-3.5 text-blue-400 shrink-0" /> Mon–Fri: 7am – 7pm</li>
              <li className="flex items-center gap-2"><Clock className="w-3.5 h-3.5 text-blue-400 shrink-0" /> Saturday: 8am – 5pm</li>
              <li className="flex items-center gap-2"><Clock className="w-3.5 h-3.5 text-blue-400 shrink-0" /> Sunday: 9am – 3pm</li>
              <li className="text-red-400 font-semibold mt-2 text-xs">Emergency: 24/7/365</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wide mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                <span>2850 Columbia Pike<br />Arlington, VA 22204</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <a href="tel:+17035550142" className="hover:text-blue-400 transition-colors font-medium">(703) 555-0142</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <a href="mailto:service@airprohvac.com" className="hover:text-blue-400 transition-colors">service@airprohvac.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} AirPro HVAC Services. All rights reserved. · Licensed & Insured · VA Lic #2705145832</p>
          <p>Designed by My Portfolio Studio</p>
        </div>
      </div>
    </footer>
  )
}
