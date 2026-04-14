"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Mail, MailOpen, Send, FileText, Trash2, Star,
  Paperclip, Reply, Forward, ChevronLeft,
  Search, Inbox, Tag, RefreshCw, X, Plus,
} from "lucide-react"
import { type AuthUser } from "@/lib/auth"
import { MOCK_EMAILS, type EmailMessage } from "@/lib/mock-data"

type Folder = "inbox" | "sent" | "drafts" | "trash"

const FOLDER_ICONS: Record<Folder, React.ElementType> = {
  inbox: Inbox, sent: Send, drafts: FileText, trash: Trash2,
}
const FOLDER_LABELS: Record<Folder, string> = {
  inbox: "Inbox", sent: "Sent", drafts: "Drafts", trash: "Trash",
}

const LABEL_COLORS: Record<string, string> = {
  payment:  "bg-emerald-100 text-emerald-700",
  quote:    "bg-blue-100 text-blue-700",
  delivery: "bg-violet-100 text-violet-700",
  rfq:      "bg-amber-100 text-amber-700",
  supplier: "bg-slate-100 text-slate-600",
}

function formatDate(iso: string) {
  const d = new Date(iso)
  const now = new Date()
  const isToday = d.toDateString() === now.toDateString()
  if (isToday) return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  return d.toLocaleDateString([], { day: "2-digit", month: "short" })
}

interface Props { user: AuthUser }

export function InboxView({ user }: Props) {
  const [emails, setEmails]     = useState<EmailMessage[]>(MOCK_EMAILS)
  const [folder, setFolder]     = useState<Folder>("inbox")
  const [selected, setSelected] = useState<EmailMessage | null>(null)
  const [search, setSearch]     = useState("")
  const [composing, setComposing] = useState(false)
  const [composeData, setComposeData] = useState({ to: "", subject: "", body: "" })
  const [showPanel, setShowPanel] = useState(false)

  const folderEmails = useMemo(() =>
    emails
      .filter((e) => e.folder === folder)
      .filter((e) =>
        !search ||
        e.subject.toLowerCase().includes(search.toLowerCase()) ||
        e.fromName.toLowerCase().includes(search.toLowerCase()) ||
        e.preview.toLowerCase().includes(search.toLowerCase())
      )
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
  [emails, folder, search])

  const unreadCount = emails.filter((e) => e.folder === "inbox" && !e.read).length

  function openEmail(email: EmailMessage) {
    setSelected(email)
    setShowPanel(true)
    setEmails((prev) =>
      prev.map((e) => (e.id === email.id ? { ...e, read: true } : e))
    )
  }

  function toggleStar(id: string) {
    setEmails((prev) =>
      prev.map((e) => (e.id === id ? { ...e, starred: !e.starred } : e))
    )
  }

  function trashEmail(id: string) {
    setEmails((prev) =>
      prev.map((e) => (e.id === id ? { ...e, folder: "trash" as Folder } : e))
    )
    if (selected?.id === id) { setSelected(null); setShowPanel(false) }
  }

  function sendCompose() {
    if (!composeData.to || !composeData.subject) return
    const newEmail: EmailMessage = {
      id: `email-new-${Date.now()}`,
      folder: "sent",
      read: true, starred: false,
      from: user.email, fromName: user.name,
      to: composeData.to,
      subject: composeData.subject,
      preview: composeData.body.slice(0, 80),
      body: composeData.body,
      date: new Date().toISOString(),
    }
    setEmails((prev) => [newEmail, ...prev])
    setComposing(false)
    setComposeData({ to: "", subject: "", body: "" })
  }

  return (
    <div className="flex h-full overflow-hidden bg-white">
      {/* ── Folder sidebar ── */}
      <div className="hidden sm:flex flex-col w-48 shrink-0 border-r border-slate-200 bg-slate-50 p-3">
        <button
          onClick={() => setComposing(true)}
          className="flex items-center justify-center gap-2 w-full px-4 py-2.5 mb-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
        >
          <Plus className="w-4 h-4" /> Compose
        </button>

        <div className="space-y-0.5">
          {(["inbox", "sent", "drafts", "trash"] as Folder[]).map((f) => {
            const Icon = FOLDER_ICONS[f]
            const count = f === "inbox" ? unreadCount : 0
            return (
              <button key={f} onClick={() => { setFolder(f); setSelected(null); setShowPanel(false) }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  folder === f ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-200"
                }`}>
                <Icon className="w-4 h-4 shrink-0" />
                <span className="flex-1 text-left">{FOLDER_LABELS[f]}</span>
                {count > 0 && (
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                    folder === f ? "bg-white/20 text-white" : "bg-blue-100 text-blue-700"
                  }`}>{count}</span>
                )}
              </button>
            )
          })}
        </div>

        <div className="mt-6">
          <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider px-3 mb-2">Labels</p>
          {Object.entries(LABEL_COLORS).map(([label, cls]) => (
            <button key={label}
              onClick={() => setSearch(label)}
              className="w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs text-slate-600 hover:bg-slate-200 transition-colors capitalize">
              <span className={`w-2 h-2 rounded-full ${cls.split(" ")[0]}`} />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Email list ── */}
      <div className={`flex flex-col border-r border-slate-200 ${showPanel && selected ? "hidden lg:flex lg:w-72" : "flex-1 lg:w-80 lg:flex-none"}`}>
        {/* List header */}
        <div className="p-3 border-b border-slate-200 space-y-2">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-slate-900 text-sm">{FOLDER_LABELS[folder]}
              {unreadCount > 0 && folder === "inbox" && (
                <span className="ml-2 text-[10px] bg-blue-100 text-blue-700 font-bold px-1.5 py-0.5 rounded-full">{unreadCount}</span>
              )}
            </h2>
            <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search emails…"
              className="w-full pl-8 pr-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20"
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {/* Email rows */}
        <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
          {folderEmails.length === 0 ? (
            <div className="p-8 text-center">
              <Mail className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <p className="text-sm text-slate-400">No emails here</p>
            </div>
          ) : folderEmails.map((email) => (
            <button key={email.id}
              onDoubleClick={() => openEmail(email)}
              onClick={() => openEmail(email)}
              className={`w-full text-left px-4 py-3.5 hover:bg-slate-50 transition-colors border-l-2 ${
                selected?.id === email.id ? "border-blue-500 bg-blue-50/50" : "border-transparent"
              } ${!email.read ? "bg-white" : "bg-slate-50/30"}`}>
              <div className="flex items-start gap-2.5">
                <div className="flex flex-col items-center gap-1.5 mt-0.5">
                  {!email.read
                    ? <div className="w-2 h-2 rounded-full bg-blue-500 shrink-0" />
                    : <div className="w-2 h-2 shrink-0" />
                  }
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleStar(email.id) }}
                    className="text-slate-300 hover:text-amber-400 transition-colors">
                    {email.starred
                      ? <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      : <Star className="w-3 h-3" />
                    }
                  </button>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <span className={`text-xs truncate ${!email.read ? "font-bold text-slate-900" : "font-medium text-slate-700"}`}>
                      {folder === "sent" || folder === "drafts" ? `To: ${email.toName ?? email.to}` : email.fromName}
                    </span>
                    <span className="text-[10px] text-slate-400 shrink-0">{formatDate(email.date)}</span>
                  </div>
                  <p className={`text-xs mb-1 truncate ${!email.read ? "font-semibold text-slate-800" : "text-slate-600"}`}>
                    {email.subject}
                  </p>
                  <p className="text-[10px] text-slate-400 leading-relaxed line-clamp-1">{email.preview}</p>
                  {email.labels && email.labels.length > 0 && (
                    <div className="flex gap-1 mt-1.5 flex-wrap">
                      {email.labels.map((l) => (
                        <span key={l} className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full capitalize ${LABEL_COLORS[l] ?? "bg-slate-100 text-slate-600"}`}>
                          {l}
                        </span>
                      ))}
                      {email.attachments && email.attachments.length > 0 && (
                        <span className="text-[9px] text-slate-400 flex items-center gap-0.5">
                          <Paperclip className="w-2.5 h-2.5" />{email.attachments.length}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Mobile compose button */}
        <div className="sm:hidden p-3 border-t border-slate-200">
          <button onClick={() => setComposing(true)}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold">
            <Plus className="w-4 h-4" /> Compose
          </button>
        </div>
      </div>

      {/* ── Reading pane ── */}
      <AnimatePresence>
        {selected && showPanel && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.15 }}
            className="flex-1 flex flex-col overflow-hidden"
          >
            {/* Reading header */}
            <div className="flex items-center gap-3 px-5 py-3.5 border-b border-slate-200 bg-white shrink-0">
              <button onClick={() => { setSelected(null); setShowPanel(false) }}
                className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg lg:hidden transition-colors">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-slate-900 text-sm truncate">{selected.subject}</h3>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button onClick={() => toggleStar(selected.id)}
                  className="p-2 text-slate-400 hover:text-amber-500 hover:bg-amber-50 rounded-lg transition-colors">
                  {selected.starred
                    ? <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    : <Star className="w-4 h-4" />
                  }
                </button>
                <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                  <Reply className="w-4 h-4" />
                </button>
                <button className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors">
                  <Forward className="w-4 h-4" />
                </button>
                <button onClick={() => trashEmail(selected.id)}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Email meta */}
            <div className="px-5 py-4 border-b border-slate-100 bg-white shrink-0">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-linear-to-br from-blue-500 to-blue-700 flex items-center justify-center text-sm font-bold text-white shrink-0">
                  {selected.fromName.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-slate-900 text-sm">{selected.fromName}</p>
                      <p className="text-xs text-slate-500">{selected.from}</p>
                    </div>
                    <p className="text-xs text-slate-400 shrink-0 mt-0.5">
                      {new Date(selected.date).toLocaleString([], { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">To: {selected.toName ?? selected.to}</p>
                </div>
              </div>

              {/* Labels & attachments */}
              <div className="flex flex-wrap gap-2 mt-3">
                {selected.labels?.map((l) => (
                  <span key={l} className={`text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize ${LABEL_COLORS[l] ?? "bg-slate-100 text-slate-600"}`}>
                    <Tag className="w-2.5 h-2.5 inline mr-0.5" />{l}
                  </span>
                ))}
                {selected.attachments?.map((att) => (
                  <button key={att.name}
                    className="flex items-center gap-1.5 text-[10px] text-slate-600 bg-slate-100 hover:bg-slate-200 px-2 py-0.5 rounded-full transition-colors">
                    <Paperclip className="w-2.5 h-2.5" />
                    {att.name} <span className="text-slate-400">({att.size})</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5">
              <div className="max-w-2xl">
                <pre className="font-sans text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                  {selected.body}
                </pre>
              </div>
            </div>

            {/* Quick reply */}
            <div className="border-t border-slate-200 p-4 bg-white shrink-0">
              <div className="flex gap-3">
                <div className="flex-1 border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-400 bg-slate-50 cursor-pointer hover:bg-white hover:border-blue-400 transition-colors"
                  onClick={() => { setComposeData({ to: selected.from, subject: `RE: ${selected.subject}`, body: "" }); setComposing(true) }}>
                  Reply to {selected.fromName}…
                </div>
                <button onClick={() => { setComposeData({ to: selected.from, subject: `RE: ${selected.subject}`, body: "" }); setComposing(true) }}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors">
                  <Reply className="w-4 h-4" /> Reply
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!selected && (
        <div className="hidden lg:flex flex-1 items-center justify-center bg-slate-50">
          <div className="text-center">
            <MailOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-400 text-sm">Select an email to read</p>
          </div>
        </div>
      )}

      {/* ── Compose modal ── */}
      <AnimatePresence>
        {composing && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="fixed bottom-4 right-4 z-50 w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-3 bg-slate-900 text-white">
              <span className="text-sm font-semibold">New Message</span>
              <button onClick={() => setComposing(false)} className="p-1 hover:bg-white/10 rounded-lg transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 space-y-3">
              <input
                value={composeData.to}
                onChange={(e) => setComposeData((d) => ({ ...d, to: e.target.value }))}
                placeholder="To"
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20"
              />
              <input
                value={composeData.subject}
                onChange={(e) => setComposeData((d) => ({ ...d, subject: e.target.value }))}
                placeholder="Subject"
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20"
              />
              <textarea
                value={composeData.body}
                onChange={(e) => setComposeData((d) => ({ ...d, body: e.target.value }))}
                placeholder="Write your message…"
                rows={6}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl resize-none focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20"
              />
              <div className="flex items-center justify-between">
                <button className="text-slate-400 hover:text-slate-600 p-1.5 hover:bg-slate-100 rounded-lg transition-colors">
                  <Paperclip className="w-4 h-4" />
                </button>
                <button onClick={sendCompose}
                  className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors">
                  <Send className="w-3.5 h-3.5" /> Send
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
