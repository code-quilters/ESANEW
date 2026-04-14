"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getCurrentUser, type AuthUser, type UserRole } from "@/lib/auth"

interface DashPageProps {
  allowedRoles: UserRole[]
  children: (user: AuthUser) => React.ReactNode
}

export function DashPage({ allowedRoles, children }: DashPageProps) {
  const router = useRouter()
  const [user, setUser] = useState<AuthUser | null>(null)

  useEffect(() => {
    const u = getCurrentUser()
    if (!u) { router.replace("/login"); return }
    if (!allowedRoles.includes(u.role)) { router.replace("/dashboard"); return }
    setUser(u)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (!user) return (
    <div className="flex-1 flex items-center justify-center p-12">
      <div className="w-7 h-7 rounded-full border-4 border-blue-200 border-t-blue-600 animate-spin" />
    </div>
  )

  return <>{children(user)}</>
}
