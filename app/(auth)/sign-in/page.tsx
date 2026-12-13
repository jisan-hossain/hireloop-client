"use client"

import Link from "next/link"

export default function SignInPage() {
  // Form submit হলে সব input এর value একসাথে পাওয়া যায়
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    console.log("Sign in data:", data)
  }

  return (
    <section className="flex min-h-[calc(100svh-6rem)] items-center justify-center px-4 py-16 text-foreground">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8">
        <h1 className="text-2xl font-semibold">Welcome back</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Sign in to continue to HireLoop.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block text-sm">
            <span className="mb-1.5 block text-foreground/80">Email</span>
            <input
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm placeholder:text-muted-foreground focus:border-border focus:outline-none"
            />
          </label>

          <label className="block text-sm">
            <span className="mb-1.5 block text-foreground/80">Password</span>
            <input
              name="password"
              type="password"
              required
              placeholder="••••••••"
              className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm placeholder:text-muted-foreground focus:border-border focus:outline-none"
            />
          </label>

          <button
            type="submit"
            className="w-full rounded-xl bg-brand py-2.5 text-sm font-medium transition hover:bg-brand/90"
          >
            Sign In
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link href="/sign-up" className="text-brand hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </section>
  )
}
