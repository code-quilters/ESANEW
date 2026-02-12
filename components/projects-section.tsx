"use client"

import { motion } from "framer-motion"
import { Server, Shield, Cloud, Network, CheckCircle2, Users, Clock, TrendingUp } from "lucide-react"

const projects = [
  {
    title: "Global Financial Institution",
    category: "Data Center Infrastructure",
    description: "Complete data center build-out with 500+ rack servers, multi-site replication, and zero-trust security architecture for one of the largest financial institutions in Europe.",
    icon: Server,
    stats: [
      { label: "Servers Deployed", value: "500+" },
      { label: "Uptime Achieved", value: "99.999%" },
      { label: "Annual Savings", value: "$2M" },
    ],
    challenge: "The client needed to modernize their aging data center infrastructure while maintaining 24/7 operations and meeting strict regulatory requirements for financial data handling.",
    solution: "We designed and implemented a phased migration strategy, deploying state-of-the-art blade servers with redundant power and cooling systems. Our zero-trust architecture ensured complete data isolation between departments.",
    results: [
      "Reduced latency by 60% for trading applications",
      "Achieved full compliance with GDPR and PCI-DSS",
      "Implemented automated failover across 3 geographic regions",
      "Reduced energy consumption by 40% with modern hardware",
    ],
    technologies: ["Dell PowerEdge", "VMware vSphere", "Cisco Nexus", "Palo Alto Networks"],
    duration: "18 months",
    teamSize: "24 engineers",
  },
  {
    title: "Healthcare Network Transformation",
    category: "Security Implementation",
    description: "HIPAA-compliant infrastructure upgrade across 50 healthcare facilities with end-to-end encryption, comprehensive audit logging, and zero security breaches since deployment.",
    icon: Shield,
    stats: [
      { label: "Facilities", value: "50" },
      { label: "Compliance", value: "HIPAA" },
      { label: "Security Breaches", value: "Zero" },
    ],
    challenge: "A major healthcare provider needed to unify their IT infrastructure across 50 facilities while ensuring HIPAA compliance and protecting sensitive patient data from increasingly sophisticated cyber threats.",
    solution: "ESA implemented a comprehensive security overhaul including network segmentation, encrypted data transmission, multi-factor authentication, and 24/7 security monitoring with automated threat response.",
    results: [
      "Unified security policies across all 50 locations",
      "Reduced security incident response time from hours to minutes",
      "Achieved 100% HIPAA compliance audit score",
      "Implemented real-time threat detection and prevention",
    ],
    technologies: ["Fortinet Security Fabric", "CrowdStrike", "Splunk SIEM", "Azure AD"],
    duration: "12 months",
    teamSize: "18 engineers",
  },
  {
    title: "Tech Startup Scale-Up",
    category: "Cloud Migration",
    description: "Hybrid cloud architecture enabling 10x scaling capability with automated disaster recovery, reducing infrastructure costs by 40% while improving performance.",
    icon: Cloud,
    stats: [
      { label: "Scaling Capability", value: "10x" },
      { label: "Cost Reduction", value: "40%" },
      { label: "Recovery Time", value: "2hr" },
    ],
    challenge: "A rapidly growing SaaS startup needed infrastructure that could scale with their exponential user growth while maintaining cost efficiency and ensuring business continuity.",
    solution: "We architected a hybrid cloud solution combining on-premise high-performance computing with elastic cloud resources. Kubernetes orchestration enabled automatic scaling based on demand.",
    results: [
      "Handled 10x traffic surge during product launch",
      "Reduced monthly infrastructure costs by $150,000",
      "Implemented automated backup with 2-hour RPO",
      "Zero downtime deployments with blue-green strategy",
    ],
    technologies: ["AWS", "Kubernetes", "Terraform", "HashiCorp Vault"],
    duration: "6 months",
    teamSize: "8 engineers",
  },
  {
    title: "Manufacturing Enterprise IoT",
    category: "Network Architecture",
    description: "Industrial IoT network deployment connecting 10,000+ devices with real-time monitoring, predictive analytics, and edge computing capabilities across 12 manufacturing plants.",
    icon: Network,
    stats: [
      { label: "Connected Devices", value: "10K+" },
      { label: "Plants", value: "12" },
      { label: "Data Points/Sec", value: "1M" },
    ],
    challenge: "A global manufacturing company needed to connect thousands of industrial sensors and machines across multiple plants to enable predictive maintenance and optimize production efficiency.",
    solution: "ESA designed a robust industrial network with edge computing nodes at each plant, secure MQTT messaging, and a centralized data lake for analytics. Custom dashboards provided real-time visibility.",
    results: [
      "Reduced unplanned downtime by 75%",
      "Predictive maintenance savings of $3M annually",
      "Real-time production optimization increased output by 15%",
      "Secure OT/IT network convergence",
    ],
    technologies: ["Siemens Industrial Edge", "AWS IoT", "InfluxDB", "Grafana"],
    duration: "24 months",
    teamSize: "32 engineers",
  },
  {
    title: "Government Defense Agency",
    category: "Secure Infrastructure",
    description: "Top-secret classified data center with air-gapped networks, biometric access controls, and military-grade encryption for a national defense agency.",
    icon: Shield,
    stats: [
      { label: "Security Clearance", value: "Top Secret" },
      { label: "Data Centers", value: "3" },
      { label: "Compliance", value: "FedRAMP High" },
    ],
    challenge: "A government defense agency required a completely isolated, highly secure infrastructure capable of handling classified information while meeting stringent federal security requirements.",
    solution: "ESA designed and built three air-gapped data centers with biometric multi-factor authentication, hardware security modules (HSM) for encryption key management, and comprehensive physical security measures including Faraday caging.",
    results: [
      "Achieved FedRAMP High and NIST 800-171 compliance",
      "Zero security incidents over 5 years of operation",
      "Implemented quantum-resistant encryption protocols",
      "Built redundant communication via secure satellite links",
    ],
    technologies: ["HPE ProLiant", "Aruba Secure Networks", "Thales HSM", "Splunk Government"],
    duration: "36 months",
    teamSize: "45 engineers",
  },
  {
    title: "E-Commerce Platform Overhaul",
    category: "High-Performance Computing",
    description: "Complete infrastructure redesign for a major e-commerce platform handling 50 million daily transactions with sub-100ms response times during peak Black Friday traffic.",
    icon: Server,
    stats: [
      { label: "Daily Transactions", value: "50M" },
      { label: "Response Time", value: "<100ms" },
      { label: "Revenue Increase", value: "35%" },
    ],
    challenge: "An international e-commerce company experienced frequent outages during high-traffic events, losing millions in revenue. Their legacy infrastructure could not scale to meet demand during flash sales and holidays.",
    solution: "We implemented a globally distributed architecture with edge caching, auto-scaling compute clusters, and a multi-region database with real-time synchronization. Load balancing ensures traffic distribution across availability zones.",
    results: [
      "Handled 10x normal traffic on Black Friday with zero downtime",
      "Reduced page load times from 3 seconds to under 500ms",
      "35% increase in conversion rate due to improved performance",
      "99.99% uptime achieved across all regions",
    ],
    technologies: ["Google Cloud Platform", "Redis Enterprise", "Cloudflare", "PostgreSQL"],
    duration: "10 months",
    teamSize: "20 engineers",
  },
  {
    title: "University Research Computing",
    category: "HPC Cluster",
    description: "High-performance computing cluster for advanced scientific research including AI/ML workloads, genomics processing, and climate modeling simulations.",
    icon: Network,
    stats: [
      { label: "Compute Nodes", value: "1,200" },
      { label: "GPU Cards", value: "480" },
      { label: "Storage", value: "15PB" },
    ],
    challenge: "A leading research university needed massive computational power for cutting-edge research in artificial intelligence, genomics, and climate science, while providing shared access to multiple research departments.",
    solution: "ESA deployed a state-of-the-art HPC cluster with NVIDIA GPU nodes, high-speed InfiniBand interconnects, and a parallel file system. A sophisticated job scheduling system ensures fair resource allocation among research groups.",
    results: [
      "Reduced genomics processing time from weeks to hours",
      "Enabled training of large language models on-premise",
      "Supported 500+ concurrent researchers",
      "Published 200+ research papers using the infrastructure",
    ],
    technologies: ["NVIDIA DGX", "Slurm Workload Manager", "Lustre File System", "InfiniBand HDR"],
    duration: "14 months",
    teamSize: "28 engineers",
  },
  {
    title: "Telecommunications Provider",
    category: "5G Infrastructure",
    description: "Next-generation 5G core network deployment serving 15 million subscribers with ultra-low latency edge computing and network function virtualization.",
    icon: Cloud,
    stats: [
      { label: "Subscribers", value: "15M" },
      { label: "Latency", value: "<5ms" },
      { label: "Coverage", value: "98%" },
    ],
    challenge: "A major telecommunications company needed to modernize their network infrastructure to support 5G services while maintaining backward compatibility with existing 4G LTE customers.",
    solution: "We implemented a cloud-native 5G standalone core with containerized network functions, distributed edge computing nodes in 200 locations, and seamless 4G/5G interworking. Software-defined networking enabled rapid service deployment.",
    results: [
      "Launched 5G services in 150 cities within 12 months",
      "Achieved sub-5ms latency for edge applications",
      "Reduced network operation costs by 50%",
      "Enabled new revenue streams with network slicing",
    ],
    technologies: ["Red Hat OpenShift", "Nokia 5G Core", "NVIDIA EGX", "Juniper Networks"],
    duration: "20 months",
    teamSize: "52 engineers",
  },
  {
    title: "International Law Firm",
    category: "Workstation Deployment",
    description: "Enterprise-wide workstation refresh and unified communications deployment across 35 global offices with secure document management and collaboration tools.",
    icon: Server,
    stats: [
      { label: "Workstations", value: "8,500" },
      { label: "Offices", value: "35" },
      { label: "Countries", value: "18" },
    ],
    challenge: "A prestigious international law firm needed to standardize their IT infrastructure across 35 offices worldwide while ensuring attorney-client privilege protection and compliance with varying international data regulations.",
    solution: "ESA orchestrated a global workstation deployment with standardized security configurations, encrypted document management, and unified communications. Regional data residency requirements were addressed with localized storage solutions.",
    results: [
      "Deployed 8,500 workstations across 18 countries in 9 months",
      "Achieved 99.5% first-call resolution for IT support",
      "Reduced document search time by 70% with unified systems",
      "Full compliance with GDPR, CCPA, and local regulations",
    ],
    technologies: ["Microsoft 365", "iManage Work", "Cisco Webex", "Dell Precision"],
    duration: "9 months",
    teamSize: "35 engineers",
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            Case Studies
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight text-balance">
            Our{" "}
            <span className="text-primary">Success Stories</span>
          </h2>
          <p className="mt-6 text-muted-foreground text-lg max-w-3xl mx-auto">
            Detailed case studies showcasing how we have transformed enterprise infrastructure 
            for leading organizations across industries.
          </p>
        </motion.div>

        {/* Full Case Studies */}
        <div className="space-y-16">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="rounded-3xl bg-card border border-border overflow-hidden"
            >
              {/* Project Header */}
              <div className="p-8 lg:p-10 border-b border-border bg-secondary/20">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <project.icon className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm text-primary font-medium mb-1">{project.category}</div>
                      <h3 className="text-2xl lg:text-3xl font-bold text-foreground">{project.title}</h3>
                    </div>
                  </div>
                  
                  {/* Quick Stats */}
                  <div className="flex flex-wrap gap-4 lg:gap-6">
                    {project.stats.map((stat, statIndex) => (
                      <div key={statIndex} className="text-center">
                        <div className="text-2xl font-bold text-primary">{stat.value}</div>
                        <div className="text-xs text-muted-foreground">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <p className="mt-6 text-muted-foreground text-lg leading-relaxed max-w-4xl">
                  {project.description}
                </p>
              </div>

              {/* Project Details */}
              <div className="p-8 lg:p-10">
                <div className="grid lg:grid-cols-2 gap-10">
                  {/* Challenge & Solution */}
                  <div className="space-y-8">
                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                        <span className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center">
                          <span className="text-destructive text-sm font-bold">!</span>
                        </span>
                        The Challenge
                      </h4>
                      <p className="text-muted-foreground leading-relaxed">{project.challenge}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                        <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                          <CheckCircle2 className="w-4 h-4 text-primary" />
                        </span>
                        Our Solution
                      </h4>
                      <p className="text-muted-foreground leading-relaxed">{project.solution}</p>
                    </div>
                  </div>

                  {/* Results */}
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                      <span className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center">
                        <TrendingUp className="w-4 h-4 text-green-500" />
                      </span>
                      Key Results
                    </h4>
                    <ul className="space-y-3">
                      {project.results.map((result, resultIndex) => (
                        <li key={resultIndex} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Project Meta */}
                <div className="mt-10 pt-8 border-t border-border">
                  <div className="flex flex-wrap items-center gap-6 lg:gap-10">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Duration:</span>
                      <span className="text-sm font-medium text-foreground">{project.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Team:</span>
                      <span className="text-sm font-medium text-foreground">{project.teamSize}</span>
                    </div>
                  </div>
                  
                  {/* Technologies */}
                  <div className="mt-6">
                    <span className="text-sm text-muted-foreground mr-3">Technologies:</span>
                    <div className="inline-flex flex-wrap gap-2 mt-2">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1.5 rounded-full bg-secondary text-foreground text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
