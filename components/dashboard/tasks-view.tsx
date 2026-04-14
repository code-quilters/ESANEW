"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Plus, X, Search, ChevronRight, Flag, Clock, User,
  Building2, Tag, MessageSquare, Link2, Send,
  LayoutGrid, List, AlertCircle, CheckCircle2,
  ArrowUpCircle, Circle, RotateCcw,
} from "lucide-react"
import { type AuthUser } from "@/lib/auth"
import { MOCK_TASKS, MOCK_REQUESTS, MOCK_INVOICES, type Task, type TaskComment } from "@/lib/mock-data"

// ── Constants ────────────────────────────────────────────────────────────────

type Status = Task["status"]
type Priority = Task["priority"]

const STATUSES: { id: Status; label: string; icon: React.ElementType; color: string; bg: string }[] = [
  { id: "open",        label: "Open",        icon: Circle,        color: "text-slate-500",  bg: "bg-slate-100"   },
  { id: "in-progress", label: "In Progress", icon: RotateCcw,     color: "text-blue-600",   bg: "bg-blue-100"    },
  { id: "review",      label: "In Review",   icon: ArrowUpCircle, color: "text-violet-600", bg: "bg-violet-100"  },
  { id: "closed",      label: "Closed",      icon: CheckCircle2,  color: "text-emerald-600",bg: "bg-emerald-100" },
]

const PRIORITY_STYLES: Record<Priority, { label: string; color: string; dot: string }> = {
  low:      { label: "Low",      color: "text-slate-500 bg-slate-100",   dot: "bg-slate-400"   },
  medium:   { label: "Medium",   color: "text-blue-600 bg-blue-100",     dot: "bg-blue-500"    },
  high:     { label: "High",     color: "text-amber-700 bg-amber-100",   dot: "bg-amber-500"   },
  critical: { label: "Critical", color: "text-rose-700 bg-rose-100",     dot: "bg-rose-500"    },
}

const TYPE_STYLES: Record<Task["type"], string> = {
  quote:    "bg-blue-50 text-blue-700 border border-blue-200",
  support:  "bg-violet-50 text-violet-700 border border-violet-200",
  delivery: "bg-amber-50 text-amber-700 border border-amber-200",
  billing:  "bg-rose-50 text-rose-700 border border-rose-200",
  general:  "bg-slate-50 text-slate-600 border border-slate-200",
}

function dueBadge(dueDate?: string) {
  if (!dueDate) return null
  const due = new Date(dueDate)
  const now = new Date()
  const diff = Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
  if (diff < 0)  return { label: `${Math.abs(diff)}d overdue`, cls: "text-rose-600 bg-rose-50" }
  if (diff === 0) return { label: "Due today",   cls: "text-amber-700 bg-amber-50" }
  if (diff <= 3)  return { label: `${diff}d left`, cls: "text-amber-600 bg-amber-50" }
  return { label: `${diff}d`, cls: "text-slate-500 bg-slate-100" }
}

interface Props { user: AuthUser }

export function TasksView({ user }: Props) {
  const [tasks,     setTasks]     = useState<Task[]>(MOCK_TASKS)
  const [selected,  setSelected]  = useState<Task | null>(null)
  const [viewMode,  setViewMode]  = useState<"board" | "list">("board")
  const [search,    setSearch]    = useState("")
  const [filterPriority, setFilterPriority] = useState<Priority | "all">("all")
  const [newComment, setNewComment] = useState("")
  const [showNewTask, setShowNewTask] = useState(false)
  const [newTask, setNewTask] = useState({ title: "", description: "", priority: "medium" as Priority, type: "general" as Task["type"], dueDate: "" })

  const filteredTasks = useMemo(() =>
    tasks.filter((t) => {
      const matchSearch = !search ||
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        (t.company ?? "").toLowerCase().includes(search.toLowerCase()) ||
        (t.assigneeName ?? "").toLowerCase().includes(search.toLowerCase())
      const matchPriority = filterPriority === "all" || t.priority === filterPriority
      return matchSearch && matchPriority
    }),
  [tasks, search, filterPriority])

  function openTask(task: Task) {
    setSelected(task)
  }

  function updateStatus(id: string, status: Status) {
    setTasks((prev) => prev.map((t) => t.id === id ? { ...t, status, updatedAt: new Date().toISOString() } : t))
    if (selected?.id === id) setSelected((prev) => prev ? { ...prev, status } : null)
  }

  function addComment() {
    if (!newComment.trim() || !selected) return
    const comment: TaskComment = {
      id: `c-${Date.now()}`,
      authorId: user.id,
      authorName: user.name,
      authorRole: user.role,
      body: newComment.trim(),
      createdAt: new Date().toISOString(),
    }
    setTasks((prev) =>
      prev.map((t) => t.id === selected.id
        ? { ...t, comments: [...(t.comments ?? []), comment], updatedAt: new Date().toISOString() }
        : t
      )
    )
    setSelected((prev) => prev ? { ...prev, comments: [...(prev.comments ?? []), comment] } : null)
    setNewComment("")
  }

  function createTask() {
    if (!newTask.title) return
    const task: Task = {
      id: `task-${Date.now()}`,
      title: newTask.title,
      description: newTask.description,
      status: "open",
      priority: newTask.priority,
      type: newTask.type,
      assigneeId: user.id,
      assigneeName: user.name,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      dueDate: newTask.dueDate || undefined,
      comments: [],
    }
    setTasks((prev) => [task, ...prev])
    setShowNewTask(false)
    setNewTask({ title: "", description: "", priority: "medium", type: "general", dueDate: "" })
  }

  const tasksByStatus = (status: Status) => filteredTasks.filter((t) => t.status === status)

  return (
    <div className="flex h-full overflow-hidden">
      {/* ── Main content ── */}
      <div className={`flex flex-col flex-1 overflow-hidden transition-all ${selected ? "lg:mr-0" : ""}`}>
        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-3 px-4 sm:px-6 py-4 border-b border-slate-200 bg-white shrink-0">
          <div className="relative flex-1 min-w-[160px]">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks…"
              className="w-full pl-8 pr-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20" />
          </div>

          <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value as Priority | "all")}
            className="px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 bg-white text-slate-700">
            <option value="all">All priorities</option>
            {(Object.keys(PRIORITY_STYLES) as Priority[]).map((p) => (
              <option key={p} value={p}>{PRIORITY_STYLES[p].label}</option>
            ))}
          </select>

          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            <button onClick={() => setViewMode("board")}
              className={`p-1.5 rounded-lg transition-colors ${viewMode === "board" ? "bg-white shadow-sm text-slate-900" : "text-slate-400 hover:text-slate-700"}`}>
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button onClick={() => setViewMode("list")}
              className={`p-1.5 rounded-lg transition-colors ${viewMode === "list" ? "bg-white shadow-sm text-slate-900" : "text-slate-400 hover:text-slate-700"}`}>
              <List className="w-4 h-4" />
            </button>
          </div>

          <button onClick={() => setShowNewTask(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors">
            <Plus className="w-4 h-4" /> New Task
          </button>
        </div>

        {/* Board view */}
        {viewMode === "board" && (
          <div className="flex-1 overflow-x-auto overflow-y-hidden p-4 sm:p-6">
            <div className="flex gap-4 h-full min-w-max">
              {STATUSES.map((col) => {
                const colTasks = tasksByStatus(col.id)
                return (
                  <div key={col.id} className="flex flex-col w-72 shrink-0">
                    <div className="flex items-center gap-2 mb-3 px-1">
                      <col.icon className={`w-4 h-4 ${col.color}`} />
                      <span className="text-sm font-semibold text-slate-700">{col.label}</span>
                      <span className="ml-auto text-xs font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                        {colTasks.length}
                      </span>
                    </div>
                    <div className="flex-1 space-y-2.5 overflow-y-auto pr-1">
                      {colTasks.map((task) => (
                        <TaskCard
                          key={task.id}
                          task={task}
                          isSelected={selected?.id === task.id}
                          onClick={() => openTask(task)}
                        />
                      ))}
                      {colTasks.length === 0 && (
                        <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 text-center">
                          <p className="text-xs text-slate-400">No tasks</p>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* List view */}
        {viewMode === "list" && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50 text-left">
                    <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Title</th>
                    <th className="hidden sm:table-cell px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="hidden md:table-cell px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Priority</th>
                    <th className="hidden lg:table-cell px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Assignee</th>
                    <th className="hidden lg:table-cell px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Company</th>
                    <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Due</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredTasks.map((task) => {
                    const due = dueBadge(task.dueDate)
                    const status = STATUSES.find((s) => s.id === task.status)!
                    return (
                      <tr key={task.id}
                        className={`hover:bg-slate-50 cursor-pointer transition-colors ${selected?.id === task.id ? "bg-blue-50/50" : ""}`}
                        onClick={() => openTask(task)}
                        onDoubleClick={() => openTask(task)}>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <span className={`w-2 h-2 rounded-full shrink-0 ${PRIORITY_STYLES[task.priority].dot}`} />
                            <p className="font-medium text-slate-900 text-xs line-clamp-1">{task.title}</p>
                          </div>
                          <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-md capitalize ml-4 ${TYPE_STYLES[task.type]}`}>
                            {task.type}
                          </span>
                        </td>
                        <td className="hidden sm:table-cell px-4 py-3">
                          <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-full ${status.bg} ${status.color}`}>
                            <status.icon className="w-3 h-3" />
                            {status.label}
                          </span>
                        </td>
                        <td className="hidden md:table-cell px-4 py-3">
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${PRIORITY_STYLES[task.priority].color}`}>
                            {PRIORITY_STYLES[task.priority].label}
                          </span>
                        </td>
                        <td className="hidden lg:table-cell px-4 py-3 text-xs text-slate-600">{task.assigneeName ?? "—"}</td>
                        <td className="hidden lg:table-cell px-4 py-3 text-xs text-slate-500">{task.company ?? "—"}</td>
                        <td className="px-4 py-3">
                          {due && (
                            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${due.cls}`}>
                              {due.label}
                            </span>
                          )}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* ── Task detail slide-out panel ── */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="task-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 35 }}
            className="fixed right-0 top-0 bottom-0 w-full sm:w-[480px] z-40 flex flex-col bg-white border-l border-slate-200 shadow-2xl overflow-hidden"
          >
            {/* Panel header */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-200 shrink-0">
              <button onClick={() => setSelected(null)}
                className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors">
                <X className="w-4 h-4" />
              </button>
              <div className="flex-1 min-w-0">
                <span className="text-[10px] font-mono text-slate-400">{selected.id.toUpperCase()}</span>
              </div>
              <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full capitalize ${TYPE_STYLES[selected.type]}`}>
                {selected.type}
              </span>
            </div>

            <div className="flex-1 overflow-y-auto">
              <div className="p-5 space-y-5">
                {/* Title */}
                <h2 className="text-base font-bold text-slate-900 leading-snug">{selected.title}</h2>

                {/* Status & Priority row */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Status</p>
                    <div className="flex flex-wrap gap-1.5">
                      {STATUSES.map((s) => (
                        <button key={s.id}
                          onClick={() => updateStatus(selected.id, s.id)}
                          className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-xl border transition-all ${
                            selected.status === s.id
                              ? `${s.bg} ${s.color} border-current`
                              : "bg-white text-slate-500 border-slate-200 hover:bg-slate-50"
                          }`}>
                          <s.icon className="w-3 h-3" />
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Priority</p>
                    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-xl ${PRIORITY_STYLES[selected.priority].color}`}>
                      <Flag className="w-3 h-3" />
                      {PRIORITY_STYLES[selected.priority].label}
                    </span>
                  </div>
                </div>

                {/* Meta */}
                <div className="grid grid-cols-2 gap-3 text-xs">
                  {selected.assigneeName && (
                    <div className="bg-slate-50 rounded-xl p-3">
                      <p className="text-[10px] text-slate-400 uppercase font-semibold tracking-wider mb-1">Assignee</p>
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-lg bg-blue-600 flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                          {selected.assigneeName.charAt(0)}
                        </div>
                        <span className="font-medium text-slate-700">{selected.assigneeName}</span>
                      </div>
                    </div>
                  )}
                  {selected.company && (
                    <div className="bg-slate-50 rounded-xl p-3">
                      <p className="text-[10px] text-slate-400 uppercase font-semibold tracking-wider mb-1">Company</p>
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-slate-400" />
                        <span className="font-medium text-slate-700">{selected.company}</span>
                      </div>
                    </div>
                  )}
                  {selected.dueDate && (
                    <div className={`rounded-xl p-3 ${dueBadge(selected.dueDate)?.cls.includes("rose") ? "bg-rose-50" : dueBadge(selected.dueDate)?.cls.includes("amber") ? "bg-amber-50" : "bg-slate-50"}`}>
                      <p className="text-[10px] text-slate-400 uppercase font-semibold tracking-wider mb-1">Due Date</p>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-slate-400" />
                        <span className="font-medium text-slate-700">{selected.dueDate}</span>
                      </div>
                    </div>
                  )}
                  {selected.customerName && (
                    <div className="bg-slate-50 rounded-xl p-3">
                      <p className="text-[10px] text-slate-400 uppercase font-semibold tracking-wider mb-1">Customer</p>
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-slate-400" />
                        <span className="font-medium text-slate-700">{selected.customerName}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Tags */}
                {selected.tags && selected.tags.length > 0 && (
                  <div>
                    <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Tags</p>
                    <div className="flex flex-wrap gap-1.5">
                      {selected.tags.map((tag) => (
                        <span key={tag} className="flex items-center gap-1 text-[10px] font-medium px-2 py-1 bg-slate-100 text-slate-600 rounded-full">
                          <Tag className="w-2.5 h-2.5" />{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Description */}
                <div>
                  <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Description</p>
                  <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 rounded-xl px-4 py-3 whitespace-pre-wrap">
                    {selected.description}
                  </p>
                </div>

                {/* Linked resources */}
                {(selected.relatedRequestId || selected.relatedInvoiceId) && (
                  <div>
                    <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Linked</p>
                    <div className="space-y-2">
                      {selected.relatedRequestId && (() => {
                        const req = MOCK_REQUESTS.find((r) => r.id === selected.relatedRequestId)
                        return req ? (
                          <div className="flex items-center gap-2.5 bg-blue-50 border border-blue-200 rounded-xl px-3 py-2.5">
                            <Link2 className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-semibold text-blue-900">{req.productName} × {req.quantity}</p>
                              <p className="text-[10px] text-blue-600">{req.id.toUpperCase()} · {req.status}</p>
                            </div>
                            {req.quotedPrice && (
                              <span className="text-xs font-bold text-blue-700">${req.quotedPrice.toLocaleString()}</span>
                            )}
                          </div>
                        ) : null
                      })()}
                      {selected.relatedInvoiceId && (() => {
                        const inv = MOCK_INVOICES.find((i) => i.id === selected.relatedInvoiceId)
                        return inv ? (
                          <div className="flex items-center gap-2.5 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2.5">
                            <Link2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-semibold text-emerald-900">{inv.invoiceNumber}</p>
                              <p className="text-[10px] text-emerald-600">{inv.status} · Due {inv.dueDate}</p>
                            </div>
                            <span className="text-xs font-bold text-emerald-700">${inv.total.toLocaleString()}</span>
                          </div>
                        ) : null
                      })()}
                    </div>
                  </div>
                )}

                {/* Comments */}
                <div>
                  <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-3">
                    Comments <span className="text-slate-300">({selected.comments?.length ?? 0})</span>
                  </p>
                  <div className="space-y-3">
                    {(selected.comments ?? []).map((comment) => (
                      <div key={comment.id} className="flex items-start gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600 shrink-0">
                          {comment.authorName.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-semibold text-slate-800">{comment.authorName}</span>
                            <span className="text-[10px] text-slate-400">
                              {new Date(comment.createdAt).toLocaleDateString([], { day: "2-digit", month: "short" })}
                            </span>
                          </div>
                          <p className="text-sm text-slate-700 bg-slate-50 rounded-xl px-3 py-2 leading-relaxed">
                            {comment.body}
                          </p>
                        </div>
                      </div>
                    ))}
                    {(selected.comments ?? []).length === 0 && (
                      <p className="text-xs text-slate-400 text-center py-2">No comments yet</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Add comment */}
            <div className="border-t border-slate-200 p-4 bg-white shrink-0">
              <div className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center text-[10px] font-bold text-white shrink-0 mt-1">
                  {user.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter" && e.metaKey) addComment() }}
                    placeholder="Add a comment… (⌘+Enter to send)"
                    rows={2}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl resize-none focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20"
                  />
                  <div className="flex justify-end mt-2">
                    <button onClick={addComment} disabled={!newComment.trim()}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-semibold transition-colors">
                      <Send className="w-3.5 h-3.5" /> Comment
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── New Task modal ── */}
      <AnimatePresence>
        {showNewTask && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.target === e.currentTarget && setShowNewTask(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 10 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 10 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-slate-900">Create Task</h3>
                <button onClick={() => setShowNewTask(false)} className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-3">
                <input
                  value={newTask.title}
                  onChange={(e) => setNewTask((t) => ({ ...t, title: e.target.value }))}
                  placeholder="Task title *"
                  className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20"
                />
                <textarea
                  value={newTask.description}
                  onChange={(e) => setNewTask((t) => ({ ...t, description: e.target.value }))}
                  placeholder="Description"
                  rows={3}
                  className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl resize-none focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20"
                />
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-slate-500 mb-1 block">Priority</label>
                    <select value={newTask.priority} onChange={(e) => setNewTask((t) => ({ ...t, priority: e.target.value as Priority }))}
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 bg-white">
                      {(Object.keys(PRIORITY_STYLES) as Priority[]).map((p) => (
                        <option key={p} value={p}>{PRIORITY_STYLES[p].label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-slate-500 mb-1 block">Type</label>
                    <select value={newTask.type} onChange={(e) => setNewTask((t) => ({ ...t, type: e.target.value as Task["type"] }))}
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 bg-white capitalize">
                      {(["quote","support","delivery","billing","general"] as Task["type"][]).map((t) => (
                        <option key={t} value={t} className="capitalize">{t}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-xs text-slate-500 mb-1 block">Due Date</label>
                  <input type="date" value={newTask.dueDate} onChange={(e) => setNewTask((t) => ({ ...t, dueDate: e.target.value }))}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500" />
                </div>
              </div>
              <div className="flex gap-3 mt-5">
                <button onClick={() => setShowNewTask(false)}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-sm font-medium transition-colors">
                  Cancel
                </button>
                <button onClick={createTask} disabled={!newTask.title}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold transition-colors">
                  Create Task
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ── Task card for board view ──────────────────────────────────────────────────
function TaskCard({ task, isSelected, onClick }: { task: Task; isSelected: boolean; onClick: () => void }) {
  const due = dueBadge(task.dueDate)
  return (
    <motion.div
      layout
      onClick={onClick}
      onDoubleClick={onClick}
      className={`bg-white rounded-xl border p-3.5 cursor-pointer hover:shadow-md transition-all select-none ${
        isSelected ? "border-blue-400 shadow-md shadow-blue-100" : "border-slate-200 hover:border-slate-300"
      }`}
    >
      {/* Type + priority */}
      <div className="flex items-center gap-1.5 mb-2.5">
        <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded capitalize ${TYPE_STYLES[task.type]}`}>
          {task.type}
        </span>
        <span className={`ml-auto flex items-center gap-1 text-[9px] font-semibold px-1.5 py-0.5 rounded-full ${PRIORITY_STYLES[task.priority].color}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${PRIORITY_STYLES[task.priority].dot}`} />
          {PRIORITY_STYLES[task.priority].label}
        </span>
      </div>

      <p className="text-sm font-semibold text-slate-900 leading-snug mb-2 line-clamp-2">{task.title}</p>

      {task.company && (
        <div className="flex items-center gap-1.5 mb-2">
          <Building2 className="w-3 h-3 text-slate-400 shrink-0" />
          <span className="text-[10px] text-slate-500 truncate">{task.company}</span>
        </div>
      )}

      <div className="flex items-center gap-2 mt-2.5 pt-2.5 border-t border-slate-100">
        {task.assigneeName && (
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-5 rounded-md bg-slate-200 flex items-center justify-center text-[9px] font-bold text-slate-600">
              {task.assigneeName.charAt(0)}
            </div>
          </div>
        )}
        {(task.comments?.length ?? 0) > 0 && (
          <div className="flex items-center gap-1 text-[10px] text-slate-400">
            <MessageSquare className="w-3 h-3" />
            {task.comments!.length}
          </div>
        )}
        <div className="ml-auto flex items-center gap-1.5">
          {due && (
            <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full flex items-center gap-1 ${due.cls}`}>
              <Clock className="w-2.5 h-2.5" />{due.label}
            </span>
          )}
          <ChevronRight className="w-3 h-3 text-slate-300" />
        </div>
      </div>
    </motion.div>
  )
}
