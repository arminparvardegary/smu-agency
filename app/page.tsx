import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import ValuesPillars from '@/components/ValuesPillars'
import WhyWorkWithUs from '@/components/WhyWorkWithUs'
import Process from '@/components/Process'
import GrowthVisual from '@/components/GrowthVisual'
import CaseStudies from '@/components/CaseStudies'
import TechStack from '@/components/TechStack'
import CTA from '@/components/CTA'

export default function Home() {
  return (
    <main className="bg-white min-h-screen">
      <Navigation />

      {/* Add spacing for fixed navigation */}
      <div className="h-20" />

      <Hero />
      <Services />
      <ValuesPillars />
      <WhyWorkWithUs />
      <Process />
      <GrowthVisual />
      <CaseStudies />
      <TechStack />
      <CTA />
      <Footer />
    </main>
  )
}
