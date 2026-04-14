"use client"

import { useState } from "react"
import { AlertTriangle, Edit2, Building2, X, Check } from "lucide-react"
import { MOCK_USERS, type InventoryPart } from "@/lib/mock-data"

const CAT_COLORS: Record<string, string> = {
  cpu:     "bg-blue-100 text-blue-700",
  ram:     "bg-violet-100 text-violet-700",
  storage: "bg-amber-100 text-amber-700",
  psu:     "bg-orange-100 text-orange-700",
  nic:     "bg-sky-100 text-sky-700",
  chassis: "bg-slate-100 text-slate-600",
  cooling: "bg-teal-100 text-teal-700",
  other:   "bg-rose-100 text-rose-700",
}

const COMPANIES = MOCK_USERS
  .filter((u) => u.company)
  .map((u) => ({ id: u.id, name: u.company! }))
  .filter((c, i, arr) => arr.findIndex((x) => x.name === c.name) === i)

interface Props {
  parts: InventoryPart[]
  onAssign?: (partId: string, companyId: string | null, company: string | null) => void
}

export function InventoryTable({ parts, onAssign }: Props) {
  const [assignTarget, setAssignTarget] = useState<string | null>(null)
  const [pickCompany,  setPickCompany]  = useState("")

  function handleAssign(partId: string) {
    if (!pickCompany && pickCompany !== "none") return
    if (pickCompany === "none") {
      onAssign?.(partId, null, null)
    } else {
      const company = COMPANIES.find((c) => c.id === pickCompany)
      if (company) onAssign?.(partId, company.id, company.name)
    }
    setAssignTarget(null)
    setPickCompany("")
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
      {/* Desktop table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50 text-left">
              <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Part / SKU</th>
              <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Category</th>
              <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Product</th>
              <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Stock</th>
              <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Reserved</th>
              <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Available</th>
              <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Unit Cost</th>
              <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Location</th>
              <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Assigned To</th>
              <th className="px-5 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {parts.map((p) => {
              const available = p.quantity - p.reserved
              const isLow     = available <= p.minStock
              const isAssigning = assignTarget === p.id
              return (
                <tr key={p.id} className={`hover:bg-slate-50 transition-colors ${isLow ? "bg-rose-50/30" : ""}`}>
                  <td className="px-5 py-3">
                    <p className="font-medium text-slate-900 text-xs">{p.partName}</p>
                    <p className="text-[10px] text-slate-400 font-mono mt-0.5">{p.sku}</p>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase ${CAT_COLORS[p.category] ?? CAT_COLORS.other}`}>
                      {p.category}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-xs text-slate-600">{p.productName}</td>
                  <td className="px-5 py-3 font-semibold text-slate-900">{p.quantity}</td>
                  <td className="px-5 py-3 text-slate-500">{p.reserved}</td>
                  <td className="px-5 py-3">
                    <span className={`font-bold flex items-center gap-1 ${isLow ? "text-rose-600" : "text-emerald-600"}`}>
                      {available}
                      {isLow && <AlertTriangle className="w-3 h-3" />}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-slate-600 font-mono text-xs">${p.unitCost.toLocaleString()}</td>
                  <td className="px-5 py-3 text-xs text-slate-500 font-mono">{p.location}</td>
                  <td className="px-5 py-3">
                    {isAssigning ? (
                      <div className="flex items-center gap-1.5">
                        <select value={pickCompany} onChange={(e) => setPickCompany(e.target.value)}
                          className="text-xs border border-slate-200 rounded-lg px-2 py-1 focus:outline-none focus:border-blue-500 bg-white">
                          <option value="">Select…</option>
                          <option value="none">— Unassign —</option>
                          {COMPANIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                        <button onClick={() => handleAssign(p.id)}
                          disabled={!pickCompany}
                          className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg disabled:opacity-40 transition-colors">
                          <Check className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => { setAssignTarget(null); setPickCompany("") }}
                          className="p-1.5 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors">
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : p.assignedCompany ? (
                      <button onClick={() => { setAssignTarget(p.id); setPickCompany(p.assignedTo ?? "") }}
                        className="flex items-center gap-1.5 text-[10px] font-semibold bg-blue-50 text-blue-700 px-2 py-1 rounded-full hover:bg-blue-100 transition-colors">
                        <Building2 className="w-2.5 h-2.5" />
                        {p.assignedCompany}
                      </button>
                    ) : (
                      <button onClick={() => setAssignTarget(p.id)}
                        className="text-[10px] text-slate-400 hover:text-blue-600 hover:bg-blue-50 px-2 py-1 rounded-full transition-colors">
                        + Assign
                      </button>
                    )}
                  </td>
                  <td className="px-5 py-3">
                    <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                      <Edit2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile card list */}
      <div className="md:hidden divide-y divide-slate-100">
        {parts.map((p) => {
          const available = p.quantity - p.reserved
          const isLow     = available <= p.minStock
          const isAssigning = assignTarget === p.id
          return (
            <div key={p.id} className={`p-4 ${isLow ? "bg-rose-50/40" : ""}`}>
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-900 text-sm leading-tight">{p.partName}</p>
                  <p className="text-[10px] text-slate-400 font-mono mt-0.5">{p.sku}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase ${CAT_COLORS[p.category] ?? CAT_COLORS.other}`}>
                    {p.category}
                  </span>
                  <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    <Edit2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p className="text-xs text-slate-500 mb-3">{p.productName} · {p.supplier}</p>

              <div className="grid grid-cols-3 gap-2 mb-3">
                <div className="bg-slate-50 rounded-xl p-2.5 text-center">
                  <p className="text-[10px] text-slate-400 mb-0.5">Stock</p>
                  <p className="font-bold text-slate-900">{p.quantity}</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-2.5 text-center">
                  <p className="text-[10px] text-slate-400 mb-0.5">Reserved</p>
                  <p className="font-bold text-slate-900">{p.reserved}</p>
                </div>
                <div className={`rounded-xl p-2.5 text-center ${isLow ? "bg-rose-50" : "bg-emerald-50"}`}>
                  <p className="text-[10px] text-slate-400 mb-0.5">Available</p>
                  <p className={`font-bold flex items-center justify-center gap-1 ${isLow ? "text-rose-600" : "text-emerald-600"}`}>
                    {available}
                    {isLow && <AlertTriangle className="w-3 h-3" />}
                  </p>
                </div>
              </div>

              {/* Assign row */}
              {isAssigning ? (
                <div className="flex items-center gap-2">
                  <select value={pickCompany} onChange={(e) => setPickCompany(e.target.value)}
                    className="flex-1 text-xs border border-slate-200 rounded-xl px-2 py-2 focus:outline-none focus:border-blue-500 bg-white">
                    <option value="">Select company…</option>
                    <option value="none">— Unassign —</option>
                    {COMPANIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                  <button onClick={() => handleAssign(p.id)} disabled={!pickCompany}
                    className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg disabled:opacity-40 transition-colors">
                    <Check className="w-4 h-4" />
                  </button>
                  <button onClick={() => { setAssignTarget(null); setPickCompany("") }}
                    className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-slate-500 font-mono">{p.location} · ${p.unitCost.toLocaleString()}/unit</span>
                  {p.assignedCompany ? (
                    <button onClick={() => { setAssignTarget(p.id); setPickCompany(p.assignedTo ?? "") }}
                      className="flex items-center gap-1 text-[10px] font-semibold bg-blue-50 text-blue-700 px-2 py-1 rounded-full">
                      <Building2 className="w-2.5 h-2.5" />{p.assignedCompany}
                    </button>
                  ) : (
                    <button onClick={() => setAssignTarget(p.id)}
                      className="text-[10px] text-slate-400 hover:text-blue-600 px-2 py-1 rounded-full hover:bg-blue-50 transition-colors">
                      + Assign to company
                    </button>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
