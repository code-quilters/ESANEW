import { Navbar } from "@/components/navbar"
import { ProjectsSection } from "@/components/projects-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Portfolio — ESA Technology",
  description: "Case studies and success stories from ESA Technology — enterprise infrastructure projects across finance, healthcare, defence, and more.",
}

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Portfolio hero */}
      <section className="pt-32 pb-16 text-center bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-3xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            Case Studies &amp; Success Stories
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground tracking-tight">
            Our <span className="text-primary">Portfolio</span>
          </h1>
          <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
            Detailed case studies from real enterprise deployments — from government defence
            agencies to global financial institutions and research universities.
          </p>
        </div>
      </section>

      <ProjectsSection />
      <TestimonialsSection />
      <Footer />
    </main>
  )
}
