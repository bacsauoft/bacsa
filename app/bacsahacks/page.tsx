import LandingHacks from "@/components/landinghacks"
import { ArrowUpRight } from "lucide-react"

export default function BACSAHacksPage() {
  return (
    <>
      <LandingHacks
        title="BACSA Hacks"
        dateLabel="Coming February 2027"
        ctaText="Explore the 2026 projects"
        ctaHref="#recap"
        descriptionTitle="About BACSA Hacks"
        descriptionText="BACSA Hacks brings University of Toronto students together to build projects at the intersection of biotechnology and computer science. Teams collaborate on real-world challenges in areas like health, disease detection, and forensics."
      />
      <section id="recap" className="scroll-mt-16 bg-slate-50 px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-bacsa-cloud-burst sm:text-4xl">BACSA Hacks 2026</h2>
          <p className="mt-4 max-w-xl leading-relaxed text-slate-600">
            Explore what participants built, from a biomechanics coaching tool to a medication safety app.
          </p>
          <a
            href="https://bacsa-hacks26.devpost.com/project-gallery"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-bacsa-royal-blue underline underline-offset-4"
          >
            View the project gallery on Devpost
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </section>
    </>
  )
}
