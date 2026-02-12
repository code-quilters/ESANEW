"use client"

import { motion } from "framer-motion"
import { 
  Server, 
  Shield, 
  Network, 
  HardDrive, 
  Monitor, 
  Cloud,
  ArrowRight
} from "lucide-react"
import { Button } from "@/components/ui/button"

const services = [
  {
    icon: Server,
    title: "Server Infrastructure",
    description: "Enterprise-grade servers designed for maximum performance, reliability, and scalability. Custom configurations for your specific workloads.",
    features: ["Rack & Blade Servers", "High Availability Clusters", "Load Balancing"],
  },
  {
    icon: Monitor,
    title: "Workstation Solutions",
    description: "Powerful workstations for demanding applications. From CAD to data science, we build machines that accelerate your productivity.",
    features: ["Custom Builds", "Pre-configured Systems", "Multi-GPU Setups"],
  },
  {
    icon: Shield,
    title: "Security Implementation",
    description: "Comprehensive security solutions meeting industry standards. Protect your data and infrastructure with military-grade protocols.",
    features: ["Zero Trust Architecture", "Endpoint Protection", "SIEM Integration"],
  },
  {
    icon: Network,
    title: "Network Architecture",
    description: "Design and deploy robust network infrastructure. From LAN to WAN, we create networks that scale with your business.",
    features: ["SD-WAN Solutions", "Network Segmentation", "VPN & Firewall"],
  },
  {
    icon: HardDrive,
    title: "Storage Solutions",
    description: "Enterprise storage systems for any workload. SAN, NAS, and hybrid solutions with enterprise-grade data protection.",
    features: ["SAN/NAS Setup", "Data Replication", "Backup & Recovery"],
  },
  {
    icon: Cloud,
    title: "Hybrid Cloud Integration",
    description: "Bridge on-premises and cloud infrastructure. Seamless integration with AWS, Azure, and Google Cloud platforms.",
    features: ["Cloud Migration", "Multi-Cloud Strategy", "Disaster Recovery"],
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-secondary/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            Our Services
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight text-balance">
            Comprehensive Enterprise{" "}
            <span className="text-primary">IT Solutions</span>
          </h2>
          <p className="mt-6 text-muted-foreground text-lg max-w-3xl mx-auto">
            From infrastructure design to implementation, we provide end-to-end services 
            that transform your technology landscape.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">{service.description}</p>
              
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button variant="ghost" className="p-0 h-auto text-primary hover:text-primary/80 group/btn">
                Learn More
                <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8">
            View All Services
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
