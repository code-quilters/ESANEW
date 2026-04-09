"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  ShoppingBag, Tag, FileText, Clock, CheckCircle2,
  TrendingUp, ArrowRight, Download, Plus,
  Package, ChevronDown, ChevronUp,
} from "lucide-react"
import { type AuthUser } from "@/lib/auth"
import {
  MOCK_REQUESTS, MOCK_OFFERS, MOCK_INVOICES,
  type PriceRequest, type Offer, type Invoice,
} from "@/lib/mock-data"

const TABS = ["Overview", "My Requests", "My Offers", "Invoices"] as const
type Tab = typeof TABS[number]

const STATUS_STYLES: Record<PriceRequest["status"], string> = {
  pending:  "bg-amber-100 text-amber-700",
  quoted:   "bg-blue-100 text-blue-700",
  accepted: "bg-emerald-100 text-emerald-700",
  rejected: "bg-rose-100 text-rose-700",
}
const INV_STATUS_STYLES: Record<Invoice["status"], string> = {
  draft:   "bg-slate-100 text-slate-600",
  sent:    "bg-blue-100 text-blue-700",
  paid:    "bg-emerald-100 text-emerald-700",
  overdue: "bg-rose-100 text-rose-700",
}

interface Props { user: AuthUser; initialTab?: Tab }

export function CustomerView({ user, initialTab = "Overview" }: Props) {
  const [tab, setTab] = useState<Tab>(initialTab)

  const myRequests = MOCK_REQUESTS.filter((r) => r.customerId === user.id)
  const myOffers   = MOCK_OFFERS.filter((o) => o.customerId === user.id)
  const myInvoices = MOCK_INVOICES.filter((i) => i.customerId === user.id)

  const totalSpent = myInvoices.filter((i) => i.status === "paid").reduce((s, i) => s + i.total, 0)
  const pendingCount = myRequests.filter((r) => r.status === "pending").length
  const activeOffers = myOffers.filter((o) => o.status === "active").length

  return (
    <div className="p-6 max-w-6xl mx-auto">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Welcome back, {user.name.split(" ")[0]}</h1>
        <p className="text-slate-500 text-sm mt-0.5">{user.company ?? "ESA Technology Portal"}</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl mb-6 w-fit">
        {TABS.map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              tab === t ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
            }`}>
            {t}
          </button>
        ))}
      </div>

      {/* ── OVERVIEW ── */}
      {tab === "Overview" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Total Spent",       value: `$${totalSpent.toLocaleString()}`,  icon: TrendingUp,  color: "bg-blue-50 text-blue-600"   },
              { label: "Price Requests",    value: myRequests.length,                  icon: ShoppingBag, color: "bg-violet-50 text-violet-600" },
              { label: "Active Offers",     value: activeOffers,                       icon: Tag,         color: "bg-emerald-50 text-emerald-600" },
              { label: "Pending Requests",  value: pendingCount,                       icon: Clock,       color: "bg-amber-50 text-amber-600"  },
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

          {/* Recent requests */}
          <div className="bg-white rounded-2xl border border-slate-200 mb-6">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h3 className="font-semibold text-slate-900">Recent Price Requests</h3>
              <button onClick={() => setTab("My Requests")} className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                View all <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="divide-y divide-slate-100">
              {myRequests.slice(0, 3).map((r) => {
                return (
                  <div key={r.id} className="flex items-center gap-4 px-6 py-4">
                    <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
                      <Package className="w-4 h-4 text-slate-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900 truncate">{r.productName}</p>
                      <p className="text-xs text-slate-500">Qty: {r.quantity} · {r.variant}</p>
                    </div>
                    <span className={`text-[10px] font-semibold px-2 py-1 rounded-full ${STATUS_STYLES[r.status]}`}>
                      {r.status}
                    </span>
                    {r.quotedPrice && (
                      <p className="text-sm font-bold text-slate-900 ml-2">${r.quotedPrice.toLocaleString()}</p>
                    )}
                  </div>
                )
              })}
              {myRequests.length === 0 && (
                <p className="px-6 py-8 text-center text-sm text-slate-400">No requests yet.</p>
              )}
            </div>
          </div>

          {/* Active offers */}
          {myOffers.length > 0 && (
            <div className="bg-white rounded-2xl border border-slate-200">
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                <h3 className="font-semibold text-slate-900">Personalised Offers</h3>
                <button onClick={() => setTab("My Offers")} className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                  View all <ArrowRight className="w-3 h-3" />
                </button>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
                {myOffers.filter((o) => o.status === "active").map((o) => (
                  <div key={o.id} className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                    <div className="flex items-start justify-between mb-2">
                      <Tag className="w-4 h-4 text-emerald-600 mt-0.5" />
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                        -{o.discount}%
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-slate-900">{o.productName}</p>
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{o.note}</p>
                    <div className="flex items-center gap-2 mt-3">
                      <span className="text-xs text-slate-400 line-through">${o.originalPrice.toLocaleString()}</span>
                      <span className="text-base font-bold text-emerald-700">${o.offerPrice.toLocaleString()}</span>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-1">Valid until {o.validUntil}</p>
                    <a href="/catalog" className="mt-3 flex items-center justify-center gap-1 w-full py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors">
                      Configure <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* ── MY REQUESTS ── */}
      {tab === "My Requests" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900">Price Requests ({myRequests.length})</h2>
            <a href="/catalog"
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors">
              <Plus className="w-4 h-4" />
              New Request
            </a>
          </div>
          <div className="space-y-3">
            {myRequests.map((r) => (
              <RequestCard key={r.id} request={r} />
            ))}
            {myRequests.length === 0 && (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
                <ShoppingBag className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-500">No requests yet. Browse the catalog to request pricing.</p>
                <a href="/catalog" className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors">
                  Browse Catalog <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>
        </motion.div>
      )}

      {/* ── MY OFFERS ── */}
      {tab === "My Offers" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h2 className="font-semibold text-slate-900 mb-4">Personalised Offers ({myOffers.length})</h2>
          {myOffers.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
              <Tag className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500">No personalised offers yet. Request pricing to receive tailored quotes.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {myOffers.map((o) => <OfferCard key={o.id} offer={o} />)}
            </div>
          )}
        </motion.div>
      )}

      {/* ── INVOICES ── */}
      {tab === "Invoices" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h2 className="font-semibold text-slate-900 mb-4">Invoices ({myInvoices.length})</h2>
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            {myInvoices.length === 0 ? (
              <div className="p-12 text-center">
                <FileText className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-500">No invoices yet.</p>
              </div>
            ) : (
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100 text-left">
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Invoice</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Due</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Total</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {myInvoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-mono text-xs font-medium text-slate-900">{inv.invoiceNumber}</td>
                      <td className="px-6 py-4 text-slate-500">{inv.createdAt}</td>
                      <td className="px-6 py-4 text-slate-500">{inv.dueDate}</td>
                      <td className="px-6 py-4 font-semibold text-slate-900">${inv.total.toLocaleString()}</td>
                      <td className="px-6 py-4">
                        <span className={`text-[10px] font-semibold px-2 py-1 rounded-full capitalize ${INV_STATUS_STYLES[inv.status]}`}>
                          {inv.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button className="flex items-center gap-1 text-xs text-blue-600 hover:underline">
                          <Download className="w-3.5 h-3.5" /> PDF
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </motion.div>
      )}
    </div>
  )
}

// ── Sub-components ────────────────────────────────────────────────────────────

function RequestCard({ request: r }: { request: PriceRequest }) {
  const [expanded, setExpanded] = useState(false)
  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
      <div className="flex items-center gap-4 px-6 py-4">
        <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
          <Package className="w-5 h-5 text-slate-500" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-slate-900">{r.productName}</p>
          <p className="text-xs text-slate-500 mt-0.5">Qty: {r.quantity} · Variant: {r.variant} · {r.createdAt}</p>
        </div>
        <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full shrink-0 ${STATUS_STYLES[r.status]}`}>
          {r.status}
        </span>
        {r.quotedPrice && (
          <p className="text-base font-bold text-slate-900 ml-1">${r.quotedPrice.toLocaleString()}</p>
        )}
        <button onClick={() => setExpanded(!expanded)} className="text-slate-400 hover:text-slate-600 ml-2">
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>
      {expanded && (
        <div className="px-6 pb-5 pt-0 border-t border-slate-100">
          <div className="mt-3 space-y-3">
            <div>
              <p className="text-xs font-medium text-slate-600 mb-1">Your message</p>
              <p className="text-sm text-slate-700 bg-slate-50 rounded-xl px-4 py-3">{r.message}</p>
            </div>
            {r.responseNote && (
              <div>
                <p className="text-xs font-medium text-slate-600 mb-1">ESA Response</p>
                <p className="text-sm text-slate-700 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3">{r.responseNote}</p>
              </div>
            )}
            {r.status === "quoted" && (
              <div className="flex gap-3 pt-1">
                <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors">
                  <CheckCircle2 className="w-4 h-4" /> Accept Quote
                </button>
                <button className="flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-sm font-medium transition-colors">
                  Decline
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

function OfferCard({ offer: o }: { offer: Offer }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
      <div className="h-2 bg-linear-to-r from-emerald-400 to-emerald-600" />
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div>
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
              o.status === "active" ? "bg-emerald-100 text-emerald-700" :
              o.status === "accepted" ? "bg-blue-100 text-blue-700" :
              "bg-slate-100 text-slate-500"
            }`}>{o.status}</span>
          </div>
          <span className="text-lg font-black text-emerald-600">-{o.discount}%</span>
        </div>
        <h3 className="font-bold text-slate-900 mb-1">{o.productName}</h3>
        <p className="text-xs text-slate-500 leading-relaxed mb-4">{o.note}</p>
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-xs text-slate-400 line-through">${o.originalPrice.toLocaleString()}</span>
          <span className="text-xl font-bold text-slate-900">${o.offerPrice.toLocaleString()}</span>
        </div>
        <p className="text-[10px] text-slate-400 mb-4">Valid until {o.validUntil}</p>
        {o.status === "active" && (
          <a href="/catalog"
            className="flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors">
            Configure & Order <ArrowRight className="w-4 h-4" />
          </a>
        )}
      </div>
    </div>
  )
}
