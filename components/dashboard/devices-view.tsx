"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Server, Monitor, Laptop, Network, Shield, HardDrive,
  Eye, EyeOff, Copy, Check, Plus, Search, X, ExternalLink,
  Lock, Building2, Info, Cpu, Globe,
} from "lucide-react"
import { type AuthUser } from "@/lib/auth"
import { MOCK_DEVICES, MOCK_USERS, type DeviceCredential } from "@/lib/mock-data"

const DEVICE_ICONS: Record<DeviceCredential["deviceType"], React.ElementType> = {
  server:      Server,
  workstation: Monitor,
  laptop:      Laptop,
  switch:      Network,
  firewall:    Shield,
  storage:     HardDrive,
  other:       Cpu,
}

const DEVICE_COLORS: Record<DeviceCredential["deviceType"], string> = {
  server:      "bg-blue-50 text-blue-600",
  workstation: "bg-violet-50 text-violet-600",
  laptop:      "bg-sky-50 text-sky-600",
  switch:      "bg-teal-50 text-teal-600",
  firewall:    "bg-rose-50 text-rose-600",
  storage:     "bg-amber-50 text-amber-600",
  other:       "bg-slate-50 text-slate-600",
}

const COMPANIES = Array.from(
  new Set(MOCK_USERS.filter((u) => u.company).map((u) => ({ id: u.id, company: u.company! })))
)

interface Props { user: AuthUser }

export function DevicesView({ user }: Props) {
  const [devices,  setDevices]  = useState<DeviceCredential[]>(MOCK_DEVICES)
  const [search,   setSearch]   = useState("")
  const [filterCompany, setFilterCompany] = useState("all")
  const [filterType,    setFilterType]    = useState("all")
  const [revealed,      setRevealed]      = useState<Set<string>>(new Set())
  const [copied,        setCopied]        = useState<string | null>(null)
  const [selected,      setSelected]      = useState<DeviceCredential | null>(null)
  const [showAdd,       setShowAdd]       = useState(false)
  const [newDev, setNewDev] = useState({
    company: "", companyId: "", deviceName: "", deviceType: "server" as DeviceCredential["deviceType"],
    ipAddress: "", managementUrl: "", username: "", password: "", os: "", model: "", notes: "",
  })

  const filtered = useMemo(() =>
    devices.filter((d) => {
      const matchSearch = !search ||
        d.deviceName.toLowerCase().includes(search.toLowerCase()) ||
        d.company.toLowerCase().includes(search.toLowerCase()) ||
        (d.ipAddress ?? "").includes(search) ||
        (d.username).toLowerCase().includes(search.toLowerCase())
      const matchCompany = filterCompany === "all" || d.company === filterCompany
      const matchType    = filterType === "all" || d.deviceType === filterType
      return matchSearch && matchCompany && matchType
    }),
  [devices, search, filterCompany, filterType])

  const byCompany = useMemo(() => {
    const groups: Record<string, DeviceCredential[]> = {}
    filtered.forEach((d) => {
      if (!groups[d.company]) groups[d.company] = []
      groups[d.company].push(d)
    })
    return groups
  }, [filtered])

  function toggleReveal(id: string) {
    setRevealed((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  async function copyText(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(id)
      setTimeout(() => setCopied(null), 2000)
    } catch {
      // fallback: just show copied state
      setCopied(id)
      setTimeout(() => setCopied(null), 2000)
    }
  }

  function addDevice() {
    if (!newDev.deviceName || !newDev.username || !newDev.password) return
    const device: DeviceCredential = {
      id: `dev-${Date.now()}`,
      companyId: newDev.companyId || "c1",
      company: newDev.company || "Unknown",
      deviceName: newDev.deviceName,
      deviceType: newDev.deviceType,
      ipAddress: newDev.ipAddress || undefined,
      managementUrl: newDev.managementUrl || undefined,
      username: newDev.username,
      password: newDev.password,
      os: newDev.os || undefined,
      model: newDev.model || undefined,
      notes: newDev.notes || undefined,
      lastUpdated: new Date().toISOString().slice(0, 10),
      createdBy: user.name,
    }
    setDevices((prev) => [device, ...prev])
    setShowAdd(false)
    setNewDev({ company: "", companyId: "", deviceName: "", deviceType: "server", ipAddress: "", managementUrl: "", username: "", password: "", os: "", model: "", notes: "" })
  }

  const companies = Array.from(new Set(devices.map((d) => d.company))).sort()
  const types = Array.from(new Set(devices.map((d) => d.deviceType))).sort()

  return (
    <div className="flex h-full overflow-hidden">
      {/* ── Main list ── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-3 px-4 sm:px-6 py-4 border-b border-slate-200 bg-white shrink-0">
          <div className="relative flex-1 min-w-[160px]">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Search devices, IPs, users…"
              className="w-full pl-8 pr-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20" />
          </div>

          <select value={filterCompany} onChange={(e) => setFilterCompany(e.target.value)}
            className="px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 bg-white text-slate-700">
            <option value="all">All companies</option>
            {companies.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>

          <select value={filterType} onChange={(e) => setFilterType(e.target.value)}
            className="px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 bg-white text-slate-700 capitalize">
            <option value="all">All types</option>
            {types.map((t) => <option key={t} value={t} className="capitalize">{t}</option>)}
          </select>

          <button onClick={() => setShowAdd(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors">
            <Plus className="w-4 h-4" /> Add Device
          </button>
        </div>

        {/* Device groups */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {Object.keys(byCompany).length === 0 ? (
            <div className="text-center py-16">
              <Lock className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-400">No devices found</p>
            </div>
          ) : Object.entries(byCompany).map(([company, devs]) => (
            <div key={company}>
              <div className="flex items-center gap-2 mb-3">
                <Building2 className="w-4 h-4 text-slate-400" />
                <h3 className="font-semibold text-slate-900 text-sm">{company}</h3>
                <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">{devs.length}</span>
              </div>
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
                {devs.map((dev) => {
                  const Icon = DEVICE_ICONS[dev.deviceType]
                  const isRevealed = revealed.has(dev.id)
                  return (
                    <div key={dev.id}
                      className={`bg-white rounded-2xl border p-4 hover:shadow-md transition-all cursor-pointer ${
                        selected?.id === dev.id ? "border-blue-400 shadow-md shadow-blue-50" : "border-slate-200 hover:border-slate-300"
                      }`}
                      onClick={() => setSelected(dev === selected ? null : dev)}
                    >
                      {/* Header */}
                      <div className="flex items-start gap-3 mb-3">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${DEVICE_COLORS[dev.deviceType]}`}>
                          <Icon className="w-4.5 h-4.5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-slate-900 text-sm truncate">{dev.deviceName}</p>
                          <p className="text-[10px] text-slate-500 capitalize">{dev.deviceType}{dev.model ? ` · ${dev.model}` : ""}</p>
                        </div>
                      </div>

                      {/* IP & OS */}
                      {(dev.ipAddress || dev.os) && (
                        <div className="flex flex-wrap gap-2 mb-3">
                          {dev.ipAddress && (
                            <span className="flex items-center gap-1 text-[10px] text-slate-500 bg-slate-100 px-2 py-1 rounded-lg font-mono">
                              <Globe className="w-2.5 h-2.5" />{dev.ipAddress}
                            </span>
                          )}
                          {dev.os && (
                            <span className="text-[10px] text-slate-500 bg-slate-100 px-2 py-1 rounded-lg">
                              {dev.os}
                            </span>
                          )}
                        </div>
                      )}

                      {/* Credentials */}
                      <div className="space-y-1.5">
                        {/* Username */}
                        <div className="flex items-center gap-2 bg-slate-50 rounded-lg px-3 py-1.5">
                          <span className="text-[10px] text-slate-400 w-16 shrink-0">Username</span>
                          <span className="text-xs font-mono text-slate-700 flex-1 truncate">{dev.username}</span>
                          <button
                            onClick={(e) => { e.stopPropagation(); copyText(`${dev.id}-user`, dev.username) }}
                            className="p-1 text-slate-400 hover:text-blue-600 transition-colors">
                            {copied === `${dev.id}-user` ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                          </button>
                        </div>
                        {/* Password */}
                        <div className="flex items-center gap-2 bg-slate-50 rounded-lg px-3 py-1.5">
                          <span className="text-[10px] text-slate-400 w-16 shrink-0">Password</span>
                          <span className="text-xs font-mono text-slate-700 flex-1 truncate">
                            {isRevealed ? dev.password : "••••••••••••"}
                          </span>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={(e) => { e.stopPropagation(); toggleReveal(dev.id) }}
                              className="p-1 text-slate-400 hover:text-slate-700 transition-colors">
                              {isRevealed ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                            </button>
                            <button
                              onClick={(e) => { e.stopPropagation(); copyText(`${dev.id}-pass`, dev.password) }}
                              className="p-1 text-slate-400 hover:text-blue-600 transition-colors">
                              {copied === `${dev.id}-pass` ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
                        <span className="text-[10px] text-slate-400">Updated {dev.lastUpdated}</span>
                        <div className="flex gap-1">
                          {dev.managementUrl && (
                            <a href={dev.managementUrl} target="_blank" rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                              title="Open management console">
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                          <button
                            onClick={(e) => { e.stopPropagation(); setSelected(dev === selected ? null : dev) }}
                            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                            title="View details">
                            <Info className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Detail side panel ── */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 35 }}
            className="fixed right-0 top-0 bottom-0 w-full sm:w-80 z-40 bg-white border-l border-slate-200 shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-4 border-b border-slate-200 shrink-0">
              <button onClick={() => setSelected(null)}
                className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors">
                <X className="w-4 h-4" />
              </button>
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${DEVICE_COLORS[selected.deviceType]}`}>
                {(() => { const Icon = DEVICE_ICONS[selected.deviceType]; return <Icon className="w-4 h-4" /> })()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-900 text-sm truncate">{selected.deviceName}</p>
                <p className="text-[10px] text-slate-500">{selected.company}</p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {/* All credential fields */}
              {[
                { label: "IP Address",    value: selected.ipAddress,      id: "ip",   mono: true  },
                { label: "Username",      value: selected.username,       id: "user", mono: true  },
                { label: "Password",      value: selected.password,       id: "pass", mono: true, secret: true },
                { label: "OS",            value: selected.os,             id: "os",   mono: false },
                { label: "Model",         value: selected.model,          id: "model",mono: false },
                { label: "Mgmt URL",      value: selected.managementUrl,  id: "url",  mono: true  },
              ].filter((f) => f.value).map((field) => {
                const isRevealed = revealed.has(`detail-${field.id}`)
                return (
                  <div key={field.id}>
                    <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">{field.label}</p>
                    <div className="flex items-center gap-2 bg-slate-50 rounded-xl px-3 py-2.5">
                      <span className={`flex-1 text-sm text-slate-700 truncate ${field.mono ? "font-mono" : ""}`}>
                        {field.secret && !isRevealed ? "••••••••••••••" : field.value}
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        {field.secret && (
                          <button onClick={() => toggleReveal(`detail-${field.id}`)}
                            className="p-1 text-slate-400 hover:text-slate-700 transition-colors">
                            {isRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          </button>
                        )}
                        <button onClick={() => copyText(`detail-${field.id}`, field.value!)}
                          className="p-1 text-slate-400 hover:text-blue-600 transition-colors">
                          {copied === `detail-${field.id}` ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}

              {selected.notes && (
                <div>
                  <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Notes</p>
                  <p className="text-sm text-slate-700 bg-slate-50 rounded-xl px-3 py-2.5 leading-relaxed">
                    {selected.notes}
                  </p>
                </div>
              )}

              {selected.tags && selected.tags.length > 0 && (
                <div>
                  <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Tags</p>
                  <div className="flex flex-wrap gap-1.5">
                    {selected.tags.map((tag) => (
                      <span key={tag} className="text-[10px] font-medium px-2 py-1 bg-slate-100 text-slate-600 rounded-full">{tag}</span>
                    ))}
                  </div>
                </div>
              )}

              <div className="text-[10px] text-slate-400 pt-2 border-t border-slate-100">
                Added by {selected.createdBy} · Last updated {selected.lastUpdated}
              </div>

              {selected.managementUrl && (
                <a href={selected.managementUrl} target="_blank" rel="noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors">
                  <ExternalLink className="w-4 h-4" /> Open Management Console
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Add Device modal ── */}
      <AnimatePresence>
        {showAdd && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.target === e.currentTarget && setShowAdd(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 10 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 10 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 overflow-y-auto max-h-[90vh]"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-slate-900">Add Device</h3>
                <button onClick={() => setShowAdd(false)} className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-slate-500 mb-1 block">Company *</label>
                    <select value={newDev.companyId}
                      onChange={(e) => {
                        const c = COMPANIES.find((x) => x.id === e.target.value)
                        setNewDev((d) => ({ ...d, companyId: e.target.value, company: c?.company ?? "" }))
                      }}
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 bg-white">
                      <option value="">Select…</option>
                      {COMPANIES.map((c) => <option key={c.id} value={c.id}>{c.company}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-slate-500 mb-1 block">Type *</label>
                    <select value={newDev.deviceType}
                      onChange={(e) => setNewDev((d) => ({ ...d, deviceType: e.target.value as DeviceCredential["deviceType"] }))}
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 bg-white capitalize">
                      {(Object.keys(DEVICE_ICONS) as DeviceCredential["deviceType"][]).map((t) => (
                        <option key={t} value={t} className="capitalize">{t}</option>
                      ))}
                    </select>
                  </div>
                </div>
                {[
                  { key: "deviceName",     label: "Device Name *", placeholder: "e.g. DELL-R760-TCH-01" },
                  { key: "ipAddress",      label: "IP Address",    placeholder: "e.g. 10.0.5.20" },
                  { key: "managementUrl",  label: "Management URL",placeholder: "https://…" },
                  { key: "username",       label: "Username *",    placeholder: "e.g. admin" },
                  { key: "password",       label: "Password *",    placeholder: "••••••••", type: "password" },
                  { key: "os",             label: "Operating System", placeholder: "e.g. Ubuntu 22.04" },
                  { key: "model",          label: "Model",         placeholder: "e.g. Dell PowerEdge R760" },
                ].map((field) => (
                  <div key={field.key}>
                    <label className="text-xs text-slate-500 mb-1 block">{field.label}</label>
                    <input
                      type={field.type ?? "text"}
                      value={(newDev as Record<string, string>)[field.key]}
                      onChange={(e) => setNewDev((d) => ({ ...d, [field.key]: e.target.value }))}
                      placeholder={field.placeholder}
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20"
                    />
                  </div>
                ))}
                <div>
                  <label className="text-xs text-slate-500 mb-1 block">Notes</label>
                  <textarea value={newDev.notes} onChange={(e) => setNewDev((d) => ({ ...d, notes: e.target.value }))}
                    placeholder="Any important notes about this device…"
                    rows={2}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl resize-none focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20" />
                </div>
              </div>
              <div className="flex gap-3 mt-5">
                <button onClick={() => setShowAdd(false)}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-sm font-medium transition-colors">
                  Cancel
                </button>
                <button onClick={addDevice}
                  disabled={!newDev.deviceName || !newDev.username || !newDev.password}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold transition-colors">
                  Add Device
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
