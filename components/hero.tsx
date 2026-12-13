"use client"

import React, { useState } from "react"
import Link from "next/link"
import { MapPin, Search } from "lucide-react"

const TRENDING_ROLES = [
  "Product Designer",
  "AI Engineering",
  "Dev-ops Engineer",
]

export function Hero() {
  const [query, setQuery] = useState("")
  const [location, setLocation] = useState("")

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    console.log("Search:", { query, location })
  }

  return (
    <section className="relative overflow-hidden bg-background px-4 pt-20 pb-24 text-center text-foreground">
      {/* হালকা নীল-বেগুনি ব্যাকগ্রাউন্ড গ্লো */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[320px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-4xl">
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/40 px-4 py-1.5 text-xs font-medium tracking-wide text-foreground/80 uppercase">
          <span aria-hidden="true">🔥</span>
          <span>50,000+ NEW JOBS THIS MONTH</span>
        </div>

        {/* Main Title */}
        <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
          Find Your Dream Job Today
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          HireLoop connects top talent with world-class companies. Browse
          thousands of curated opportunities and land your next role — faster.
        </p>

        {/* Search Bar */}
        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-8 flex max-w-3xl flex-col gap-2 rounded-2xl border border-border bg-card p-2 shadow-2xl sm:flex-row sm:items-center sm:rounded-full sm:pl-5"
        >
          <div className="flex flex-1 items-center gap-2.5 px-3 py-2 sm:py-1.5">
            <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Job title, skill or company"
              aria-label="Job title, skill or company"
              className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
          </div>

          <span className="hidden h-6 w-px bg-white/10 sm:block" />

          <div className="flex flex-1 items-center gap-2.5 px-3 py-2 sm:py-1.5">
            <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" />
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Location or Remote"
              aria-label="Location or Remote"
              className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
          </div>

          <button
            type="submit"
            aria-label="Search jobs"
            className="flex h-11 w-full items-center justify-center rounded-xl bg-brand text-foreground transition hover:bg-brand/90 sm:h-11 sm:w-11 sm:shrink-0 sm:rounded-full"
          >
            <Search className="h-4 w-4" />
          </button>
        </form>

        {/* Trending Positions */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs text-muted-foreground">
          <span className="mr-1">Trending Position</span>
          {TRENDING_ROLES.map((role) => (
            <Link
              key={role}
              href={`/jobs?q=${encodeURIComponent(role)}`}
              onClick={() => setQuery(role)}
              className="rounded-full border border-border bg-muted/40 px-3.5 py-1.5 text-foreground/80 transition hover:border-brand/50 hover:bg-muted hover:text-foreground"
            >
              {role}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
