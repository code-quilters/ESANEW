"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Users, CreditCard, BarChart3,
  Package, Settings, ShoppingBag, CheckCircle2,
  XCircle, AlertTriangle, Download, Edit2,
  Trash2, Plus, ArrowRight, DollarSign,
} from "lucide-react"
import { type AuthUser } from "@/lib/auth"
import {
  MOCK_USERS, MOCK_INVOICES, MOCK_REQUESTS, MOCK_INVENTORY,
  type DashUser, type Invoice, type InventoryPart,
} from "@/lib/mock-data"
import { PRODUCTS } from "@/lib/products"
import { InventoryTable } from "@/components/dashboard/inventory-table"

const TABS = ["Overview", "Users", "Invoices", "Payments", "Inventory", "Analytics"] as const
type Tab = typeof TABS[number]

const INV_STATUS_STYLES: Record<Invoice["status"], string> = {
  draft:   "bg-slate-100 text-slate-600",
  sent:    "bg-blue-100 text-blue-700",
  paid:    "bg-emerald-100 text-emerald-700",
  overdue: "bg-rose-100 text-rose-700",
}

const ROLE_STYLES: Record<DashUser["role"], string> = {
  customer: "bg-blue-100 text-blue-700",
  manager:  "bg-violet-100 text-violet-700",
  admin:    "bg-rose-100 text-rose-700",
}

interface Props { user: AuthUser; initialTab?: Tab }

export function AdminView({ user: _user, initialTab = "Overview" }: Props) {
  const [tab,      setTab]      = useState<Tab>(initialTab)
  const [users,     setUsers]     = useState([...MOCK_USERS])
  const [invoices,  setInvoices]  = useState([...MOCK_INVOICES])
  const [inventory, setInventory] = useState([...MOCK_INVENTORY])
  const [toast,     setToast]     = useState<string | null>(null)

  function showToast(msg: string) {
    setToast(msg)
    setTimeout(() => setToast(null), 3000)
  }

  function handleDeleteUser(id: string) {
    if (!confirm("Remove this user?")) return
    setUsers((prev) => prev.filter((u) => u.id !== id))
    showToast("User removed.")
  }

  function handleMarkPaid(id: string) {
    setInvoices((prev) =>
      prev.map((i) =>
        i.id === id
          ? { ...i, status: "paid" as const, paidAt: new Date().toISOString().slice(0, 10) }
          : i
      )
    )
    showToast("Invoice marked as paid.")
  }

  const totalRevenue    = invoices.filter((i) => i.status === "paid").reduce((s, i) => s + i.total, 0)
  const pendingPayments = invoices.filter((i) => i.status === "sent" || i.status === "overdue").reduce((s, i) => s + i.total, 0)
  const overdueCount    = invoices.filter((i) => i.status === "overdue").length
  const lowStock        = MOCK_INVENTORY.filter((p) => p.quantity - p.reserved <= p.minStock).length

  return (
    <div className="p-3 sm:p-6 max-w-7xl mx-auto">
      {toast && (
        <div className="fixed bottom-4 right-4 z-50 bg-slate-900 text-white text-sm px-4 py-2.5 rounded-xl shadow-lg animate-in slide-in-from-bottom-2">
          {toast}
        </div>
      )}

      <div className="mb-6">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Admin Dashboard</h1>
        <p className="text-slate-500 text-sm mt-0.5">Full platform control — users, invoices, payments, inventory & analytics</p>
      </div>

      {/* Scrollable tab bar */}
      <div className="overflow-x-auto -mx-3 sm:mx-0 px-3 sm:px-0 mb-6">
        <div className="flex gap-1 bg-slate-100 p-1 rounded-xl w-max">
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap min-h-[40px] ${
                tab === t ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
              }`}>
              {t}
              {t === "Payments" && overdueCount > 0 && (
                <span className="ml-1.5 bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{overdueCount}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ── OVERVIEW ── */}
      {tab === "Overview" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Total Revenue",    value: `$${totalRevenue.toLocaleString()}`,    icon: DollarSign,    color: "bg-emerald-50 text-emerald-600", sub: "paid invoices"          },
              { label: "Pending Payments", value: `$${pendingPayments.toLocaleString()}`, icon: CreditCard,    color: "bg-amber-50 text-amber-600",    sub: `${overdueCount} overdue` },
              { label: "Total Customers",  value: users.filter(u => u.role === "customer").length, icon: Users, color: "bg-blue-50 text-blue-600",   sub: "registered"              },
              { label: "Low Stock Alerts", value: lowStock,                               icon: AlertTriangle, color: "bg-rose-50 text-rose-600",      sub: "parts below min"         },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-2xl border border-slate-200 p-5">
                <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center mb-3`}>
                  <s.icon className="w-5 h-5" />
                </div>
                <p className="text-2xl font-bold text-slate-900">{s.value}</p>
                <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
                <p className="text-[10px] text-slate-400 mt-0.5">{s.sub}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-8">
            {overdueCount > 0 && (
              <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 flex items-start gap-3">
                <XCircle className="w-5 h-5 text-rose-600 mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-rose-900 text-sm">{overdueCount} overdue invoice{overdueCount > 1 ? "s" : ""}</p>
                  <p className="text-xs text-rose-700 mt-0.5">Follow up with customers immediately</p>
                  <button onClick={() => setTab("Payments")} className="mt-2 text-xs text-rose-700 font-semibold hover:underline">View →</button>
                </div>
              </div>
            )}
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 flex items-start gap-3">
              <ShoppingBag className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-blue-900 text-sm">{MOCK_REQUESTS.filter(r => r.status === "pending").length} open price requests</p>
                <p className="text-xs text-blue-700 mt-0.5">Awaiting manager quotes</p>
              </div>
            </div>
            <div className="bg-violet-50 border border-violet-200 rounded-2xl p-4 flex items-start gap-3">
              <Package className="w-5 h-5 text-violet-600 mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-violet-900 text-sm">{PRODUCTS.length} products in catalog</p>
                <p className="text-xs text-violet-700 mt-0.5">{MOCK_INVENTORY.length} inventory parts tracked</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 mb-6">
            <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-slate-100">
              <h3 className="font-semibold text-slate-900">Recent Invoices</h3>
              <button onClick={() => setTab("Invoices")} className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                All invoices <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <InvoiceRows invoices={invoices.slice(0, 4)} onMarkPaid={handleMarkPaid} />
          </div>

          <div className="bg-white rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-slate-100">
              <h3 className="font-semibold text-slate-900">Top Customers</h3>
              <button onClick={() => setTab("Users")} className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                All users <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="divide-y divide-slate-100">
              {users.filter(u => u.role === "customer").sort((a, b) => b.totalSpent - a.totalSpent).slice(0, 4).map((u) => (
                <div key={u.id} className="flex items-center gap-3 sm:gap-4 px-4 sm:px-6 py-3.5">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-sm font-bold text-white shrink-0">
                    {u.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900">{u.name}</p>
                    <p className="text-xs text-slate-500 truncate">{u.company ?? u.email}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-slate-900">${u.totalSpent.toLocaleString()}</p>
                    <p className="text-[10px] text-slate-400">{u.totalOrders} orders</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* ── USERS ── */}
      {tab === "Users" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900">All Users ({users.length})</h2>
            <button onClick={() => showToast("Add User requires backend integration.")}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors min-h-[44px]">
              <Plus className="w-4 h-4" /> Add User
            </button>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50 text-left">
                    <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">User</th>
                    <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Role</th>
                    <th className="hidden sm:table-cell px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Company</th>
                    <th className="hidden sm:table-cell px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Orders</th>
                    <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Spent</th>
                    <th className="hidden md:table-cell px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="hidden lg:table-cell px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Last Login</th>
                    <th className="px-4 py-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-xs font-bold text-white shrink-0">
                            {u.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-medium text-slate-900 text-xs">{u.name}</p>
                            <p className="text-[10px] text-slate-400">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize ${ROLE_STYLES[u.role]}`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="hidden sm:table-cell px-4 py-3 text-xs text-slate-600">{u.company ?? "—"}</td>
                      <td className="hidden sm:table-cell px-4 py-3 text-slate-700 font-medium text-xs">{u.totalOrders}</td>
                      <td className="px-4 py-3 font-semibold text-slate-900 text-xs">
                        {u.totalSpent > 0 ? `$${u.totalSpent.toLocaleString()}` : "—"}
                      </td>
                      <td className="hidden md:table-cell px-4 py-3">
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                          u.status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"
                        }`}>{u.status}</span>
                      </td>
                      <td className="hidden lg:table-cell px-4 py-3 text-xs text-slate-500">{u.lastLogin}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button onClick={() => showToast(`Edit ${u.name} — requires backend.`)}
                            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleDeleteUser(u.id)}
                            className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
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

      {/* ── INVOICES ── */}
      {tab === "Invoices" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900">All Invoices ({invoices.length})</h2>
            <button onClick={() => showToast("New Invoice requires backend integration.")}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors min-h-[44px]">
              <Plus className="w-4 h-4" /> New Invoice
            </button>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <InvoiceRows invoices={invoices} showCustomer onMarkPaid={handleMarkPaid} />
          </div>
        </motion.div>
      )}

      {/* ── PAYMENTS ── */}
      {tab === "Payments" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h2 className="font-semibold text-slate-900 mb-4">Payment Status</h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
            {(["paid","sent","overdue","draft"] as Invoice["status"][]).map((status) => {
              const group = invoices.filter((i) => i.status === status)
              const total = group.reduce((s, i) => s + i.total, 0)
              return (
                <div key={status} className={`rounded-2xl border p-4 sm:p-5 ${
                  status === "paid"    ? "bg-emerald-50 border-emerald-200" :
                  status === "overdue" ? "bg-rose-50 border-rose-200" :
                  status === "sent"    ? "bg-blue-50 border-blue-200" :
                  "bg-slate-50 border-slate-200"
                }`}>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2 capitalize">{status}</p>
                  <p className="text-xl sm:text-2xl font-bold text-slate-900">${total.toLocaleString()}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{group.length} invoice{group.length !== 1 ? "s" : ""}</p>
                </div>
              )
            })}
          </div>

          <div className="space-y-3">
            {[...invoices].sort((a, b) => {
              const order = { overdue: 0, sent: 1, draft: 2, paid: 3 }
              return order[a.status] - order[b.status]
            }).map((inv) => (
              <div key={inv.id} className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5">
                <div className="flex flex-wrap items-start gap-3 sm:gap-5">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="font-mono text-xs font-semibold text-slate-900">{inv.invoiceNumber}</span>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize ${INV_STATUS_STYLES[inv.status]}`}>
                        {inv.status}
                      </span>
                    </div>
                    <p className="text-sm text-slate-700">{inv.customerName}{inv.company ? ` · ${inv.company}` : ""}</p>
                    <p className="text-xs text-slate-400 mt-0.5">Due: {inv.dueDate}{inv.paidAt ? ` · Paid: ${inv.paidAt}` : ""}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-lg font-bold text-slate-900">${inv.total.toLocaleString()}</p>
                    <p className="text-xs text-slate-400">incl. tax</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-3 flex-wrap">
                  <button onClick={() => showToast("PDF download requires backend integration.")}
                    className="flex items-center gap-1 text-xs text-blue-600 px-3 py-2 rounded-lg border border-blue-200 hover:bg-blue-50 transition-colors min-h-[40px]">
                    <Download className="w-3.5 h-3.5" /> PDF
                  </button>
                  {inv.status !== "paid" && (
                    <button onClick={() => handleMarkPaid(inv.id)}
                      className="flex items-center gap-1 text-xs text-emerald-700 px-3 py-2 rounded-lg border border-emerald-200 hover:bg-emerald-50 transition-colors min-h-[40px]">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Mark Paid
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* ── INVENTORY ── */}
      {tab === "Inventory" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900">Parts & Inventory ({MOCK_INVENTORY.length})</h2>
            <button onClick={() => showToast("Add Part requires backend integration.")}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors min-h-[44px]">
              <Plus className="w-4 h-4" /> Add Part
            </button>
          </div>
          <InventoryTable parts={inventory} onAssign={(partId, companyId, company) => {
            setInventory((prev) => prev.map((p) =>
              p.id === partId ? { ...p, assignedTo: companyId ?? undefined, assignedCompany: company ?? undefined } : p
            ))
            showToast(company ? `Assigned to ${company}.` : "Assignment removed.")
          }} />
        </motion.div>
      )}

      {/* ── ANALYTICS ── */}
      {tab === "Analytics" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h2 className="font-semibold text-slate-900 mb-6">Business Analytics</h2>

          <div className="grid md:grid-cols-2 gap-5 sm:gap-6 mb-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
              <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-emerald-600" /> Revenue Breakdown
              </h3>
              <div className="space-y-3">
                {invoices.filter(i => i.status === "paid").map((inv) => (
                  <div key={inv.id} className="flex items-center gap-3">
                    <div className="flex-1">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-slate-700 font-medium">{inv.customerName}</span>
                        <span className="font-bold text-slate-900">${inv.total.toLocaleString()}</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                        <div className="h-full rounded-full bg-emerald-500"
                          style={{ width: `${totalRevenue > 0 ? Math.round((inv.total / totalRevenue) * 100) : 0}%` }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
              <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-blue-600" /> Request Funnel
              </h3>
              {(["pending","quoted","accepted","rejected"] as const).map((status) => {
                const count = MOCK_REQUESTS.filter(r => r.status === status).length
                const pct   = MOCK_REQUESTS.length > 0 ? Math.round((count / MOCK_REQUESTS.length) * 100) : 0
                const colors: Record<string, string> = {
                  pending: "bg-amber-400", quoted: "bg-blue-500", accepted: "bg-emerald-500", rejected: "bg-rose-400",
                }
                return (
                  <div key={status} className="mb-3">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-slate-600 capitalize">{status}</span>
                      <span className="font-bold text-slate-900">{count} ({pct}%)</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div className={`h-full rounded-full ${colors[status]}`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
              <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <Users className="w-4 h-4 text-violet-600" /> Customer Spend
              </h3>
              {MOCK_USERS.filter(u => u.role === "customer" && u.totalSpent > 0)
                .sort((a, b) => b.totalSpent - a.totalSpent)
                .map((u) => {
                  const maxSpend = Math.max(...MOCK_USERS.map(u => u.totalSpent))
                  return (
                    <div key={u.id} className="mb-3">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-slate-700 font-medium">{u.name}</span>
                        <span className="font-bold text-slate-900">${u.totalSpent.toLocaleString()}</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                        <div className="h-full rounded-full bg-blue-500"
                          style={{ width: `${maxSpend > 0 ? Math.round((u.totalSpent / maxSpend) * 100) : 0}%` }} />
                      </div>
                    </div>
                  )
                })}
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
              <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <Settings className="w-4 h-4 text-amber-600" /> Inventory Health
              </h3>
              <div className="space-y-2">
                {MOCK_INVENTORY.map((part) => {
                  const available = part.quantity - part.reserved
                  const pct = Math.min(100, Math.round((available / (part.minStock * 3)) * 100))
                  const isLow = available <= part.minStock
                  return (
                    <div key={part.id} className="flex items-center gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between text-[10px] mb-0.5">
                          <span className="text-slate-600 truncate">{part.partName}</span>
                          <span className={`font-bold ml-2 shrink-0 ${isLow ? "text-rose-600" : "text-emerald-600"}`}>{available}</span>
                        </div>
                        <div className="h-1 rounded-full bg-slate-100 overflow-hidden">
                          <div className={`h-full rounded-full ${isLow ? "bg-rose-400" : "bg-emerald-400"}`}
                            style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}

// ── Shared invoice rows component ─────────────────────────────────────────────
function InvoiceRows({
  invoices,
  showCustomer,
  onMarkPaid,
}: {
  invoices: Invoice[]
  showCustomer?: boolean
  onMarkPaid?: (id: string) => void
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-100 bg-slate-50 text-left">
            <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Invoice #</th>
            {showCustomer && <th className="hidden sm:table-cell px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Customer</th>}
            <th className="hidden md:table-cell px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Date</th>
            <th className="hidden md:table-cell px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Due</th>
            <th className="hidden sm:table-cell px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Subtotal</th>
            <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Total</th>
            <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
            <th className="px-4 py-3" />
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {invoices.map((inv) => (
            <tr key={inv.id} className="hover:bg-slate-50 transition-colors">
              <td className="px-4 py-3 font-mono text-xs font-medium text-slate-900">{inv.invoiceNumber}</td>
              {showCustomer && (
                <td className="hidden sm:table-cell px-4 py-3">
                  <p className="text-xs font-medium text-slate-900">{inv.customerName}</p>
                  <p className="text-[10px] text-slate-400">{inv.company}</p>
                </td>
              )}
              <td className="hidden md:table-cell px-4 py-3 text-slate-500 text-xs">{inv.createdAt}</td>
              <td className="hidden md:table-cell px-4 py-3 text-slate-500 text-xs">{inv.dueDate}</td>
              <td className="hidden sm:table-cell px-4 py-3 text-slate-700 text-xs">${inv.subtotal.toLocaleString()}</td>
              <td className="px-4 py-3 font-bold text-slate-900 text-xs">${inv.total.toLocaleString()}</td>
              <td className="px-4 py-3">
                <span className={`text-[10px] font-semibold px-2 py-1 rounded-full capitalize ${INV_STATUS_STYLES[inv.status]}`}>
                  {inv.status}
                </span>
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-1">
                  <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    <Download className="w-3.5 h-3.5" />
                  </button>
                  {inv.status !== "paid" && onMarkPaid && (
                    <button onClick={() => onMarkPaid(inv.id)}
                      className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                      title="Mark as Paid">
                      <CheckCircle2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
