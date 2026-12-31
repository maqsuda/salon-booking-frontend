"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LogIn, Menu, Scissors, UserPlus } from "lucide-react"

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "Home", href: "/" },
  { label: "Browse Services", href: "/services" },
]

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className="flex shrink-0 items-center gap-3"
      aria-label="SalonBook home"
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#b4536b] text-white shadow-sm sm:size-12">
        <Scissors className="size-5 sm:size-6" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-xl font-bold tracking-tight text-[#3a2a2b] sm:text-2xl">
          Salon<span className="text-[#b4536b]">Book</span>
        </span>
        <span className="mt-1.5 text-[9px] font-medium tracking-[0.28em] text-[#8b7a77] uppercase sm:text-[10px]">
          Beauty &amp; Care
        </span>
      </span>
    </Link>
  )
}

export function Navbar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = React.useState(false)

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href)

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#f0e1d9] bg-[#fdf8f5]/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Brand onClick={() => setMobileOpen(false)} />

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-10 md:flex"
        >
          {navItems.map((item) => {
            const active = isActive(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative py-2 font-serif text-lg transition-colors hover:text-[#b4536b]",
                  active ? "text-[#b4536b]" : "text-[#3a2a2b]"
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute -bottom-0.5 left-0 h-0.5 w-full origin-left rounded-full bg-[#b4536b] transition-transform duration-200",
                    active ? "scale-x-100" : "scale-x-0"
                  )}
                />
              </Link>
            )
          })}
        </nav>

        {/* Right side: auth buttons (desktop) + menu button (mobile) */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Desktop auth buttons */}
          <div className="hidden items-center gap-2 sm:flex md:gap-3">
            <Link
              href="/signin"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#e3cfc6] bg-white/70 px-4 text-sm font-medium text-[#3a2a2b] transition-colors hover:border-[#b4536b]/40 hover:bg-[#f7ebe5] hover:text-[#b4536b] focus-visible:ring-2 focus-visible:ring-[#b4536b]/40 focus-visible:outline-none"
            >
              <LogIn className="size-4" />
              Sign In
            </Link>
            <Link
              href="/signup"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#b4536b] px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#9d4459] focus-visible:ring-2 focus-visible:ring-[#b4536b]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#fdf8f5] focus-visible:outline-none"
            >
              <UserPlus className="size-4" />
              Sign Up
            </Link>
          </div>

          {/* Mobile menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              aria-label="Open navigation menu"
              className="inline-flex size-11 items-center justify-center rounded-xl border border-[#f0e1d9] bg-white/70 text-[#3a2a2b] transition-colors hover:bg-[#f7ebe5] focus-visible:ring-2 focus-visible:ring-[#b4536b]/50 focus-visible:outline-none md:hidden"
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[300px] border-[#f0e1d9] bg-[#fdf8f5] sm:max-w-[320px]"
            >
              <SheetHeader className="border-b border-[#f0e1d9] px-5 py-5">
                <SheetTitle className="text-left">
                  <Brand onClick={() => setMobileOpen(false)} />
                </SheetTitle>
                <SheetDescription className="sr-only">
                  Site navigation and account links
                </SheetDescription>
              </SheetHeader>

              <nav
                aria-label="Mobile navigation"
                className="flex flex-col gap-1 px-4 py-4"
              >
                {navItems.map((item) => {
                  const active = isActive(item.href)
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "rounded-xl px-3 py-2.5 font-serif text-lg transition-colors",
                        active
                          ? "bg-[#f7e7e2] text-[#b4536b]"
                          : "text-[#3a2a2b] hover:bg-[#f7ebe5]"
                      )}
                    >
                      {item.label}
                    </Link>
                  )
                })}
              </nav>

              <div className="mt-auto flex flex-col gap-2 border-t border-[#f0e1d9] p-4">
                <Link
                  href="/signin"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#e3cfc6] bg-white/70 px-4 text-sm font-medium text-[#3a2a2b] transition-colors hover:bg-[#f7ebe5]"
                >
                  <LogIn className="size-4" />
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#b4536b] px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#9d4459]"
                >
                  <UserPlus className="size-4" />
                  Sign Up
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
