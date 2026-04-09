"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Shield, Eye, EyeOff, LogIn, User, Lock, ChevronRight } from "lucide-react"
import { login } from "@/lib/auth"

const DEMO_ROLES = [
  { label: "Customer",  email: "customer@esa.com", color: "from-blue-500 to-blue-700",   desc: "Request quotes & view offers" },
  { label: "Manager",   email: "manager@esa.com",  color: "from-violet-500 to-violet-700", desc: "Manage products & inventory" },
  { label: "Admin",     email: "admin@esa.com",    color: "from-rose-500 to-rose-700",   desc: "Full access & payments"      },
]

export default function LoginPage() {
  const router = useRouter()
  const [email,     setEmail]     = useState("")
  const [password,  setPassword]  = useState("")
  const [showPass,  setShowPass]  = useState(false)
  const [error,     setError]     = useState("")
  const [loading,   setLoading]   = useState(false)

  function fillDemo(demoEmail: string) {
    setEmail(demoEmail)
    setPassword("demo123")
    setError("")
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")
    await new Promise((r) => setTimeout(r, 600))   // simulate network
    const user = login(email, password)
    setLoading(false)
    if (!user) { setError("Invalid email or password."); return }
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4"
      style={{ background: "linear-gradient(135deg,#0f172a 0%,#1e293b 60%,#0f1e3a 100%)" }}>

      {/* Background grid */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: "repeating-linear-gradient(90deg,rgba(255,255,255,0.02) 0,transparent 1px,transparent 60px,rgba(255,255,255,0.02) 61px),repeating-linear-gradient(0deg,rgba(255,255,255,0.02) 0,transparent 1px,transparent 60px,rgba(255,255,255,0.02) 61px)" }} />

      <div className="relative z-10 w-full max-w-4xl grid md:grid-cols-2 gap-0 rounded-2xl overflow-hidden shadow-2xl"
        style={{ boxShadow: "0 40px 80px rgba(0,0,0,0.5)" }}>

        {/* ── Left panel ── */}
        <div className="hidden md:flex flex-col justify-between p-10"
          style={{ background: "linear-gradient(160deg,#1e3a5f,#0f172a)" }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-white font-bold text-lg leading-none">ESA Technology</p>
              <p className="text-slate-400 text-[10px] font-mono uppercase tracking-widest">Enterprise Portal</p>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-white leading-tight mb-3">
              Your hardware.<br />Your dashboard.
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Manage quotes, track orders, configure servers and monitor your full enterprise infrastructure estate.
            </p>
          </div>

          {/* Role cards */}
          <div className="space-y-2">
            <p className="text-slate-500 text-xs font-mono uppercase tracking-widest mb-3">Demo accounts</p>
            {DEMO_ROLES.map((r) => (
              <button key={r.email} onClick={() => fillDemo(r.email)}
                className="w-full flex items-center gap-3 p-3 rounded-xl border border-slate-700 hover:border-slate-500 transition-all group text-left"
                style={{ background: "rgba(255,255,255,0.03)" }}>
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${r.color} flex items-center justify-center shrink-0`}>
                  <User className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white leading-none">{r.label}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{r.desc}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-slate-400 transition-colors" />
              </button>
            ))}
            <p className="text-slate-600 text-[10px] mt-2">All demo passwords: <span className="font-mono text-slate-400">demo123</span></p>
          </div>
        </div>

        {/* ── Right panel — form ── */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white flex flex-col justify-center p-10"
        >
          {/* Mobile logo */}
          <div className="flex md:hidden items-center gap-3 mb-8">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-slate-900">ESA Technology</span>
          </div>

          <h1 className="text-2xl font-bold text-slate-900 mb-1">Sign in</h1>
          <p className="text-slate-500 text-sm mb-8">Access your enterprise portal</p>

          {/* Mobile demo badges */}
          <div className="flex md:hidden gap-2 mb-6 flex-wrap">
            {DEMO_ROLES.map((r) => (
              <button key={r.email} onClick={() => fillDemo(r.email)}
                className="text-xs px-3 py-1.5 rounded-full border border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-600 transition-colors">
                {r.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Email address</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
                  placeholder="you@company.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none text-sm text-slate-900 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type={showPass ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} required
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none text-sm text-slate-900 transition-all"
                />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                className="text-sm text-rose-600 bg-rose-50 border border-rose-100 rounded-xl px-3 py-2">
                {error}
              </motion.p>
            )}

            <motion.button
              type="submit" whileTap={{ scale: 0.98 }} disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-white text-sm transition-all disabled:opacity-60"
              style={{ background: "linear-gradient(135deg,#1d4ed8,#2563eb)", boxShadow: "0 4px 16px rgba(37,99,235,0.3)" }}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  Signing in…
                </span>
              ) : (
                <><LogIn className="w-4 h-4" /> Sign in</>
              )}
            </motion.button>
          </form>

          <p className="text-center text-xs text-slate-400 mt-6">
            <a href="/" className="hover:text-slate-600 transition-colors">← Back to ESA Technology</a>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
