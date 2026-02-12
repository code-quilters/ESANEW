"use client"

import { motion } from "framer-motion"
import { CheckCircle2, Award, Users, Building2 } from "lucide-react"

const features = [
  "ISO 27001 Certified Security",
  "Enterprise-Grade Hardware",
  "Custom Infrastructure Design",
  "24/7 Technical Support",
]

const highlights = [
  {
    icon: Award,
    title: "Award-Winning Solutions",
    description: "Recognized globally for excellence in enterprise IT infrastructure and security implementation.",
  },
  {
    icon: Users,
    title: "Expert Engineering Team",
    description: "50+ certified engineers specializing in server architecture, networking, and cybersecurity.",
  },
  {
    icon: Building2,
    title: "Fortune 500 Trusted",
    description: "Trusted by leading enterprises across finance, healthcare, and technology sectors.",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              About ESA
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight tracking-tight text-balance">
              We Are Increasing Business Success With{" "}
              <span className="text-primary">Technology</span>
            </h2>
            
            <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
              Enterprise Server Architecture (ESA) is a leading provider of enterprise-scale server 
              and workstation solutions. We specialize in designing, implementing, and maintaining 
              complete IT infrastructure that meets the highest security standards.
            </p>
            
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Our comprehensive approach covers everything from initial consultation and hardware 
              procurement to deployment, security hardening, and ongoing support. We empower 
              businesses to focus on growth while we handle the technology.
            </p>

            <ul className="mt-8 space-y-4">
              {features.map((feature, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{feature}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right Column - Stats Cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Experience Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-primary text-primary-foreground text-center"
            >
              <div className="text-5xl font-bold">15+</div>
              <div className="text-lg mt-2 opacity-90">Years of Excellence</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
