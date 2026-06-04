import { Hero } from '@/components/home/Hero'
import { EmergencyBanner } from '@/components/home/EmergencyBanner'
import { Services } from '@/components/home/Services'
import { WhyChooseUs } from '@/components/home/WhyChooseUs'
import { Testimonials } from '@/components/home/Testimonials'
import { ServiceArea } from '@/components/home/ServiceArea'
import { CTABanner } from '@/components/home/CTABanner'

export default function HomePage() {
  return (
    <>
      <Hero />
      <EmergencyBanner />
      <Services />
      <WhyChooseUs />
      <Testimonials />
      <ServiceArea />
      <CTABanner />
    </>
  )
}
