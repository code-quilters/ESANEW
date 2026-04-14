"use client"

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  LayoutDashboard, ShoppingBag, Tag, FileText,
  Package, Users, CreditCard, BarChart3,
  LogOut, Shield, Menu, X, ChevronRight,
  Settings, Mail, CheckSquare, Lock,
} from "lucide-react"
import { getCurrentUser, logout, type AuthUser, type UserRole } from "@/lib/auth"

interface NavItem {
  label: string
  href: string
  icon: React.ElementType
  roles: UserRole[]
  badge?: string
}

const NAV_ITEMS: NavItem[] = [
  { label: "Overview",        href: "/dashboard",                   icon: LayoutDashboard, roles: ["customer","manager","admin"] },
  { label: "My Requests",     href: "/dashboard/requests",          icon: ShoppingBag,     roles: ["customer"] },
  { label: "My Offers",       href: "/dashboard/offers",            icon: Tag,             roles: ["customer"] },
  { label: "My Invoices",     href: "/dashboard/invoices",          icon: FileText,        roles: ["customer"] },
  { label: "Products",        href: "/dashboard/products",          icon: Package,         roles: ["manager","admin"] },
  { label: "Inventory",       href: "/dashboard/inventory",         icon: Settings,        roles: ["manager","admin"] },
  { label: "Price Requests",  href: "/dashboard/price-requests",    icon: ShoppingBag,     roles: ["manager","admin"] },
  { label: "Offers",          href: "/dashboard/manage-offers",     icon: Tag,             roles: ["manager","admin"] },
  { label: "Users",           href: "/dashboard/users",             icon: Users,           roles: ["admin"] },
  { label: "Invoices",        href: "/dashboard/all-invoices",      icon: FileText,        roles: ["admin"] },
  { label: "Payments",        href: "/dashboard/payments",          icon: CreditCard,      roles: ["admin"] },
  { label: "Analytics",       href: "/dashboard/analytics",         icon: BarChart3,       roles: ["admin"] },
  { label: "Inbox",           href: "/dashboard/inbox",             icon: Mail,            roles: ["manager","admin"] },
  { label: "Tasks",           href: "/dashboard/tasks",             icon: CheckSquare,     roles: ["manager","admin"] },
  { label: "Devices",         href: "/dashboard/devices",           icon: Lock,            roles: ["admin"] },
]

const ROLE_LABEL: Record<UserRole, string> = {
  customer: "Customer",
  manager:  "Manager",
  admin:    "Admin",
}
const ROLE_COLOR: Record<UserRole, string> = {
  customer: "bg-blue-100 text-blue-700",
  manager:  "bg-violet-100 text-violet-700",
  admin:    "bg-rose-100 text-rose-700",
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router   = useRouter()
  const pathname = usePathname()
  const [user,       setUser]       = useState<AuthUser | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [ready,      setReady]      = useState(false)

  useEffect(() => {
    const u = getCurrentUser()
    if (!u) { router.replace("/login"); return }
    setUser(u)
    setReady(true)
  }, [router])

  function handleLogout() {
    logout()
    router.push("/login")
  }

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-8 h-8 rounded-full border-4 border-blue-200 border-t-blue-600 animate-spin" />
      </div>
    )
  }

  const visibleNav = NAV_ITEMS.filter((item) => user && item.roles.includes(user.role))

  const Sidebar = () => (
    <div className="flex flex-col h-full bg-slate-900 text-white">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-slate-800">
        <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center shrink-0">
          <Shield className="w-4.5 h-4.5 text-white" />
        </div>
        <div className="min-w-0">
          <p className="font-bold text-sm leading-none">ESA Technology</p>
          <p className="text-[10px] text-slate-500 font-mono uppercase tracking-widest mt-0.5">Dashboard</p>
        </div>
      </div>

      {/* User card */}
      <div className="mx-3 mt-4 p-3 rounded-xl bg-slate-800/60 border border-slate-700">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-sm font-bold shrink-0">
            {user?.name.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold leading-none truncate">{user?.name}</p>
            <p className="text-xs text-slate-400 truncate mt-0.5">{user?.email}</p>
          </div>
        </div>
        {user && (
          <span className={`inline-block mt-2 text-[10px] font-semibold px-2 py-0.5 rounded-full ${ROLE_COLOR[user.role]}`}>
            {ROLE_LABEL[user.role]}
          </span>
        )}
        {user?.company && (
          <p className="text-[10px] text-slate-500 mt-1 truncate">{user.company}</p>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-0.5">
        {visibleNav.map((item, idx) => {
          const active = pathname === item.href
          const prevItem = visibleNav[idx - 1]
          // Insert divider before Inbox (start of tools section)
          const showDivider = item.label === "Inbox" && prevItem !== undefined
          return (
            <div key={item.href}>
              {showDivider && (
                <div className="mx-2 my-2 border-t border-slate-800" />
              )}
              <a href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
                    : "text-slate-400 hover:text-white hover:bg-slate-800"
                }`}>
                <item.icon className="w-4 h-4 shrink-0" />
                <span className="flex-1">{item.label}</span>
                {active && <ChevronRight className="w-3.5 h-3.5 opacity-60" />}
              </a>
            </div>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-slate-800">
        <button onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-400 hover:text-white hover:bg-slate-800 transition-all">
          <LogOut className="w-4 h-4" />
          Sign out
        </button>
      </div>
    </div>
  )

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Desktop sidebar */}
      <div className="hidden md:flex flex-col w-64 shrink-0 border-r border-slate-200 h-screen overflow-y-auto">
        <Sidebar />
      </div>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
              onClick={() => setSidebarOpen(false)} />
            <motion.div initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 bottom-0 w-64 z-50 md:hidden">
              <Sidebar />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <div className="h-16 flex items-center justify-between px-6 bg-white border-b border-slate-200 shrink-0">
          <button className="md:hidden text-slate-600" onClick={() => setSidebarOpen(true)}>
            <Menu className="w-5 h-5" />
          </button>
          <div className="hidden md:block">
            <h1 className="text-sm font-semibold text-slate-900">
              {visibleNav.find((n) => n.href === pathname)?.label ?? "Dashboard"}
            </h1>
          </div>
          <div className="flex items-center gap-3 ml-auto">
            <a href="/catalog" target="_blank"
              className="text-xs text-blue-600 hover:underline hidden sm:block">
              Browse Catalog →
            </a>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-xs font-bold text-white">
              {user?.name.charAt(0).toUpperCase()}
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
