import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EventList } from "@/components/event-list"
import { upcomingEvents } from "@/lib/events"

export function UpcomingEvents() {
  return (
    <section id="upcoming-events" className="scroll-mt-16 bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="brand-title mb-10 text-center text-4xl text-bacsa-cloud-burst md:text-5xl">UPCOMING EVENTS</h2>
        <EventList events={upcomingEvents} />

        <div className="mt-10 text-center">
          <Button
            asChild
            size="lg"
            variant="outline"
            className="rounded-lg border-2 border-bacsa-cloud-burst bg-transparent font-semibold text-bacsa-cloud-burst hover:bg-bacsa-cloud-burst hover:text-white"
          >
            <Link href="/events#upcoming-events">
              View All Events
              <ArrowRight aria-hidden="true" className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
