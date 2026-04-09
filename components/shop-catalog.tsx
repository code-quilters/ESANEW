"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Search, SlidersHorizontal, ChevronDown, ChevronRight,
  Heart, ShoppingCart, Zap, X, Grid3x3, List,
  ChevronLeft, Star, Check, AlertCircle,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { PRODUCTS, type Product, type ProductVariant } from "@/lib/products"

// ── Cart ──────────────────────────────────────────────────────────────────────
interface CartItem { product: Product; variant: ProductVariant; qty: number }

// ── Category tree ─────────────────────────────────────────────────────────────
const CATEGORY_TREE = [
  {
    label: "Servers", value: "servers", children: [
      { label: "1U Rack Servers",    ff: "1U Rack" },
      { label: "2U Rack Servers",    ff: "2U Rack" },
      { label: "4U / Tower Servers", ff: "4U Rack" },
    ],
  },
  {
    label: "Workstations", value: "workstations", children: [
      { label: "Tower Workstations", ff: "Tower / 4U Rack" },
      { label: "Tower",              ff: "Tower" },
      { label: "Mobile Workstation", ff: "Mobile" },
    ],
  },
]

const BRANDS = [
  { value: "hp",   label: "HP / HPE" },
  { value: "dell", label: "Dell EMC" },
]

const SORTS = [
  { value: "default",    label: "Default" },
  { value: "price-asc",  label: "Price: Low → High" },
  { value: "price-desc", label: "Price: High → Low" },
  { value: "name-asc",   label: "Name A–Z" },
]

// ── Helpers ───────────────────────────────────────────────────────────────────
const TAG_BADGE: Record<string, string> = {
  "Best Seller":  "bg-blue-600 text-white",
  "New":          "bg-emerald-600 text-white",
  "Refurbished":  "bg-amber-500 text-white",
  "High End":     "bg-violet-600 text-white",
  "Top Pick":     "bg-rose-600 text-white",
}

const ITEMS_PER_PAGE = 12

// ═════════════════════════════════════════════════════════════════════════════
export function ShopCatalog() {
  // Filters
  const [search,      setSearch]      = useState("")
  const [activeCat,   setActiveCat]   = useState<string>("all")
  const [activeFF,    setActiveFF]    = useState<string>("all")
  const [activeBrands, setActiveBrands] = useState<Set<string>>(new Set())
  const [priceMax,    setPriceMax]    = useState(50000)
  const [sort,        setSort]        = useState("default")
  const [viewMode,    setViewMode]    = useState<"grid"|"list">("grid")
  const [page,        setPage]        = useState(1)

  // Sidebar accordion
  const [openSections, setOpenSections] = useState<Set<string>>(new Set(["categories","brands","price"]))

  // Cart + wishlist
  const [cart,        setCart]        = useState<CartItem[]>([])
  const [cartOpen,    setCartOpen]    = useState(false)
  const [wishlist,    setWishlist]    = useState<Set<string>>(new Set())
  const [quickView,   setQuickView]   = useState<Product | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  function toggleSection(s: string) {
    setOpenSections(prev => {
      const n = new Set(prev)
      n.has(s) ? n.delete(s) : n.add(s)
      return n
    })
  }
  function toggleBrand(b: string) {
    setActiveBrands(prev => {
      const n = new Set(prev)
      n.has(b) ? n.delete(b) : n.add(b)
      return n
    })
  }
  function toggleWishlist(id: string) {
    setWishlist(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n })
  }
  function addToCart(product: Product, variant: ProductVariant) {
    setCart(prev => {
      const ex = prev.find(i => i.variant.id === variant.id)
      if (ex) return prev.map(i => i.variant.id === variant.id ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { product, variant, qty: 1 }]
    })
  }
  function resetFilters() {
    setSearch(""); setActiveCat("all"); setActiveFF("all")
    setActiveBrands(new Set()); setPriceMax(50000); setSort("default"); setPage(1)
  }

  // Filtered + sorted products
  const filtered = useMemo(() => {
    let list = PRODUCTS.filter(p => {
      if (activeCat !== "all" && p.category !== activeCat) return false
      if (activeFF  !== "all" && p.formFactor !== activeFF) return false
      if (activeBrands.size > 0 && !activeBrands.has(p.brand)) return false
      if (p.basePrice > priceMax) return false
      if (search) {
        const q = search.toLowerCase()
        return p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      }
      return true
    })
    switch (sort) {
      case "price-asc":  list = [...list].sort((a,b) => a.basePrice - b.basePrice); break
      case "price-desc": list = [...list].sort((a,b) => b.basePrice - a.basePrice); break
      case "name-asc":   list = [...list].sort((a,b) => a.name.localeCompare(b.name)); break
    }
    return list
  }, [search, activeCat, activeFF, activeBrands, priceMax, sort])

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const paginated  = filtered.slice((page-1)*ITEMS_PER_PAGE, page*ITEMS_PER_PAGE)
  const cartCount  = cart.reduce((s,i) => s + i.qty, 0)
  const cartTotal  = cart.reduce((s,i) => s + i.variant.price * i.qty, 0)

  // ── Sidebar Component ──────────────────────────────────────────────────────
  const SidebarContent = () => (
    <div className="space-y-0 text-sm">

      {/* Search */}
      <div className="pb-5 border-b border-slate-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input value={search} onChange={e => { setSearch(e.target.value); setPage(1) }}
            placeholder="Search products…"
            className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 outline-none bg-white" />
          {search && (
            <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Categories */}
      <div className="py-4 border-b border-slate-200">
        <button onClick={() => toggleSection("categories")}
          className="flex items-center justify-between w-full font-semibold text-slate-900 mb-3">
          Categories
          <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${openSections.has("categories") ? "rotate-180" : ""}`} />
        </button>
        {openSections.has("categories") && (
          <div className="space-y-0.5">
            <button onClick={() => { setActiveCat("all"); setActiveFF("all"); setPage(1) }}
              className={`flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm transition-colors ${activeCat === "all" && activeFF === "all" ? "bg-blue-600 text-white font-medium" : "text-slate-600 hover:bg-slate-100"}`}>
              <ChevronRight className="w-3.5 h-3.5 opacity-50" /> All Products
              <span className="ml-auto text-xs opacity-70">{PRODUCTS.length}</span>
            </button>
            {CATEGORY_TREE.map(cat => (
              <div key={cat.value}>
                <button onClick={() => { setActiveCat(cat.value); setActiveFF("all"); setPage(1) }}
                  className={`flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeCat === cat.value && activeFF === "all" ? "bg-blue-600 text-white" : "text-slate-700 hover:bg-slate-100"}`}>
                  <ChevronRight className="w-3.5 h-3.5 opacity-50" />
                  {cat.label}
                  <span className="ml-auto text-xs opacity-70">
                    {PRODUCTS.filter(p => p.category === cat.value).length}
                  </span>
                </button>
                {cat.children.map(child => (
                  <button key={child.ff}
                    onClick={() => { setActiveCat(cat.value); setActiveFF(child.ff); setPage(1) }}
                    className={`flex items-center gap-2 w-full pl-8 pr-3 py-1.5 rounded-lg text-sm transition-colors ${activeFF === child.ff ? "text-blue-600 font-medium" : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"}`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-current opacity-50" />
                    {child.label}
                    <span className="ml-auto text-xs opacity-60">
                      {PRODUCTS.filter(p => p.formFactor === child.ff).length}
                    </span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Brands */}
      <div className="py-4 border-b border-slate-200">
        <button onClick={() => toggleSection("brands")}
          className="flex items-center justify-between w-full font-semibold text-slate-900 mb-3">
          Brand
          <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${openSections.has("brands") ? "rotate-180" : ""}`} />
        </button>
        {openSections.has("brands") && (
          <div className="space-y-2">
            {BRANDS.map(b => (
              <label key={b.value} className="flex items-center gap-3 cursor-pointer group">
                <div onClick={() => toggleBrand(b.value)}
                  className={`w-4.5 h-4.5 rounded border-2 flex items-center justify-center transition-all shrink-0 cursor-pointer
                    ${activeBrands.has(b.value) ? "bg-blue-600 border-blue-600" : "border-slate-300 group-hover:border-blue-400"}`}>
                  {activeBrands.has(b.value) && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
                </div>
                <span onClick={() => toggleBrand(b.value)}
                  className="text-sm text-slate-700 group-hover:text-slate-900 cursor-pointer select-none">
                  {b.label}
                </span>
                <span className="ml-auto text-xs text-slate-400">
                  {PRODUCTS.filter(p => p.brand === b.value).length}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price Range */}
      <div className="py-4 border-b border-slate-200">
        <button onClick={() => toggleSection("price")}
          className="flex items-center justify-between w-full font-semibold text-slate-900 mb-3">
          Price Range
          <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${openSections.has("price") ? "rotate-180" : ""}`} />
        </button>
        {openSections.has("price") && (
          <div>
            <input type="range" min={500} max={50000} step={500}
              value={priceMax} onChange={e => { setPriceMax(Number(e.target.value)); setPage(1) }}
              className="w-full accent-blue-600" />
            <div className="flex justify-between text-xs text-slate-500 mt-1.5">
              <span>$500</span>
              <span className="font-semibold text-blue-700">Up to ${priceMax.toLocaleString()}</span>
              <span>$50k</span>
            </div>
          </div>
        )}
      </div>

      {/* Clear all */}
      {(activeCat !== "all" || activeFF !== "all" || activeBrands.size > 0 || search || priceMax < 50000) && (
        <div className="pt-4">
          <button onClick={resetFilters}
            className="w-full py-2 rounded-xl border border-slate-200 text-sm text-slate-600 hover:bg-slate-50 hover:text-rose-600 hover:border-rose-200 transition-all">
            Clear all filters
          </button>
        </div>
      )}
    </div>
  )

  return (
    <div className="min-h-screen bg-slate-50">

      {/* ── Breadcrumb bar ── */}
      <div className="bg-white border-b border-slate-200 pt-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 text-sm text-slate-500">
          <a href="/" className="hover:text-blue-600 transition-colors">Home</a>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-900 font-medium">Product Catalog</span>
        </div>
      </div>

      {/* ── Page header ── */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-5 flex items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Product Catalog</h1>
            <p className="text-sm text-slate-500 mt-0.5">Enterprise servers, workstations & components</p>
          </div>
          {/* Cart button */}
          <button onClick={() => setCartOpen(true)} className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors">
            <ShoppingCart className="w-4 h-4" />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6 flex gap-6">

        {/* ── Sidebar — desktop ── */}
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sticky top-24">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-slate-900 flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-blue-600" /> Filter
              </h2>
            </div>
            <SidebarContent />
          </div>
        </aside>

        {/* ── Mobile sidebar toggle ── */}
        <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-30">
          <button onClick={() => setSidebarOpen(true)}
            className="flex items-center gap-2 px-5 py-3 rounded-full bg-slate-900 text-white shadow-xl text-sm font-semibold">
            <SlidersHorizontal className="w-4 h-4" /> Filters
            {(activeCat !== "all" || activeBrands.size > 0 || search) && (
              <span className="w-5 h-5 rounded-full bg-blue-500 text-white text-[10px] font-bold flex items-center justify-center">!</span>
            )}
          </button>
        </div>

        {/* Mobile sidebar drawer */}
        <AnimatePresence>
          {sidebarOpen && (
            <>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
              <motion.div initial={{ x: -320 }} animate={{ x: 0 }} exit={{ x: -320 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="fixed left-0 top-0 bottom-0 w-80 bg-white z-50 overflow-y-auto p-5 lg:hidden shadow-2xl">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-bold text-slate-900">Filter</h2>
                  <button onClick={() => setSidebarOpen(false)} className="text-slate-400 hover:text-slate-700">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <SidebarContent />
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* ── Main content ── */}
        <div className="flex-1 min-w-0">

          {/* Sort bar */}
          <div className="bg-white rounded-2xl border border-slate-200 px-4 py-3 mb-5 flex items-center gap-4 flex-wrap">
            <p className="text-sm text-slate-600">
              <span className="font-semibold text-slate-900">{filtered.length}</span> products found
            </p>
            <div className="flex items-center gap-2 ml-auto">
              {/* Active filter chips */}
              {activeFF !== "all" && (
                <span className="flex items-center gap-1 text-xs bg-blue-100 text-blue-700 px-2.5 py-1 rounded-full font-medium">
                  {activeFF}
                  <button onClick={() => setActiveFF("all")} className="hover:text-blue-900"><X className="w-3 h-3" /></button>
                </span>
              )}
              {activeBrands.size > 0 && [...activeBrands].map(b => (
                <span key={b} className="flex items-center gap-1 text-xs bg-blue-100 text-blue-700 px-2.5 py-1 rounded-full font-medium">
                  {b.toUpperCase()}
                  <button onClick={() => toggleBrand(b)} className="hover:text-blue-900"><X className="w-3 h-3" /></button>
                </span>
              ))}
              {/* Sort */}
              <select value={sort} onChange={e => { setSort(e.target.value); setPage(1) }}
                className="text-sm border border-slate-200 rounded-xl px-3 py-1.5 focus:border-blue-500 outline-none bg-white text-slate-700">
                {SORTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
              {/* View toggle */}
              <div className="flex rounded-xl border border-slate-200 overflow-hidden">
                <button onClick={() => setViewMode("grid")}
                  className={`p-2 transition-colors ${viewMode === "grid" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-slate-700 bg-white"}`}>
                  <Grid3x3 className="w-4 h-4" />
                </button>
                <button onClick={() => setViewMode("list")}
                  className={`p-2 transition-colors border-l border-slate-200 ${viewMode === "list" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-slate-700 bg-white"}`}>
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Product grid / list */}
          {filtered.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-16 text-center">
              <AlertCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className="text-lg font-semibold text-slate-700">No products found</p>
              <p className="text-sm text-slate-400 mt-1">Try adjusting your filters or search term</p>
              <button onClick={resetFilters} className="mt-5 px-5 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors">
                Clear filters
              </button>
            </div>
          ) : (
            <div className={cn(
              viewMode === "grid"
                ? "grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4"
                : "flex flex-col gap-3"
            )}>
              {paginated.map((product, i) => (
                viewMode === "grid"
                  ? <GridCard key={product.id} product={product} index={i}
                      wishlisted={wishlist.has(product.id)}
                      onWishlist={() => toggleWishlist(product.id)}
                      onAddToCart={(v) => addToCart(product, v)}
                      onQuickView={() => setQuickView(product)} />
                  : <ListCard key={product.id} product={product}
                      wishlisted={wishlist.has(product.id)}
                      onWishlist={() => toggleWishlist(product.id)}
                      onAddToCart={(v) => addToCart(product, v)}
                      onQuickView={() => setQuickView(product)} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8">
              <button onClick={() => setPage(p => Math.max(1, p-1))} disabled={page === 1}
                className="p-2 rounded-xl border border-slate-200 bg-white text-slate-500 hover:text-blue-600 hover:border-blue-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button key={p} onClick={() => setPage(p)}
                  className={`w-9 h-9 rounded-xl text-sm font-semibold transition-all ${
                    p === page ? "bg-blue-600 text-white shadow-md shadow-blue-200" : "bg-white border border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-600"
                  }`}>
                  {p}
                </button>
              ))}
              <button onClick={() => setPage(p => Math.min(totalPages, p+1))} disabled={page === totalPages}
                className="p-2 rounded-xl border border-slate-200 bg-white text-slate-500 hover:text-blue-600 hover:border-blue-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── Cart Drawer ── */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-40" onClick={() => setCartOpen(false)} />
            <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-sm bg-white z-50 flex flex-col shadow-2xl">
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-blue-600" />
                  <h2 className="font-semibold text-slate-900">Shopping Cart</h2>
                  {cartCount > 0 && <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 rounded-full">{cartCount}</span>}
                </div>
                <button onClick={() => setCartOpen(false)} className="text-slate-400 hover:text-slate-700"><X className="w-5 h-5" /></button>
              </div>
              <div className="flex-1 overflow-y-auto p-5 space-y-3">
                {cart.length === 0 ? (
                  <div className="text-center py-16 text-slate-400">
                    <ShoppingCart className="w-10 h-10 mx-auto mb-3 opacity-30" />
                    <p className="text-sm">Your cart is empty</p>
                  </div>
                ) : cart.map(item => (
                  <div key={item.variant.id} className="flex gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="w-12 h-12 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0">
                      <span className="text-[10px] font-mono font-bold text-slate-500">{item.product.formFactor.replace(" Rack","")}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-slate-900 truncate">{item.product.name}</p>
                      <p className="text-[10px] text-slate-500">{item.variant.label} · qty {item.qty}</p>
                      <p className="text-sm font-bold text-blue-700 mt-0.5">${(item.variant.price * item.qty).toLocaleString()}</p>
                    </div>
                    <button onClick={() => setCart(prev => prev.filter(i => i.variant.id !== item.variant.id))}
                      className="text-slate-300 hover:text-rose-500 transition-colors shrink-0">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
              {cart.length > 0 && (
                <div className="p-5 border-t border-slate-100 space-y-3">
                  <div className="flex justify-between font-semibold">
                    <span className="text-slate-600">Subtotal</span>
                    <span className="text-xl text-slate-900">${cartTotal.toLocaleString()}</span>
                  </div>
                  <p className="text-[10px] text-slate-400">Price estimate only. Final quote within 24 h.</p>
                  <a href="/#contact"
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-colors">
                    Request Formal Quote →
                  </a>
                  <button onClick={() => setCart([])} className="w-full text-xs text-slate-400 hover:text-rose-500 py-1 transition-colors">
                    Clear cart
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Quick View Modal ── */}
      <AnimatePresence>
        {quickView && (
          <QuickViewModal product={quickView}
            onClose={() => setQuickView(null)}
            onAddToCart={(v) => { addToCart(quickView, v); setQuickView(null) }} />
        )}
      </AnimatePresence>
    </div>
  )
}

// ═════════════════════════════════════════════════════════════════════════════
// GRID CARD
// ═════════════════════════════════════════════════════════════════════════════
function GridCard({ product, index, wishlisted, onWishlist, onAddToCart, onQuickView }: {
  product: Product; index: number; wishlisted: boolean
  onWishlist: () => void; onAddToCart: (v: ProductVariant) => void; onQuickView: () => void
}) {
  const [selectedId, setSelectedId] = useState(product.variants?.[0]?.id ?? "")
  const variant = product.variants?.find(v => v.id === selectedId) ?? product.variants?.[0]

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03, duration: 0.3 }}
      className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-blue-300 hover:shadow-lg hover:shadow-blue-50 transition-all duration-200 flex flex-col">

      {/* Image area */}
      <div className="relative bg-gradient-to-br from-slate-50 to-slate-100 aspect-[4/3] flex items-center justify-center overflow-hidden">
        {product.tag && (
          <span className={`absolute top-2.5 left-2.5 z-10 text-[10px] font-bold px-2 py-0.5 rounded-full ${TAG_BADGE[product.tag] ?? "bg-slate-600 text-white"}`}>
            {product.tag}
          </span>
        )}
        <button onClick={onWishlist}
          className="absolute top-2.5 right-2.5 z-10 w-7 h-7 rounded-full bg-white shadow-sm flex items-center justify-center hover:scale-110 transition-transform">
          <Heart className={`w-3.5 h-3.5 ${wishlisted ? "fill-rose-500 text-rose-500" : "text-slate-400"}`} />
        </button>
        {/* Server visual */}
        <div className="w-full h-full flex items-center justify-center p-4">
          <ServerThumb formFactor={product.formFactor} brand={product.brand} />
        </div>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/5 transition-colors duration-200" />
        <button onClick={onQuickView}
          className="absolute bottom-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-200 translate-y-2 group-hover:translate-y-0 text-[10px] font-semibold text-blue-600 bg-white px-3 py-1 rounded-full shadow-md border border-blue-100 whitespace-nowrap">
          Quick View
        </button>
      </div>

      {/* Info */}
      <div className="flex flex-col flex-1 p-3.5">
        <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-0.5">{product.generation}</p>
        <h3 className="font-semibold text-slate-900 text-sm leading-tight mb-1.5 line-clamp-2">{product.name}</h3>

        {/* Variant pills */}
        {product.variants && product.variants.length > 1 && (
          <div className="flex gap-1 mb-2.5">
            {product.variants.map(v => (
              <button key={v.id} onClick={() => setSelectedId(v.id)}
                className={`flex-1 py-1 rounded-lg text-[10px] font-semibold border transition-all ${
                  selectedId === v.id ? "bg-blue-600 text-white border-blue-600" : "border-slate-200 text-slate-500 hover:border-blue-300"
                }`}>
                {v.label}
              </button>
            ))}
          </div>
        )}

        {/* Specs */}
        {variant && (
          <div className="text-[10px] text-slate-400 font-mono space-y-0.5 mb-3">
            <p className="truncate">{variant.cpu}</p>
            <p>{variant.ram} · {variant.storage}</p>
          </div>
        )}

        <div className="flex-1" />

        {/* Price */}
        <div className="mb-2.5">
          <p className="text-[9px] text-slate-400 font-mono uppercase tracking-wider">From</p>
          <p className="text-xl font-black text-blue-700">${(variant?.price ?? product.basePrice).toLocaleString()}</p>
        </div>

        {/* Actions */}
        <div className="flex gap-1.5">
          <button onClick={() => variant && onAddToCart(variant)}
            className="flex-1 flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-semibold text-white transition-colors"
            style={{ background: "linear-gradient(135deg,#1d4ed8,#2563eb)" }}>
            <ShoppingCart className="w-3.5 h-3.5" /> Add to Cart
          </button>
          <a href="/#configurator"
            className="flex items-center justify-center px-2.5 rounded-xl border border-blue-200 text-blue-600 hover:bg-blue-50 transition-colors">
            <Zap className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </motion.div>
  )
}

// ═════════════════════════════════════════════════════════════════════════════
// LIST CARD
// ═════════════════════════════════════════════════════════════════════════════
function ListCard({ product, wishlisted, onWishlist, onAddToCart, onQuickView }: {
  product: Product; wishlisted: boolean
  onWishlist: () => void; onAddToCart: (v: ProductVariant) => void; onQuickView: () => void
}) {
  const [selectedId, setSelectedId] = useState(product.variants?.[0]?.id ?? "")
  const variant = product.variants?.find(v => v.id === selectedId) ?? product.variants?.[0]

  return (
    <div className="bg-white rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all duration-200 flex gap-4 p-4">
      {/* Thumb */}
      <div className="w-28 h-28 shrink-0 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center overflow-hidden border border-slate-100">
        <ServerThumb formFactor={product.formFactor} brand={product.brand} />
      </div>
      {/* Info */}
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="flex items-start gap-2 mb-1">
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">{product.generation}</p>
            <h3 className="font-semibold text-slate-900 text-sm">{product.name}</h3>
          </div>
          {product.tag && (
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${TAG_BADGE[product.tag] ?? "bg-slate-600 text-white"}`}>
              {product.tag}
            </span>
          )}
          <button onClick={onWishlist} className="shrink-0">
            <Heart className={`w-4 h-4 ${wishlisted ? "fill-rose-500 text-rose-500" : "text-slate-300 hover:text-slate-500"}`} />
          </button>
        </div>
        <p className="text-xs text-slate-500 line-clamp-1 mb-2">{product.description}</p>
        {/* Variant pills */}
        {product.variants && product.variants.length > 1 && (
          <div className="flex gap-1 mb-2">
            {product.variants.map(v => (
              <button key={v.id} onClick={() => setSelectedId(v.id)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold border transition-all ${
                  selectedId === v.id ? "bg-blue-600 text-white border-blue-600" : "border-slate-200 text-slate-500 hover:border-blue-300"
                }`}>
                {v.label}
              </button>
            ))}
          </div>
        )}
        {variant && (
          <p className="text-[10px] font-mono text-slate-400 mb-2 truncate">{variant.cpu} · {variant.ram} · {variant.storage}</p>
        )}
      </div>
      {/* Price + actions */}
      <div className="flex flex-col items-end justify-between shrink-0 min-w-[140px]">
        <div className="text-right">
          <p className="text-[10px] text-slate-400 font-mono">FROM</p>
          <p className="text-xl font-black text-blue-700">${(variant?.price ?? product.basePrice).toLocaleString()}</p>
        </div>
        <div className="flex flex-col gap-1.5 w-full">
          <button onClick={() => variant && onAddToCart(variant)}
            className="flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold text-white w-full transition-colors"
            style={{ background: "linear-gradient(135deg,#1d4ed8,#2563eb)" }}>
            <ShoppingCart className="w-3.5 h-3.5" /> Add to Cart
          </button>
          <button onClick={onQuickView}
            className="py-2 rounded-xl text-xs font-semibold text-blue-600 border border-blue-200 hover:bg-blue-50 transition-colors w-full">
            Quick View
          </button>
        </div>
      </div>
    </div>
  )
}

// ═════════════════════════════════════════════════════════════════════════════
// QUICK VIEW MODAL
// ═════════════════════════════════════════════════════════════════════════════
function QuickViewModal({ product, onClose, onAddToCart }: {
  product: Product; onClose: () => void; onAddToCart: (v: ProductVariant) => void
}) {
  const [selectedId, setSelectedId] = useState(product.variants?.[0]?.id ?? "")
  const variant = product.variants?.find(v => v.id === selectedId) ?? product.variants?.[0]

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 10 }}
        className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b border-slate-100">
          <h2 className="font-bold text-slate-900">{product.name}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700"><X className="w-5 h-5" /></button>
        </div>
        <div className="grid sm:grid-cols-2 gap-6 p-5">
          {/* Image */}
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl aspect-square flex items-center justify-center">
            <ServerThumb formFactor={product.formFactor} brand={product.brand} scale={1.6} />
          </div>
          {/* Details */}
          <div>
            <p className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-1">{product.generation} · {product.formFactor}</p>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">{product.description}</p>
            {/* Variant selector */}
            {product.variants && product.variants.length > 1 && (
              <div className="mb-4">
                <p className="text-xs font-semibold text-slate-700 mb-2">Configuration</p>
                <div className="flex gap-2">
                  {product.variants.map(v => (
                    <button key={v.id} onClick={() => setSelectedId(v.id)}
                      className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition-all ${
                        selectedId === v.id ? "bg-blue-600 text-white border-blue-600" : "border-slate-200 text-slate-600 hover:border-blue-300"
                      }`}>
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {/* Selected variant specs */}
            {variant && (
              <div className="bg-slate-50 rounded-xl p-3 mb-4 space-y-1.5">
                {[["CPU", variant.cpu], ["RAM", variant.ram], ["Storage", variant.storage]].map(([k, v]) => (
                  <div key={k} className="flex gap-2 text-xs">
                    <span className="text-slate-500 w-16 shrink-0">{k}</span>
                    <span className="font-medium text-slate-900">{v}</span>
                  </div>
                ))}
              </div>
            )}
            {/* Specs */}
            <div className="mb-4 space-y-1">
              {product.specs.map((s, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-slate-600">
                  <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />{s}
                </div>
              ))}
            </div>
            {/* Price + CTA */}
            <div className="pt-3 border-t border-slate-100">
              <p className="text-2xl font-black text-blue-700 mb-3">
                ${(variant?.price ?? product.basePrice).toLocaleString()}
              </p>
              <div className="flex gap-2">
                <button onClick={() => variant && onAddToCart(variant)}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-white transition-colors"
                  style={{ background: "linear-gradient(135deg,#1d4ed8,#2563eb)" }}>
                  <ShoppingCart className="w-4 h-4" /> Add to Cart
                </button>
                <a href="/#configurator"
                  className="flex items-center gap-1.5 px-4 rounded-xl border border-blue-200 text-blue-600 hover:bg-blue-50 text-sm font-semibold transition-colors">
                  <Zap className="w-4 h-4" /> Configure
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

// ═════════════════════════════════════════════════════════════════════════════
// SERVER THUMBNAIL — clean white-bg product image style
// ═════════════════════════════════════════════════════════════════════════════
function ServerThumb({ formFactor, brand, scale = 1 }: { formFactor: string; brand: string; scale?: number }) {
  const accent = brand === "hp" ? "#0096d6" : "#007db8"
  const isTower  = formFactor.includes("Tower")
  const isMobile = formFactor === "Mobile"
  const ru = formFactor === "1U Rack" ? 1 : formFactor === "2U Rack" ? 2 : 4

  if (isMobile) return (
    <svg width={90 * scale} height={60 * scale} viewBox="0 0 90 60" fill="none">
      <rect x="2" y="8" width="86" height="44" rx="4" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1.5"/>
      <rect x="8" y="14" width="74" height="32" rx="2" fill="#94a3b8"/>
      <rect x="30" y="52" width="30" height="4" rx="2" fill="#cbd5e1"/>
      <rect x="38" y="56" width="14" height="2" rx="1" fill="#94a3b8"/>
    </svg>
  )

  if (isTower) return (
    <svg width={60 * scale} height={90 * scale} viewBox="0 0 60 90" fill="none">
      <rect x="8" y="4" width="44" height="82" rx="5" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1.5"/>
      <rect x="14" y="12" width="32" height="20" rx="2" fill="#334155"/>
      <circle cx="30" cy="22" r="6" fill="#1e293b" stroke={accent} strokeWidth="1.5"/>
      <rect x="14" y="38" width="32" height="3" rx="1.5" fill="#94a3b8"/>
      {[0,1,2,3].map(i => <rect key={i} x="14" y={45 + i*8} width="32" height="5" rx="1" fill="#cbd5e1"/>)}
      <circle cx="22" cy="78" r="3" fill="#94a3b8"/>
      <rect x="28" y="76" width="16" height="4" rx="2" fill={accent}/>
    </svg>
  )

  // Rack server
  const unitH = 14 * ru
  return (
    <svg width={120 * scale} height={(unitH + 20) * scale} viewBox={`0 0 120 ${unitH + 20}`} fill="none">
      <rect x="4" y="4" width="112" height={unitH + 12} rx="4" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1.5"/>
      <rect x="8" y="8" width="104" height={unitH + 4} rx="2" fill="#334155"/>
      {/* Drive bays */}
      {Array.from({length: ru * 4}).map((_, i) => (
        <rect key={i} x={12 + (i % 8) * 12} y={12 + Math.floor(i / 8) * 8} width="10" height="6" rx="1" fill="#475569"/>
      ))}
      {/* Right panel */}
      <rect x={12 + 8*12 + 2} y="10" width="16" height={unitH} rx="1" fill="#1e293b"/>
      {/* Power LED */}
      <circle cx="104" cy={10 + unitH/2} r="2.5" fill={accent}/>
      <rect x="4" y={unitH + 12} width="112" height="8" rx="0" fill="#f1f5f9"/>
      <rect x="10" y={unitH + 14} width="8" height="4" rx="1" fill="#94a3b8"/>
      <rect x="22" y={unitH + 14} width="8" height="4" rx="1" fill="#94a3b8"/>
      <rect x="34" y={unitH + 14} width="24" height="4" rx="1" fill={accent} opacity="0.6"/>
    </svg>
  )
}
