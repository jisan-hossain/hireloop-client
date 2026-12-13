"use client"

import { authClient } from "@/lib/auth-client"
import Link from "next/link"
import { useRouter } from "next/navigation" // ১. সাইন-ইন সফল হলে অন্য পেজে পাঠানোর জন্য যুক্ত করা হয়েছে

export default function SignInPage() {
  const router = useRouter() // ২. রাউটার চালু করা হয়েছে

  // Form submit হলে সব input এর value একসাথে পাওয়া যায়
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    console.log("Sign in data:", data)

    const { data: signInData, error } = await authClient.signIn.email({
      email: String(data.email), // ৩. এখানে শেষে কমা (,) দেওয়া ছিল না, তাই এরর হচ্ছিল
      password: String(data.password),
      rememberMe: true,
      callbackURL: "/",
    })

    // ৪. ভুল ইমেইল বা পাসওয়ার্ড দিলে এখানে এরর ধরবে
    if (error) {
      console.error("Sign in failed:", error.message)
      return // এরর হলে নিচের কোড আর চলবে না
    }

    // ৫. সাইন-ইন সফল হলে কনসোলে দেখাবে এবং হোমপেজে নিয়ে যাবে
    console.log("Sign in success:", signInData)
    router.push("/")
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
              placeholder="Your Email"
              className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm placeholder:text-muted-foreground focus:border-border focus:outline-none"
            />
          </label>

          <label className="block text-sm">
            <span className="mb-1.5 block text-foreground/80">Password</span>
            <input
              name="password"
              type="password"
              required
              placeholder="Password"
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