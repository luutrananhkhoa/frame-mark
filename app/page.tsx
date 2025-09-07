import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Playground } from "@/components/playground"
import { Features } from "@/components/features"
import { Integrations } from "@/components/integrations"
import { Pricing } from "@/components/pricing"
import { FAQ } from "@/components/faq"
import { FinalCTA } from "@/components/final-cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Playground />
        <Features />
        <Integrations />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
