export type UserRole = "customer" | "manager" | "admin"

export interface AuthUser {
  id: string
  name: string
  email: string
  role: UserRole
  company?: string
}

const DEMO_USERS: (AuthUser & { password: string })[] = [
  { id: "c1", name: "Alex Johnson",    email: "customer@esa.com",      password: "demo123", role: "customer", company: "Acme Finance Ltd" },
  { id: "c2", name: "Maria Rodriguez", email: "maria@techcorp.com",    password: "demo123", role: "customer", company: "TechCorp EU" },
  { id: "c3", name: "David Kim",       email: "d.kim@hospital.org",    password: "demo123", role: "customer", company: "City Hospital NHS" },
  { id: "c4", name: "Emma Wilson",     email: "ewilson@defence.gov",   password: "demo123", role: "customer", company: "Ministry of Defence" },
  { id: "m1", name: "Sarah Chen",      email: "manager@esa.com",       password: "demo123", role: "manager" },
  { id: "a1", name: "Mexhit Dara",     email: "admin@esa.com",         password: "demo123", role: "admin" },
]

export function login(email: string, password: string): AuthUser | null {
  const found = DEMO_USERS.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password,
  )
  if (!found) return null
  const { password: _pw, ...user } = found
  if (typeof window !== "undefined") localStorage.setItem("esa_auth", JSON.stringify(user))
  return user
}

export function logout() {
  if (typeof window !== "undefined") localStorage.removeItem("esa_auth")
}

export function getCurrentUser(): AuthUser | null {
  if (typeof window === "undefined") return null
  try {
    const raw = localStorage.getItem("esa_auth")
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}
