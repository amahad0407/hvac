'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'
import { Phone, Menu, X, Sun, Moon, Wind } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

const PHONE = '(703) 555-0142'
const PHONE_HREF = 'tel:+17035550142'

export function Navbar() {
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    setMounted(true)
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={cn(
      'fixed top-0 inset-x-0 z-50 transition-all duration-300',
      scrolled || menuOpen
        ? 'bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl shadow-md border-b border-slate-100 dark:border-slate-800'
        : 'bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800'
    )}>
      {/* Top bar - emergency line */}
      <div className="bg-blue-700 dark:bg-blue-800 text-white text-xs py-1.5 px-6 text-center tracking-wide">
        <span className="font-semibold">24/7 Emergency HVAC Service</span>
        <span className="mx-3 opacity-50">·</span>
        <a href={PHONE_HREF} className="font-bold hover:text-blue-200 transition-colors">{PHONE}</a>
      </div>

      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" onClick={() => setMenuOpen(false)} className="flex items-center gap-2.5 font-bold text-xl text-slate-900 dark:text-white">
          <div className="w-9 h-9 rounded-lg bg-blue-700 flex items-center justify-center shadow">
            <Wind className="w-5 h-5 text-white" />
          </div>
          <span>AirPro <span className="text-blue-700 dark:text-blue-400">HVAC</span></span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <Link key={link.href} href={link.href}
              className={cn('text-sm font-medium transition-colors',
                pathname === link.href
                  ? 'text-blue-700 dark:text-blue-400'
                  : 'text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400'
              )}
            >{link.label}</Link>
          ))}
        </nav>

        {/* Desktop right actions */}
        <div className="hidden md:flex items-center gap-3">
          <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Toggle theme">
            {mounted ? (theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />) : <div className="w-4 h-4" />}
          </button>
          <a href={PHONE_HREF}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-400 text-sm font-semibold hover:bg-blue-50 dark:hover:bg-blue-950/50 transition-colors">
            <Phone className="w-3.5 h-3.5" />{PHONE}
          </a>
          <Link href="/contact"
            className="px-4 py-2 rounded-lg bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition-colors shadow-sm">
            Request Service
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-2">
          <a href={PHONE_HREF}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-700 text-white text-sm font-semibold">
            <Phone className="w-3.5 h-3.5" /> Call
          </a>
          <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            {mounted ? (theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />) : <div className="w-4 h-4" />}
          </button>
          <button onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 px-6 pb-6 space-y-1">
          {navLinks.map(link => (
            <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}
              className={cn('block py-3 text-sm font-medium border-b border-slate-100 dark:border-slate-800 transition-colors',
                pathname === link.href ? 'text-blue-700 dark:text-blue-400' : 'text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-blue-400'
              )}>{link.label}</Link>
          ))}
          <div className="pt-3">
            <Link href="/contact" onClick={() => setMenuOpen(false)}
              className="block text-center py-3 rounded-lg bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition-colors">
              Request Service
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
