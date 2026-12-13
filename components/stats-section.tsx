import Image from "next/image"
import { BarChart3, ScanSearch, Sparkles, Target } from "lucide-react"

import globe from "@/app/images/globe.png"

const stats = [
  { icon: ScanSearch, value: "50K", label: "Active Jobs" },
  { icon: BarChart3, value: "12K", label: "Companies" },
  { icon: Target, value: "2M", label: "Job Seekers" },
  { icon: Sparkles, value: "97%", label: "Satisfaction Rate" },
]

export function StatsSection() {
  return (
    <section className="relative overflow-hidden bg-background px-4 pt-12 pb-24 text-foreground">
      {/* গ্লোব ইমেজ + হালকা নীল গ্লো */}
      <Image
        src={globe}
        alt=""
        fill
        className="object-cover object-center opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-[280px] w-[760px] -translate-x-1/2 rounded-full bg-brand/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl">
        <p className="mx-auto max-w-2xl text-center text-2xl leading-snug font-light text-balance text-foreground/90 sm:text-3xl">
          Assisting over 15,000 job seekers find their dream positions.
        </p>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="flex h-48 flex-col justify-between rounded-2xl border border-border bg-card/80 p-6 backdrop-blur"
            >
              <Icon className="h-5 w-5 text-foreground/80" />
              <div>
                <p className="text-5xl font-semibold tracking-tight">{value}</p>
                <p className="mt-2 text-sm text-muted-foreground">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
