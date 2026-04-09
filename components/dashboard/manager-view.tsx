"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Package, Settings, ShoppingBag, Tag, AlertTriangle,
  Clock, ChevronDown, ChevronUp, Send,
  Plus, Edit2, Trash2, ArrowRight,
} from "lucide-react"
import { type AuthUser } from "@/lib/auth"
import {
  MOCK_REQUESTS, MOCK_INVENTORY, MOCK_OFFERS,
  type PriceRequest,
} from "@/lib/mock-data"
import { PRODUCTS } from "@/lib/products"
import { InventoryTable } from "@/components/dashboard/inventory-table"

const TABS = ["Overview", "Products", "Inventory", "Price Requests", "Offers"] as const
type Tab = typeof TABS[number]

const STATUS_STYLES: Record<PriceRequest["status"], string> = {
  pending:  "bg-amber-100 text-amber-700",
  quoted:   "bg-blue-100 text-blue-700",
  accepted: "bg-emerald-100 text-emerald-700",
  rejected: "bg-rose-100 text-rose-700",
}

interface Props { user: AuthUser; initialTab?: Tab }

export function ManagerView({ user: _user, initialTab = "Overview" }: Props) {
  const [tab, setTab] = useState<Tab>(initialTab)

  const pendingRequests = MOCK_REQUESTS.filter((r) => r.status === "pending").length
  const lowStock = MOCK_INVENTORY.filter((p) => p.quantity - p.reserved <= p.minStock).length

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Manager Dashboard</h1>
        <p className="text-slate-500 text-sm mt-0.5">Manage products, inventory and customer requests</p>
      </div>

      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl mb-6 w-fit flex-wrap">
        {TABS.map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
              tab === t ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
            }`}>
            {t}
            {t === "Price Requests" && pendingRequests > 0 && (
              <span className="ml-1.5 bg-amber-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {pendingRequests}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ── OVERVIEW ── */}
      {tab === "Overview" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Total Products",    value: PRODUCTS.length,    icon: Package,     color: "bg-blue-50 text-blue-600"    },
              { label: "Inventory Parts",   value: MOCK_INVENTORY.length, icon: Settings, color: "bg-violet-50 text-violet-600" },
              { label: "Pending Requests",  value: pendingRequests,    icon: ShoppingBag, color: "bg-amber-50 text-amber-600"  },
              { label: "Low Stock Alerts",  value: lowStock,           icon: AlertTriangle, color: "bg-rose-50 text-rose-600"  },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-2xl border border-slate-200 p-5">
                <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center mb-3`}>
                  <s.icon className="w-5 h-5" />
                </div>
                <p className="text-2xl font-bold text-slate-900">{s.value}</p>
                <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Pending requests alert */}
          {pendingRequests > 0 && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-amber-600" />
                <div>
                  <p className="font-semibold text-amber-900">{pendingRequests} pending price request{pendingRequests > 1 ? "s" : ""}</p>
                  <p className="text-sm text-amber-700">Customer quotes awaiting your response</p>
                </div>
              </div>
              <button onClick={() => setTab("Price Requests")}
                className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold transition-colors">
                Review Now
              </button>
            </div>
          )}

          {/* Low stock alert */}
          {lowStock > 0 && (
            <div className="bg-rose-50 border border-rose-200 rounded-2xl p-5 mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 text-rose-600" />
                <div>
                  <p className="font-semibold text-rose-900">{lowStock} part{lowStock > 1 ? "s" : ""} below minimum stock level</p>
                  <p className="text-sm text-rose-700">Reorder soon to avoid fulfilment delays</p>
                </div>
              </div>
              <button onClick={() => setTab("Inventory")}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold transition-colors">
                View Inventory
              </button>
            </div>
          )}

          {/* Recent requests table */}
          <div className="bg-white rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h3 className="font-semibold text-slate-900">Recent Requests</h3>
              <button onClick={() => setTab("Price Requests")} className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                All requests <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="divide-y divide-slate-100">
              {MOCK_REQUESTS.slice(0, 5).map((r) => (
                <div key={r.id} className="flex items-center gap-4 px-6 py-3.5">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate">{r.customerName}</p>
                    <p className="text-xs text-slate-500 truncate">{r.productName} · Qty {r.quantity}</p>
                  </div>
                  <span className={`text-[10px] font-semibold px-2 py-1 rounded-full shrink-0 ${STATUS_STYLES[r.status]}`}>
                    {r.status}
                  </span>
                  <p className="text-xs text-slate-400 ml-2 shrink-0">{r.createdAt}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* ── PRODUCTS ── */}
      {tab === "Products" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900">Products ({PRODUCTS.length})</h2>
            <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors">
              <Plus className="w-4 h-4" /> Add Product
            </button>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50 text-left">
                    <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Product</th>
                    <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Brand</th>
                    <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Form Factor</th>
                    <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Base Price</th>
                    <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Variants</th>
                    <th className="px-5 py-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {PRODUCTS.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-5 py-3">
                        <p className="font-medium text-slate-900">{p.name}</p>
                        <p className="text-xs text-slate-400">{p.generation}</p>
                      </td>
                      <td className="px-5 py-3 uppercase text-xs font-mono font-semibold text-slate-600">{p.brand}</td>
                      <td className="px-5 py-3 text-xs text-slate-600">{p.formFactor}</td>
                      <td className="px-5 py-3 font-semibold text-slate-900">${p.basePrice.toLocaleString()}</td>
                      <td className="px-5 py-3 text-slate-500">{p.variants?.length ?? 1}</td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <button className="text-slate-400 hover:text-blue-600 transition-colors"><Edit2 className="w-4 h-4" /></button>
                          <button className="text-slate-400 hover:text-rose-600 transition-colors"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      )}

      {/* ── INVENTORY ── */}
      {tab === "Inventory" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900">Parts & Components ({MOCK_INVENTORY.length})</h2>
            <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors">
              <Plus className="w-4 h-4" /> Add Part
            </button>
          </div>
          <InventoryTable parts={MOCK_INVENTORY} />
        </motion.div>
      )}

      {/* ── PRICE REQUESTS ── */}
      {tab === "Price Requests" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h2 className="font-semibold text-slate-900 mb-4">Customer Price Requests ({MOCK_REQUESTS.length})</h2>
          <div className="space-y-3">
            {MOCK_REQUESTS.map((r) => <ManagerRequestCard key={r.id} request={r} />)}
          </div>
        </motion.div>
      )}

      {/* ── OFFERS ── */}
      {tab === "Offers" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900">Personalised Offers ({MOCK_OFFERS.length})</h2>
            <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors">
              <Plus className="w-4 h-4" /> Create Offer
            </button>
          </div>
          <div className="space-y-3">
            {MOCK_OFFERS.map((o) => (
              <div key={o.id} className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center gap-5">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                  <Tag className="w-5 h-5 text-emerald-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-semibold text-slate-900">{o.productName}</p>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">-{o.discount}%</span>
                  </div>
                  <p className="text-sm text-slate-500 mt-0.5">For: <span className="font-medium text-slate-700">{o.customerName}</span> · Valid until {o.validUntil}</p>
                  <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{o.note}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs text-slate-400 line-through">${o.originalPrice.toLocaleString()}</p>
                  <p className="text-lg font-bold text-slate-900">${o.offerPrice.toLocaleString()}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="text-slate-400 hover:text-blue-600 transition-colors"><Edit2 className="w-4 h-4" /></button>
                  <button className="text-slate-400 hover:text-rose-600 transition-colors"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}

// ── Manager request card with reply form ─────────────────────────────────────
function ManagerRequestCard({ request: r }: { request: PriceRequest }) {
  const [expanded, setExpanded] = useState(r.status === "pending")
  const [price,    setPrice]    = useState(r.quotedPrice?.toString() ?? "")
  const [note,     setNote]     = useState(r.responseNote ?? "")
  const [sent,     setSent]     = useState(r.status !== "pending")

  function handleSend() {
    if (!price) return
    setSent(true)
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
      <div className="flex items-center gap-4 px-6 py-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <p className="font-medium text-slate-900">{r.customerName}</p>
            {r.company && <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">{r.company}</span>}
          </div>
          <p className="text-sm text-slate-500 mt-0.5 truncate">{r.productName} · Qty {r.quantity} · {r.variant}</p>
        </div>
        <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full shrink-0 ${
          sent && r.status === "pending" ? "bg-blue-100 text-blue-700" : STATUS_STYLES[r.status]
        }`}>
          {sent && r.status === "pending" ? "quoted" : r.status}
        </span>
        <span className="text-xs text-slate-400 shrink-0">{r.createdAt}</span>
        <button onClick={() => setExpanded(!expanded)} className="text-slate-400 hover:text-slate-600">
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {expanded && (
        <div className="px-6 pb-5 border-t border-slate-100">
          <div className="mt-4 space-y-4">
            <div>
              <p className="text-xs font-medium text-slate-600 mb-1">Customer message</p>
              <p className="text-sm text-slate-700 bg-slate-50 rounded-xl px-4 py-3">{r.message}</p>
            </div>
            {!sent ? (
              <div className="space-y-3">
                <p className="text-xs font-medium text-slate-700">Send Quote</p>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-slate-500 mb-1 block">Quoted Price (USD)</label>
                    <input type="number" value={price} onChange={(e) => setPrice(e.target.value)}
                      placeholder="e.g. 12500"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none" />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-slate-500 mb-1 block">Response Note</label>
                  <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3}
                    placeholder="Include lead time, warranty, delivery details…"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm resize-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none" />
                </div>
                <div className="flex gap-3">
                  <button onClick={handleSend}
                    className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors">
                    <Send className="w-4 h-4" /> Send Quote
                  </button>
                  <button className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-sm transition-colors">
                    Decline
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <p className="text-xs font-medium text-slate-600 mb-1">Response sent</p>
                <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 flex items-center justify-between">
                  <p className="text-sm text-slate-700">{note || r.responseNote}</p>
                  {(price || r.quotedPrice) && (
                    <p className="text-base font-bold text-blue-700 ml-4 shrink-0">
                      ${Number(price || r.quotedPrice).toLocaleString()}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
