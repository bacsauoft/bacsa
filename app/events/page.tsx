import { EventList } from "@/components/event-list"
import { pastEvents, upcomingEvents } from "@/lib/events"

export default function Events() {
  return (
    <div className="pt-16 bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Events</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Join us for workshops, panels, hackathons, and networking events designed to advance your career in
              biotechnology and computer science.
            </p>
          </div>
        </div>
      </section>

      <section id="upcoming-events" className="scroll-mt-16 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-center text-3xl font-bold text-bacsa-cloud-burst md:text-4xl">Upcoming Events</h2>
          <EventList events={upcomingEvents} />
        </div>
      </section>

      <section id="past-events" className="scroll-mt-16 bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-center text-3xl font-bold text-bacsa-cloud-burst md:text-4xl">Past Events</h2>
          <EventList
            events={pastEvents.map((event) => ({ ...event, detailsUrl: `/events/${event.slug}` }))}
            detailsLabel="View Recap"
          />
        </div>
      </section>
    </div>
  )
}
