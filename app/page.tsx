import { Hero } from "@/components/hero"
import { SectionHeading } from "@/components/section-heading"
import { StatsSection } from "@/components/stats-section"

export default function Page() {
  return (
    <div className="bg-background">
      <Hero />
      <StatsSection />

      <section className="px-4 py-24 text-center">
        <SectionHeading
          eyebrow="Smart Job Discovery"
          title="The roles you'd never find by searching"
        />
      </section>
    </div>
  )
}
