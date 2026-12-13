"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X } from "lucide-react"

import logo from "@/app/images/logo.png"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/theme-toggle"

// The public links shown on every page.
// Add a new page here and it shows up on desktop and mobile automatically.
const navLinks = [
  { label: "Browse Jobs", href: "/jobs" },
  { label: "Company", href: "/companies" },
  { label: "Pricing", href: "/pricing" },
]

export function SiteNavbar() {
  // Tracks whether the mobile menu is open (false = closed).
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 px-4 pt-4">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl border border-border/60 bg-card/80 px-4 py-2.5 backdrop-blur-md"
      >
        {/* Logo */}
        <Link href="/" className="shrink-0" onClick={() => setIsOpen(false)}>
          <Image src={logo} alt="HireLoop" className="h-8 w-auto" priority />
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop actions */}
        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <span className="h-5 w-px bg-border" />
          <Link
            href="/sign-in"
            className="rounded-lg px-2 py-2 text-sm text-brand transition-colors hover:bg-brand/10"
          >
            Sign In
          </Link>
          <Button
            render={<Link href="/sign-up" />}
            nativeButton={false}
            className="rounded-xl bg-brand text-brand-foreground hover:bg-brand/90"
          >
            Get Started
          </Button>
        </div>

        {/* Mobile menu button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </Button>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          "mx-auto mt-2 max-w-6xl flex-col gap-1 rounded-2xl border border-border/60 bg-card p-3 md:hidden",
          isOpen ? "flex" : "hidden"
        )}
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setIsOpen(false)}
            className="rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            {link.label}
          </Link>
        ))}

        <span className="my-2 h-px bg-border" />

        <div className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-muted-foreground">
          Dark mode
          <ThemeToggle />
        </div>

        <Link
          href="/sign-in"
          onClick={() => setIsOpen(false)}
          className="rounded-lg px-3 py-2 text-sm text-brand hover:bg-brand/10"
        >
          Sign In
        </Link>
        <Button
          render={<Link href="/sign-up" />}
          nativeButton={false}
          onClick={() => setIsOpen(false)}
          className="mt-1 rounded-xl bg-brand text-brand-foreground hover:bg-brand/90"
        >
          Get Started
        </Button>
      </div>
    </header>
  )
}
