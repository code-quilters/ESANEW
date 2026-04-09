"use client"

import { Edit2, AlertTriangle } from "lucide-react"
import { type InventoryPart } from "@/lib/mock-data"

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

export function InventoryTable({ parts }: { parts: InventoryPart[] }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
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
              <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Supplier</th>
              <th className="px-5 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {parts.map((p) => {
              const available = p.quantity - p.reserved
              const isLow     = available <= p.minStock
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
                  <td className="px-5 py-3 text-xs text-slate-500">{p.supplier}</td>
                  <td className="px-5 py-3">
                    <button className="text-slate-400 hover:text-blue-600 transition-colors">
                      <Edit2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
