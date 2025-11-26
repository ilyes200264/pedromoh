import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import QuickFindings from '@/components/QuickFindings'
import RequestedFeatures from '@/components/RequestedFeatures'
import AdditionalOpportunities from '@/components/AdditionalOpportunities'
import CompetitorSnapshot from '@/components/CompetitorSnapshot'
import Roadmap from '@/components/Roadmap'
import Footer from '@/components/Footer'
import ScrollToTop from '@/components/ScrollToTop'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <QuickFindings />
      <RequestedFeatures />
      <AdditionalOpportunities />
      <CompetitorSnapshot />
      <Roadmap />
      <Footer />
      <ScrollToTop />
    </main>
  )
}

