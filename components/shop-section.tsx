"use client"

import { motion } from "framer-motion"
import { ArrowRight, Server, Monitor, Cpu, HardDrive, ShoppingCart, Star, Zap } from "lucide-react"
import { PRODUCTS } from "@/lib/products"

const CATEGORIES = [
  {
    label: "1U Rack Servers",
    sub: "Dense compute for virtualisation",
    icon: Server,
    color: "from-blue-500 to-blue-700",
    filter: "1U Rack",
    count: PRODUCTS.filter(p => p.formFactor === "1U Rack").length,
  },
  {
    label: "2U Rack Servers",
    sub: "Industry-standard workhorse",
    icon: Server,
    color: "from-violet-500 to-violet-700",
    filter: "2U Rack",
    count: PRODUCTS.filter(p => p.formFactor === "2U Rack").length,
  },
  {
    label: "4U / Tower Servers",
    sub: "Mission-critical & multi-socket",
    icon: Cpu,
    color: "from-rose-500 to-rose-700",
    filter: "4U Rack",
    count: PRODUCTS.filter(p => p.formFactor === "4U Rack" || p.formFactor === "Tower / 4U Rack").length,
  },
  {
    label: "Workstations",
    sub: "HP Z-series & Dell Precision",
    icon: Monitor,
    color: "from-emerald-500 to-emerald-700",
    filter: "workstations",
    count: PRODUCTS.filter(p => p.category === "workstations").length,
  },
]

// Hand-picked featured products
const FEATURED_IDS = ["hp-dl380-g10", "dell-r760", "hp-z6-g4", "hp-dl360-g9", "dell-r650", "hp-z840"]
const featured = FEATURED_IDS.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean) as typeof PRODUCTS

const TAG_COLORS: Record<string, string> = {
  blue:    "bg-blue-100 text-blue-700",
  emerald: "bg-emerald-100 text-emerald-700",
  violet:  "bg-violet-100 text-violet-700",
  rose:    "bg-rose-100 text-rose-700",
  amber:   "bg-amber-100 text-amber-700",
  sky:     "bg-sky-100 text-sky-700",
}

export function ShopSection() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
            <ShoppingCart className="w-3.5 h-3.5" />
            Shop Enterprise Hardware
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            Browse by <span className="text-primary">Category</span>
          </h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            HPE ProLiant and Dell PowerEdge servers, HP Z-series workstations — all with multiple
            pre-built configurations and transparent pricing.
          </p>
        </motion.div>

        {/* ── Category cards ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {CATEGORIES.map((cat, i) => (
            <motion.a
              key={cat.label}
              href={`/catalog`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              viewport={{ once: true }}
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
            >
              <div className={`h-24 bg-gradient-to-br ${cat.color} flex items-center justify-center`}>
                <cat.icon className="w-10 h-10 text-white/90" />
              </div>
              <div className="bg-white p-4 border border-slate-200 rounded-b-2xl">
                <p className="font-semibold text-slate-900 text-sm leading-tight">{cat.label}</p>
                <p className="text-xs text-slate-500 mt-0.5">{cat.sub}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-[10px] font-mono text-slate-400">{cat.count} models</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-primary transition-colors" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* ── Featured products ── */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-foreground">Featured Products</h3>
            <p className="text-sm text-muted-foreground mt-0.5">Hand-picked best sellers and value picks</p>
          </div>
          <a href="/catalog"
            className="flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors">
            View all {PRODUCTS.length} products
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((product, i) => (
            <motion.a
              key={product.id}
              href="/catalog"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              viewport={{ once: true }}
              whileHover={{ y: -3 }}
              className="group flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-primary/40 hover:shadow-lg transition-all duration-300"
            >
              {/* Top illustration strip */}
              <div className="h-28 flex items-center justify-center relative"
                style={{ background: "linear-gradient(135deg,#0f172a,#1e293b)" }}>
                {/* Form factor rack art */}
                <div className="flex flex-col gap-1 items-center">
                  {Array.from({ length: product.formFactor.startsWith("4") ? 4 : product.formFactor.startsWith("2") ? 2 : product.formFactor.includes("Tower") || product.formFactor === "Mobile" ? 1 : 1 }).map((_, ri) => (
                    <div key={ri} className="flex items-center gap-1.5 px-3 rounded"
                      style={{ height: 18, background: "#1e2d3d", border: "1px solid #2a3f5a", width: product.formFactor.includes("Tower") ? 56 : 120 }}>
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" style={{ boxShadow: "0 0 4px #34d399" }} />
                      <div className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                      <div className="flex-1 flex gap-px">
                        {Array.from({ length: 6 }).map((_, di) => (
                          <div key={di} className="flex-1 rounded-sm" style={{ height: 8, background: "#152030" }} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                {/* Form factor label */}
                <div className="absolute bottom-2 right-2 text-[9px] font-mono px-1.5 py-0.5 rounded"
                  style={{ background: "rgba(59,130,246,0.2)", color: "#93c5fd", border: "1px solid rgba(59,130,246,0.3)" }}>
                  {product.formFactor}
                </div>
                {/* Brand */}
                <div className="absolute top-2 left-2 text-[9px] font-mono font-bold uppercase"
                  style={{ color: "#475569" }}>
                  {product.brand === "hp" ? "HP/HPE" : "DELL"}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 flex flex-col p-4">
                {product.tag && (
                  <span className={`self-start text-[9px] font-semibold px-2 py-0.5 rounded-full mb-2 ${TAG_COLORS[product.tagColor ?? "blue"] ?? TAG_COLORS.blue}`}>
                    {product.tag}
                  </span>
                )}
                <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-0.5">{product.generation}</p>
                <h4 className="font-bold text-slate-900 text-sm leading-tight mb-1.5 group-hover:text-primary transition-colors">
                  {product.name}
                </h4>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-3 flex-1">
                  {product.description}
                </p>

                {/* Specs row */}
                <div className="flex gap-1 flex-wrap mb-3">
                  {product.specs.slice(0, 2).map((s, si) => (
                    <span key={si} className="text-[9px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 font-mono">
                      {s.split("·")[0].trim()}
                    </span>
                  ))}
                </div>

                {/* Price + CTA */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <div>
                    <p className="text-[9px] text-slate-400 font-mono">FROM</p>
                    <p className="text-lg font-bold text-slate-900">${product.basePrice.toLocaleString()}</p>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary/10 text-primary text-xs font-semibold group-hover:bg-primary group-hover:text-white transition-all">
                    <ShoppingCart className="w-3.5 h-3.5" />
                    Configure
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* ── Browse all CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <a href="/catalog"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-white text-sm transition-all hover:scale-105"
            style={{ background: "linear-gradient(135deg,#1d4ed8,#2563eb)", boxShadow: "0 8px 32px rgba(37,99,235,0.3)" }}>
            <Zap className="w-4 h-4" />
            Browse Full Catalog — {PRODUCTS.length} Products
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>

      </div>
    </section>
  )
}
