"use client"

import { Shield, Mail, Phone, ArrowRight, Server, Monitor, ExternalLink } from "lucide-react"

const productLinks = [
  { name: "HPE ProLiant DL360 Gen10",  href: "/catalog" },
  { name: "HPE ProLiant DL380 Gen9/10", href: "/catalog" },
  { name: "Dell PowerEdge R660",        href: "/catalog" },
  { name: "Dell PowerEdge R760",        href: "/catalog" },
  { name: "HP Z6 G4 Workstation",       href: "/catalog" },
  { name: "HP Z840 Workstation",        href: "/catalog" },
  { name: "Browse All Products →",      href: "/catalog" },
]

const serviceLinks = [
  { name: "Server Configuration",  href: "/#configurator" },
  { name: "Infrastructure Design",  href: "/#services" },
  { name: "24/7 Support",           href: "/#services" },
  { name: "Hardware Procurement",   href: "/#services" },
  { name: "Data Centre Solutions",  href: "/#services" },
  { name: "Get a Quote",            href: "/#contact" },
]

const companyLinks = [
  { name: "About ESA",       href: "/#about" },
  { name: "Our Projects",    href: "/#projects" },
  { name: "Testimonials",    href: "/#testimonials" },
  { name: "Contact Us",      href: "/#contact" },
  { name: "Product Catalog", href: "/catalog" },
]

const certifications = [
  "ISO 27001", "SOC 2 Type II", "HIPAA", "PCI DSS", "GDPR Compliant",
]

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">

      {/* ── CTA Banner ── */}
      <div className="border-b border-slate-800"
        style={{ background: "linear-gradient(90deg,#0f172a,#1e3a5f,#0f172a)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-white">Ready to build your infrastructure?</h3>
            <p className="text-slate-400 text-sm mt-1">Browse 24+ enterprise systems or configure a custom build today.</p>
          </div>
          <div className="flex gap-3 shrink-0">
            <a href="/catalog"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors">
              <Server className="w-4 h-4" />
              Browse Catalog
            </a>
            <a href="/#configurator"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-600 hover:border-slate-400 text-slate-200 text-sm font-medium transition-colors">
              Configure <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* ── Main Footer Grid ── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">

          {/* Brand column — spans 2 */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-white tracking-tight">ESA Technology</span>
                <p className="text-[10px] text-slate-500 leading-none mt-0.5 font-mono uppercase tracking-widest">Enterprise Server Architecture</p>
              </div>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-sm">
              Supplying and configuring enterprise-grade HPE and Dell servers and workstations.
              From procurement to deployment — your trusted hardware partner.
            </p>

            {/* Contact info */}
            <ul className="space-y-3 mb-6">
              <li className="flex items-center gap-3 text-sm">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <a href="mailto:support@codequilters.com" className="text-slate-300 hover:text-white transition-colors">
                  support@codequilters.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <a href="tel:+355673746209" className="text-slate-300 hover:text-white transition-colors">
                  +355 67 374 6209
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <ExternalLink className="w-4 h-4 text-blue-400 shrink-0" />
                <a href="https://www.codequilters.com" target="_blank" rel="noopener noreferrer"
                  className="text-slate-300 hover:text-white transition-colors">
                  www.codequilters.com
                </a>
              </li>
            </ul>

            {/* Certifications */}
            <div>
              <p className="text-[10px] font-mono text-slate-600 uppercase tracking-widest mb-2">Certifications</p>
              <div className="flex flex-wrap gap-1.5">
                {certifications.map((cert) => (
                  <span key={cert}
                    className="px-2 py-0.5 rounded text-[9px] font-medium text-blue-300 border border-blue-900/60 bg-blue-950/40">
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-widest mb-5 flex items-center gap-1.5">
              <Server className="w-3.5 h-3.5 text-blue-400" /> Products
            </h4>
            <ul className="space-y-2.5">
              {productLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors leading-none">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-widest mb-5 flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-blue-400" /> Services
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-widest mb-5 flex items-center gap-1.5">
              <Monitor className="w-3.5 h-3.5 text-blue-400" /> Company
            </h4>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            © 2025 ESA Technology. All rights reserved.
          </p>
          <p className="text-xs text-slate-600 flex items-center gap-1.5">
            Built by{" "}
            <a href="https://www.codequilters.com" target="_blank" rel="noopener noreferrer"
              className="text-slate-500 hover:text-slate-300 transition-colors font-medium">
              CodeQuilters
            </a>
            — Crafting Code, One Thread at a Time
          </p>
          <div className="flex items-center gap-4 text-xs text-slate-600">
            <a href="/#contact" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="/#contact" className="hover:text-slate-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>

    </footer>
  )
}
