"use client"

import React, { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Server, Monitor, ShoppingCart, ChevronRight,
  Search, SlidersHorizontal, X, Check,
  Cpu, MemoryStick, HardDrive, Zap, Tag,
  BookOpen, ArrowRight, Star, Package,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { PRODUCTS, type Product, type ProductVariant } from "@/lib/products"

// ── Cart ─────────────────────────────────────────────────────────────────────
interface CartItem { product: Product; variant: ProductVariant; qty: number }

// ── Helpers ──────────────────────────────────────────────────────────────────
const TAG_COLORS: Record<string, string> = {
  blue:    "bg-blue-100 text-blue-700 border-blue-200",
  emerald: "bg-emerald-100 text-emerald-700 border-emerald-200",
  violet:  "bg-violet-100 text-violet-700 border-violet-200",
  rose:    "bg-rose-100 text-rose-700 border-rose-200",
  amber:   "bg-amber-100 text-amber-700 border-amber-200",
  sky:     "bg-sky-100 text-sky-700 border-sky-200",
}

const FF_ICON: Record<string, string> = {
  "1U Rack": "1U", "2U Rack": "2U", "4U Rack": "4U",
  "Tower / 4U Rack": "TW", "Tower": "TW", "Mobile": "MB",
}

// ═════════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═════════════════════════════════════════════════════════════════════════════
export function ProductCatalog() {
  const [search,     setSearch]     = useState("")
  const [category,   setCategory]   = useState<"all"|"servers"|"workstations">("all")
  const [brand,      setBrand]      = useState<"all"|"hp"|"dell">("all")
  const [formFactor, setFormFactor] = useState<string>("all")
  const [cart,       setCart]       = useState<CartItem[]>([])
  const [cartOpen,   setCartOpen]   = useState(false)
  const [quickView,  setQuickView]  = useState<Product | null>(null)

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (category   !== "all" && p.category   !== category)   return false
      if (brand      !== "all" && p.brand      !== brand)      return false
      if (formFactor !== "all" && p.formFactor !== formFactor) return false
      if (search) {
        const q = search.toLowerCase()
        if (
          !p.name.toLowerCase().includes(q) &&
          !p.description.toLowerCase().includes(q) &&
          !p.generation.toLowerCase().includes(q)
        ) return false
      }
      return true
    })
  }, [search, category, brand, formFactor])

  function addToCart(product: Product, variant: ProductVariant) {
    setCart((prev) => {
      const existing = prev.find((i) => i.variant.id === variant.id)
      if (existing) return prev.map((i) => i.variant.id === variant.id ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { product, variant, qty: 1 }]
    })
  }

  function removeFromCart(variantId: string) {
    setCart((prev) => prev.filter((i) => i.variant.id !== variantId))
  }

  const cartTotal = cart.reduce((s, i) => s + i.variant.price * i.qty, 0)
  const cartCount = cart.reduce((s, i) => s + i.qty, 0)

  const formFactors = [...new Set(PRODUCTS.map((p) => p.formFactor))]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">

      {/* ═══ CATALOG COVER HERO ═══════════════════════════════════════════ */}
      <div className="relative overflow-hidden pt-20"
        style={{
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f1e3a 100%)",
          minHeight: 340,
        }}>
        {/* Book spine decoration */}
        <div className="absolute left-0 top-0 bottom-0 w-6 flex flex-col items-center justify-center gap-1"
          style={{ background: "linear-gradient(180deg, #1e3a5f, #0f2a4a)" }}>
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} className="w-1 rounded-full" style={{ height: 6, background: i % 3 === 0 ? "#3b82f6" : "#1e3a5f" }} />
          ))}
        </div>

        {/* Grid pattern background */}
        <div className="absolute inset-0 pointer-events-none" style={{
          backgroundImage: "repeating-linear-gradient(90deg,rgba(255,255,255,0.02) 0,transparent 1px,transparent 40px,rgba(255,255,255,0.02) 41px),repeating-linear-gradient(0deg,rgba(255,255,255,0.02) 0,transparent 1px,transparent 40px,rgba(255,255,255,0.02) 41px)",
        }} />

        <div className="max-w-7xl mx-auto px-8 py-16 relative">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest text-blue-300"
                  style={{ background: "rgba(59,130,246,0.15)", border: "1px solid rgba(59,130,246,0.3)" }}>
                  <BookOpen className="w-3 h-3" />
                  Enterprise Hardware Catalog 2025
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                Configure &amp; Order
                <span className="block text-blue-400">Enterprise Systems</span>
              </h1>
              <p className="mt-3 text-slate-400 max-w-xl text-sm leading-relaxed">
                HPE ProLiant servers, Dell PowerEdge, HP Z-series workstations — all with multiple
                configurations. Select a variant, add to cart, and request a formal quote.
              </p>
              <div className="flex items-center gap-6 mt-5 text-xs text-slate-500">
                <span className="flex items-center gap-1.5"><Package className="w-3.5 h-3.5" />{PRODUCTS.length} Products</span>
                <span className="flex items-center gap-1.5"><Server className="w-3.5 h-3.5" />{PRODUCTS.filter(p=>p.category==="servers").length} Servers</span>
                <span className="flex items-center gap-1.5"><Monitor className="w-3.5 h-3.5" />{PRODUCTS.filter(p=>p.category==="workstations").length} Workstations</span>
              </div>
            </div>

            {/* Cart button */}
            <motion.button
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              onClick={() => setCartOpen(true)}
              className="relative flex items-center gap-3 px-5 py-3 rounded-2xl font-medium text-sm text-white"
              style={{ background: "linear-gradient(135deg,#1d4ed8,#2563eb)", boxShadow: "0 8px 32px rgba(37,99,235,0.4)" }}>
              <ShoppingCart className="w-5 h-5" />
              View Cart
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.5 }} animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center"
                  style={{ boxShadow: "0 0 10px rgba(244,63,94,0.6)" }}>
                  {cartCount}
                </motion.span>
              )}
            </motion.button>
          </div>
        </div>

        {/* Bottom curve */}
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-slate-50"
          style={{ borderRadius: "100% 100% 0 0 / 100% 100% 0 0", transform: "scaleX(1.1)" }} />
      </div>

      {/* ═══ FILTERS BAR ════════════════════════════════════════════════════ */}
      <div className="sticky top-20 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-3 flex flex-wrap items-center gap-3">

          {/* Search */}
          <div className="relative flex-1 min-w-48 max-w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products…"
              className="w-full pl-9 pr-3 py-2 text-sm rounded-lg bg-slate-100 border border-transparent focus:border-blue-300 focus:bg-white outline-none transition-all"
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Category */}
          <FilterGroup
            options={[{ v:"all",l:"All" },{ v:"servers",l:"Servers" },{ v:"workstations",l:"Workstations" }]}
            value={category} onChange={(v) => setCategory(v as typeof category)}
          />

          {/* Brand */}
          <FilterGroup
            options={[{ v:"all",l:"All Brands" },{ v:"hp",l:"HP / HPE" },{ v:"dell",l:"Dell" }]}
            value={brand} onChange={(v) => setBrand(v as typeof brand)}
          />

          {/* Form factor */}
          <FilterGroup
            options={[{ v:"all",l:"All Forms" }, ...formFactors.map((f) => ({ v:f, l: FF_ICON[f]+" "+f.replace(" Rack","").replace("Tower / 4U Rack","Tower/4U") }))]}
            value={formFactor} onChange={setFormFactor}
          />

          {/* Results count */}
          <span className="ml-auto text-xs text-slate-400 shrink-0">
            {filtered.length} product{filtered.length !== 1 ? "s" : ""}
          </span>
        </div>
      </div>

      {/* ═══ CATALOG GRID ═══════════════════════════════════════════════════ */}
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Section label */}
        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="text-center py-24 text-slate-400">
              <Package className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p className="text-lg font-medium">No products match your filters</p>
              <button onClick={() => { setSearch(""); setCategory("all"); setBrand("all"); setFormFactor("all") }}
                className="mt-3 text-sm text-blue-500 hover:underline">
                Clear all filters
              </button>
            </motion.div>
          ) : (
            <motion.div key="grid"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((product, i) => (
                <CatalogCard
                  key={product.id}
                  product={product}
                  index={i}
                  onQuickView={() => setQuickView(product)}
                  onAddToCart={(v) => addToCart(product, v)}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ═══ CART DRAWER ════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
              onClick={() => setCartOpen(false)} />
            <motion.div
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
            >
              <div className="flex items-center justify-between px-6 py-5 border-b">
                <div className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-blue-600" />
                  <h2 className="font-semibold text-lg">Your Cart</h2>
                  <Badge className="bg-blue-100 text-blue-700 border-0">{cartCount}</Badge>
                </div>
                <button onClick={() => setCartOpen(false)} className="text-slate-400 hover:text-slate-600">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-16 text-slate-400">
                    <ShoppingCart className="w-10 h-10 mx-auto mb-3 opacity-30" />
                    <p className="text-sm">Your cart is empty</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.variant.id} className="flex gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                      <div className="w-10 h-10 rounded-lg bg-slate-200 flex items-center justify-center shrink-0 text-[10px] font-mono font-bold text-slate-500">
                        {FF_ICON[item.product.formFactor] ?? "SV"}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate">{item.product.name}</p>
                        <p className="text-xs text-slate-500 truncate">{item.variant.label} · {item.variant.cpu}</p>
                        <div className="flex items-center justify-between mt-1.5">
                          <span className="text-sm font-bold text-blue-700">${(item.variant.price * item.qty).toLocaleString()}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-slate-400">×{item.qty}</span>
                            <button onClick={() => removeFromCart(item.variant.id)}
                              className="text-slate-300 hover:text-rose-500 transition-colors">
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="px-6 py-5 border-t space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Subtotal ({cartCount} items)</span>
                    <span className="font-bold text-lg">${cartTotal.toLocaleString()}</span>
                  </div>
                  <p className="text-[10px] text-slate-400">Prices are estimates. Final quote issued by ESA team within 24 hours.</p>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white h-11" asChild>
                    <a href="#contact">
                      Request Formal Quote
                      <ArrowRight className="w-4 h-4 ml-1.5" />
                    </a>
                  </Button>
                  <button onClick={() => setCart([])} className="w-full text-xs text-slate-400 hover:text-slate-600 py-1">
                    Clear cart
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ═══ QUICK VIEW MODAL ═══════════════════════════════════════════════ */}
      <AnimatePresence>
        {quickView && (
          <QuickViewModal
            product={quickView}
            onClose={() => setQuickView(null)}
            onAddToCart={(v) => { addToCart(quickView, v); setQuickView(null) }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// FILTER GROUP
// ─────────────────────────────────────────────────────────────────────────────
function FilterGroup({ options, value, onChange }: {
  options: { v: string; l: string }[]
  value: string
  onChange: (v: string) => void
}) {
  return (
    <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-0.5">
      {options.map((o) => (
        <button key={o.v} onClick={() => onChange(o.v)}
          className={cn(
            "px-2.5 py-1.5 rounded-md text-xs font-medium transition-all",
            value === o.v
              ? "bg-white text-slate-900 shadow-sm"
              : "text-slate-500 hover:text-slate-700"
          )}>
          {o.l}
        </button>
      ))}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// CATALOG CARD — book page style
// ─────────────────────────────────────────────────────────────────────────────
function CatalogCard({ product, index, onQuickView, onAddToCart }: {
  product: Product
  index: number
  onQuickView: () => void
  onAddToCart: (v: ProductVariant) => void
}) {
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants?.[0]?.id ?? "")
  const selectedVariant = product.variants?.find((v) => v.id === selectedVariantId) ?? product.variants?.[0]

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.35 }}
      whileHover={{ y: -4, boxShadow: "0 20px 60px rgba(0,0,0,0.12)" }}
      className="group relative flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden transition-shadow duration-300"
      style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
    >
      {/* Tag */}
      {product.tag && (
        <div className="absolute top-3 left-3 z-10">
          <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-full border", TAG_COLORS[product.tagColor ?? "blue"] ?? TAG_COLORS.blue)}>
            {product.tag}
          </span>
        </div>
      )}

      {/* Server illustration area */}
      <div className="relative h-36 flex items-center justify-center overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #0f1e38 100%)" }}>
        <ServerIllustration formFactor={product.formFactor} brand={product.brand} />

        {/* Brand badge */}
        <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider"
          style={{ background: "rgba(255,255,255,0.08)", color: "#94a3b8", border: "1px solid rgba(255,255,255,0.1)" }}>
          {product.brand === "hp" ? "HP / HPE" : "DELL"}
        </div>

        {/* Form factor badge */}
        <div className="absolute top-2 right-2 px-2 py-0.5 rounded text-[9px] font-mono"
          style={{ background: "rgba(59,130,246,0.2)", color: "#93c5fd", border: "1px solid rgba(59,130,246,0.3)" }}>
          {product.formFactor}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col p-4">
        <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-0.5">{product.generation}</p>
        <h3 className="font-bold text-slate-900 text-sm leading-tight mb-1.5">{product.name}</h3>
        <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 mb-3">{product.description}</p>

        {/* Specs pills */}
        <div className="flex flex-wrap gap-1 mb-3">
          {product.specs.slice(0, 2).map((s, i) => (
            <span key={i} className="text-[9px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 font-mono leading-none">
              {s.split("·")[0].trim()}
            </span>
          ))}
        </div>

        {/* Variant selector */}
        {product.variants && product.variants.length > 1 && (
          <div className="flex gap-1 mb-3">
            {product.variants.map((v) => (
              <button key={v.id} onClick={() => setSelectedVariantId(v.id)}
                className={cn(
                  "flex-1 px-1.5 py-1 rounded-lg text-[9px] font-semibold border transition-all",
                  selectedVariantId === v.id
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-slate-50 text-slate-500 border-slate-200 hover:border-blue-300"
                )}>
                {v.label}
              </button>
            ))}
          </div>
        )}

        {/* Selected variant details */}
        {selectedVariant && (
          <div className="text-[9px] text-slate-400 font-mono space-y-0.5 mb-3 min-h-[36px]">
            <div className="flex items-center gap-1"><Cpu className="w-2.5 h-2.5 shrink-0" /><span className="truncate">{selectedVariant.cpu}</span></div>
            <div className="flex items-center gap-1"><MemoryStick className="w-2.5 h-2.5 shrink-0" /><span className="truncate">{selectedVariant.ram}</span></div>
            <div className="flex items-center gap-1"><HardDrive className="w-2.5 h-2.5 shrink-0" /><span className="truncate">{selectedVariant.storage}</span></div>
          </div>
        )}

        {/* Spacer */}
        <div className="flex-1" />

        {/* Price + actions */}
        <div className="border-t border-slate-100 pt-3 mt-1">
          <div className="flex items-end justify-between mb-2.5">
            <div>
              <p className="text-[9px] text-slate-400 font-mono">FROM</p>
              <p className="text-xl font-bold text-slate-900">
                ${(selectedVariant?.price ?? product.basePrice).toLocaleString()}
              </p>
            </div>
            <button onClick={onQuickView}
              className="text-[10px] text-blue-500 hover:text-blue-700 font-medium flex items-center gap-0.5">
              Details <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          <div className="flex gap-2">
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => selectedVariant && onAddToCart(selectedVariant)}
              disabled={!selectedVariant}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold text-white transition-colors"
              style={{ background: "linear-gradient(135deg,#1d4ed8,#2563eb)" }}>
              <ShoppingCart className="w-3.5 h-3.5" />
              Add to Cart
            </motion.button>
            <a href={`/catalog?configure=${product.id}`}
              className="px-3 py-2 rounded-xl text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 transition-colors border border-blue-100 flex items-center">
              <Zap className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Book page fold corner */}
      <div className="absolute bottom-0 right-0 w-6 h-6 pointer-events-none"
        style={{
          background: "linear-gradient(225deg, #e2e8f0 50%, transparent 50%)",
        }} />
    </motion.div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// SERVER ILLUSTRATION — CSS art representing each form factor
// ─────────────────────────────────────────────────────────────────────────────
function ServerIllustration({ formFactor, brand }: { formFactor: string; brand: string }) {
  const isMobile = formFactor === "Mobile"
  const isTower  = formFactor.includes("Tower")
  const accentColor = brand === "hp" ? "#0096d6" : "#007db8"

  if (isMobile) {
    return (
      <div className="flex flex-col items-center justify-center gap-2">
        <div className="rounded-xl border border-slate-600 flex flex-col overflow-hidden"
          style={{ width: 110, height: 72, background: "linear-gradient(135deg,#1e293b,#0f172a)" }}>
          <div className="h-2 flex items-center px-2 gap-1" style={{ background: "#1a2a3a" }}>
            <div className="w-8 h-1 rounded bg-slate-600" />
            <div className="ml-auto w-4 h-1 rounded" style={{ background: accentColor }} />
          </div>
          <div className="flex-1 m-1 rounded bg-slate-800/60" />
          <div className="h-1.5" style={{ background: "#111827" }} />
        </div>
        <p className="text-[9px] font-mono text-slate-500 uppercase">Mobile Workstation</p>
      </div>
    )
  }

  if (isTower) {
    return (
      <div className="flex items-center justify-center gap-3">
        {/* Tower chassis */}
        <div className="rounded-xl border border-slate-600 flex flex-col overflow-hidden"
          style={{ width: 52, height: 88, background: "linear-gradient(180deg,#2a3040,#1a2030)" }}>
          <div className="p-1 flex flex-col gap-1">
            <div className="h-2 rounded" style={{ background: "linear-gradient(90deg,#1a2a3a,#2a3a4a)" }}>
              <div className="w-1.5 h-1.5 rounded-full m-0.5" style={{ background: accentColor }} />
            </div>
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-3 rounded" style={{ background: "linear-gradient(90deg,#1e2a38,#243040)", border: "1px solid #2a3848" }}>
                <div className="w-3 h-full rounded-sm ml-0.5" style={{ background: "#1a2430" }} />
              </div>
            ))}
          </div>
          <div className="flex-1 flex items-end px-1 pb-1">
            <div className="w-full h-4 rounded-sm" style={{ background: "#131b26", border: "1px solid #1e2a38" }}>
              <div className="h-full w-full flex items-center justify-center">
                <div className="w-6 h-2 rounded-full" style={{ background: "#1a2030", border: "1px solid #243040" }} />
              </div>
            </div>
          </div>
        </div>
        {/* Specs side */}
        <div className="flex flex-col gap-1.5">
          {["CPU","RAM","GPU","SSD"].map((l, i) => (
            <div key={l} className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: i === 0 ? accentColor : "#334155" }} />
              <span className="text-[8px] font-mono text-slate-500">{l}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // Rack server (1U / 2U / 4U)
  const numU = formFactor.startsWith("4") ? 4 : formFactor.startsWith("2") ? 2 : 1
  const rowH = numU === 1 ? 22 : numU === 2 ? 16 : 12

  return (
    <div className="flex flex-col items-center justify-center gap-1 w-full px-4">
      {/* Rack unit chassis */}
      <div className="w-full rounded-lg overflow-hidden border border-slate-600"
        style={{ background: "linear-gradient(180deg,#2a3040,#1a2030)" }}>
        {Array.from({ length: numU }).map((_, ui) => (
          <div key={ui} className="flex items-center gap-1.5 px-2"
            style={{ height: rowH, borderBottom: ui < numU - 1 ? "1px solid #1e2a38" : "none" }}>
            {/* LEDs */}
            <div className="flex gap-0.5 shrink-0">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" style={{ boxShadow: "0 0 4px #34d399" }} />
              <div className="w-1.5 h-1.5 rounded-full bg-sky-400" style={{ boxShadow: "0 0 4px #38bdf8" }} />
            </div>
            {/* Drive bays */}
            <div className="flex gap-0.5 flex-1">
              {Array.from({ length: numU === 4 ? 6 : 8 }).map((_, di) => (
                <div key={di} className="flex-1 rounded-sm" style={{ height: rowH * 0.55, background: "#1a2430", border: "1px solid #243040" }} />
              ))}
            </div>
            {/* Brand accent */}
            <div className="shrink-0 w-4 h-2 rounded-sm" style={{ background: accentColor, opacity: 0.8 }} />
          </div>
        ))}
      </div>
      <p className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">{formFactor}</p>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// QUICK VIEW MODAL
// ─────────────────────────────────────────────────────────────────────────────
function QuickViewModal({ product, onClose, onAddToCart }: {
  product: Product
  onClose: () => void
  onAddToCart: (v: ProductVariant) => void
}) {
  const [selectedId, setSelectedId] = useState(product.variants?.[0]?.id ?? "")
  const selected = product.variants?.find((v) => v.id === selectedId) ?? product.variants?.[0]
  const [added, setAdded] = useState(false)

  function handleAdd() {
    if (!selected) return
    onAddToCart(selected)
    setAdded(true)
    setTimeout(onClose, 700)
  }

  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 24 }} animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 24 }} transition={{ type: "spring", stiffness: 350, damping: 28 }}
        className="fixed inset-x-4 top-[10%] bottom-[10%] md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-[680px] bg-white rounded-3xl shadow-2xl z-50 flex flex-col overflow-hidden"
      >
        {/* Header illustration */}
        <div className="relative h-48 flex items-center justify-center"
          style={{ background: "linear-gradient(135deg,#0f172a,#1e293b,#0f1e38)" }}>
          <button onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors">
            <X className="w-4 h-4" />
          </button>
          {product.tag && (
            <div className="absolute top-4 left-4">
              <span className={cn("text-[10px] font-semibold px-2.5 py-1 rounded-full border", TAG_COLORS[product.tagColor ?? "blue"] ?? TAG_COLORS.blue)}>
                {product.tag}
              </span>
            </div>
          )}
          <ServerIllustration formFactor={product.formFactor} brand={product.brand} />
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-0.5">
                {product.brand === "hp" ? "HP / HPE" : "Dell"} · {product.generation} · {product.formFactor}
              </p>
              <h2 className="text-xl font-bold text-slate-900">{product.name}</h2>
            </div>
            <div className="text-right shrink-0">
              <p className="text-[9px] text-slate-400 font-mono">FROM</p>
              <p className="text-2xl font-bold text-blue-700">${(selected?.price ?? product.basePrice).toLocaleString()}</p>
            </div>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed mb-5">{product.description}</p>

          {/* Full specs */}
          <div className="mb-5">
            <p className="text-xs font-semibold text-slate-700 uppercase tracking-widest mb-2">Base Specifications</p>
            <div className="grid grid-cols-2 gap-2">
              {product.specs.map((s, i) => (
                <div key={i} className="flex items-start gap-2 p-2 rounded-lg bg-slate-50">
                  <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-600">{s}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Variant selector */}
          {product.variants && product.variants.length > 0 && (
            <div className="mb-5">
              <p className="text-xs font-semibold text-slate-700 uppercase tracking-widest mb-2">Select Configuration</p>
              <div className="space-y-2">
                {product.variants.map((v) => (
                  <motion.button key={v.id} onClick={() => setSelectedId(v.id)}
                    whileTap={{ scale: 0.99 }}
                    className={cn(
                      "w-full text-left p-3 rounded-xl border-2 transition-all",
                      selectedId === v.id
                        ? "border-blue-500 bg-blue-50"
                        : "border-slate-200 hover:border-slate-300 bg-white"
                    )}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-semibold text-slate-800">{v.label} Configuration</span>
                      <span className="text-sm font-bold text-blue-700">${v.price.toLocaleString()}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-[10px] font-mono text-slate-500">
                      <span className="flex items-center gap-1"><Cpu className="w-2.5 h-2.5" />{v.cpu.split(" ").slice(-2).join(" ")}</span>
                      <span className="flex items-center gap-1"><MemoryStick className="w-2.5 h-2.5" />{v.ram}</span>
                      <span className="flex items-center gap-1"><HardDrive className="w-2.5 h-2.5" />{v.storage.split("+")[0].trim()}</span>
                    </div>
                    {selectedId === v.id && (
                      <div className="mt-1.5 text-[9px] text-blue-600 font-medium">✓ Selected</div>
                    )}
                  </motion.button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="px-6 py-4 border-t border-slate-100 flex gap-3">
          <motion.button whileTap={{ scale: 0.97 }} onClick={handleAdd}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm text-white transition-all",
              added ? "bg-emerald-500" : "bg-blue-600 hover:bg-blue-700"
            )}>
            {added ? <><Check className="w-4 h-4" /> Added!</> : <><ShoppingCart className="w-4 h-4" /> Add to Cart — ${selected?.price.toLocaleString()}</>}
          </motion.button>
          <a href="#contact"
            className="px-4 py-3 rounded-xl border-2 border-slate-200 hover:border-slate-300 text-sm font-semibold text-slate-600 hover:text-slate-800 transition-colors flex items-center gap-1.5">
            Get Quote <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </motion.div>
    </>
  )
}
