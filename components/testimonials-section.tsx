"use client"

import { nextDay } from "date-fns"
import { motion } from "framer-motion"
import { Quote } from "lucide-react"

const testimonials = [
  {
    quote: "ESA transformed our entire infrastructure in just 6 months. Their security-first approach gave us the confidence to scale rapidly without compromising on compliance.",
    author: "Sarah Chen",
    role: "CTO",
    company: "Meridian Financial",
    initials: "SC",
  },
  {
    quote: "The expertise and professionalism of the ESA team is unmatched. They delivered a complex multi-site deployment ahead of schedule and under budget.",
    author: "Michael Torres",
    role: "VP of IT",
    company: "HealthCore Systems",
    initials: "MT",
  },
  {
    quote: "Working with ESA has been a game-changer for our operations. Their hybrid cloud solution reduced our infrastructure costs by 40% while improving performance.",
    author: "David Park",
    role: "Director of Engineering",
    company: "Nexus Dynamics",
    initials: "DP",
  },
]

const logos = [
  "Meridian",
  "HealthCore",
  "Nexus",
  "Vertex",
  "Quantum",
  "Apex",
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 bg-secondary/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            Testimonials
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight text-balance">
            Trusted by{" "}
            <span className="text-primary">Industry Leaders</span>
          </h2>
          <p className="mt-6 text-muted-foreground text-lg max-w-3xl mx-auto">
            Hear from the enterprises that have transformed their infrastructure with ESA.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300"
            >
              <Quote className="w-10 h-10 text-primary/30 mb-6" />
              
              <p className="text-foreground leading-relaxed mb-8 text-balance">
                &quot;{testimonial.quote}&quot;
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold">
                  {testimonial.initials}
                </div>
                <div>
                  <div className="font-semibold text-foreground">{testimonial.author}</div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Client Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="pt-12 border-t border-border"
        >
          <p className="text-center text-muted-foreground text-sm mb-8">
            Trusted by innovative companies worldwide
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {logos.map((logo, index) => (
              <div
                key={index}
                className="text-muted-foreground/50 hover:text-muted-foreground transition-colors font-semibold text-xl tracking-tight"
              >
                {logo}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}



