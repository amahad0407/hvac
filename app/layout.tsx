import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { EmergencyButton } from '@/components/layout/EmergencyButton'
import { DemoBanner } from '@/components/layout/DemoBanner'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'AirPro HVAC Services — Arlington, VA | 24/7 Emergency Repair',
  description: 'Fast, reliable HVAC repair, installation, and maintenance in Arlington VA and the DMV area. Licensed & insured. 24/7 emergency service. Call (703) 555-0142.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen flex flex-col bg-white dark:bg-[#0b1120] text-slate-900 dark:text-slate-100 antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange={false}>
          <DemoBanner />
          <Navbar />
          {/* Account for navbar + top bar height */}
          <main className="flex-1 pt-[88px]">{children}</main>
          <Footer />
          <EmergencyButton />
        </ThemeProvider>
      </body>
    </html>
  )
}
