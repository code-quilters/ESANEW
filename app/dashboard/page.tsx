"use client"

import { useEffect } from "react"
import { getCurrentUser } from "@/lib/auth"
import { CustomerView } from "@/components/dashboard/customer-view"
import { ManagerView } from "@/components/dashboard/manager-view"
import { AdminView } from "@/components/dashboard/admin-view"

export default function DashboardPage() {
  const user = getCurrentUser()

  if (!user) return null

  if (user.role === "admin")   return <AdminView user={user} />
  if (user.role === "manager") return <ManagerView user={user} />
  return <CustomerView user={user} />
}
