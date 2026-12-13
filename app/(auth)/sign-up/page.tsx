"use client"

import { authClient } from "@/lib/auth-client"
import Link from "next/link"
import { useRouter } from "next/navigation" // সফল হলে পেজে পাঠানোর জন্য যুক্ত করা হয়েছে

export default function SignUpPage() {
  const router = useRouter() // রাউটার হুক যুক্ত করা হয়েছে

  // await ব্যবহার করার জন্য ফাংশনটিকে async করা হয়েছে
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    console.log("Sign up data:", data)

    // ডামি ভ্যালুর বদলে ফর্মের আসল data.name, data.email, data.password পাঠানো হয়েছে
    // Better Auth থেকে আসা রেসপন্সের প্রথম প্রপার্টির নাম resData না হয়ে data হবে
    const { data: resData, error } = await authClient.signUp.email({
      name: String(data.name ?? ""),
      email: String(data.email ?? ""),
      password: String(data.password ?? ""),
      callbackURL: "/", // সাইন আপের পর হোমপেজে নেওয়ার জন্য "/" দেওয়া হয়েছে
    })

    // সাইন আপে কোনো সমস্যা হলে এখানে ঢুকবে (error হ্যান্ডলিং)
    if (error) {
      console.error("Sign up failed:", error.message)
      return // এরর হলে নিচের কোড আর চলবে না
    }

    // কোনো এরর না হলে সফলভাবে সাইন আপ হয়েছে ধরে নেওয়া হবে
    console.log("Sign up success:", resData)
    router.push("/") // সফল হলে হোমপেজে পাঠাবে
  }

  return (
    <section className="flex min-h-[calc(100svh-6rem)] items-center justify-center px-4 py-16 text-foreground">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8">
        <h1 className="text-2xl font-semibold">Create your account</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Join HireLoop and start applying today.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block text-sm">
            <span className="mb-1.5 block text-foreground/80">Full name</span>
            <input
              name="name"
              type="text"
              required
              placeholder="John Doe"
              className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm placeholder:text-muted-foreground focus:border-border focus:outline-none"
            />
          </label>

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
              minLength={8}
              placeholder="At least 8 characters"
              className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm placeholder:text-muted-foreground focus:border-border focus:outline-none"
            />
          </label>

          <button
            type="submit"
            className="w-full rounded-xl bg-brand py-2.5 text-sm font-medium transition hover:bg-brand/90"
          >
            Sign Up
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/sign-in" className="text-brand hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </section>
  )
}