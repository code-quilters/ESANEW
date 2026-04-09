import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ServicesSection } from "@/components/services-section"
import { ServerConfigurator } from "@/components/server-configurator"
import { ShopSection } from "@/components/shop-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ShopSection />
      <AboutSection />
      <ServicesSection />
      <ServerConfigurator />
      <ContactSection />
      <Footer />
    </main>
  )
}
