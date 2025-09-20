import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { ReportSection } from "@/components/report-section"
import { AlertsSection } from "@/components/alerts-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <ReportSection />
      <AlertsSection />
      <Footer />
    </main>
  )
}
