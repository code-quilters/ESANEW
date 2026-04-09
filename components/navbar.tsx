"use client"

import { useState, useEffect } from "react"
import { Menu, X, Shield, LayoutDashboard } from "lucide-react"
import { getCurrentUser, type AuthUser } from "@/lib/auth"

const navLinks = [
  { name: "Home",      href: "/" },
  { name: "Catalog",   href: "/catalog",     highlight: true },
  { name: "Products",  href: "/products" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "About",     href: "/#about" },
  { name: "Services",  href: "/#services" },
  { name: "Configure", href: "/#configurator" },
  { name: "Contact",   href: "/#contact" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [user,   setUser]   = useState<AuthUser | null>(null)

  useEffect(() => {
    setUser(getCurrentUser())
  }, [])

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <Shield className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold text-foreground tracking-tight">ESA</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={
                  link.highlight
                    ? "text-primary font-semibold text-sm px-3 py-1.5 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors duration-200"
                    : "text-muted-foreground hover:text-foreground transition-colors duration-200 text-sm font-medium"
                }
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <a
                href="/dashboard"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-sm font-medium"
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </a>
            ) : (
              <>
                <a
                  href="/login"
                  className="inline-flex items-center justify-center px-4 py-2 rounded-lg border border-border text-foreground hover:bg-muted transition-colors text-sm font-medium"
                >
                  Sign In
                </a>
                <a
                  href="/catalog"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-sm font-medium"
                >
                  Shop Now
                </a>
              </>
            )}
          </div>

          <button
            className="md:hidden text-foreground"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-background border-b border-border">
          <div className="px-4 py-4 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block text-muted-foreground hover:text-foreground transition-colors duration-200"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 flex gap-2">
              {user ? (
                <a
                  href="/dashboard"
                  className="flex-1 text-center inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-sm font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </a>
              ) : (
                <>
                  <a
                    href="/login"
                    className="flex-1 text-center px-6 py-2.5 rounded-lg border border-border text-foreground hover:bg-muted transition-colors text-sm font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    Sign In
                  </a>
                  <a
                    href="/catalog"
                    className="flex-1 text-center px-6 py-2.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-sm font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    Shop Now
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
