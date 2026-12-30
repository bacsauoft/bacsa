import { Calendar, Clock, MapPin, Users } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import type { Event } from "@/lib/events"

const eventTypeColors: Record<Event["type"], string> = {
  Social: "bg-green-100 text-green-800",
  Workshop: "bg-blue-100 text-blue-800",
  Hackathon: "bg-green-100 text-green-800",
  Conference: "bg-blue-100 text-blue-800",
}

export function EventList({ events, detailsLabel = "Learn More" }: { events: Event[]; detailsLabel?: string }) {
  if (events.length === 0) {
    return <p className="text-center text-gray-600">No upcoming events have been announced yet.</p>
  }

  return (
    <ul className={events.length === 1 ? "mx-auto max-w-xl" : "grid gap-8 md:grid-cols-2 xl:grid-cols-3"}>
      {events.map((event) => (
        <li key={event.title} className="relative flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <span className={`mb-4 self-start rounded-full px-3 py-1 text-sm font-medium ${eventTypeColors[event.type]}`}>
            {event.type}
          </span>
          <h3 className="mb-3 text-xl font-bold text-bacsa-cloud-burst">{event.title}</h3>
          <p className="mb-5 flex-1 leading-relaxed text-gray-600">{event.description}</p>
          <ul className="space-y-2 text-sm text-gray-600">
            {[
              { Icon: Calendar, value: event.date },
              { Icon: Clock, value: event.time },
              { Icon: MapPin, value: event.location },
              { Icon: Users, value: event.capacity },
            ].map(({ Icon, value }, index) =>
              value ? (
                <li key={index} className="flex items-center gap-2">
                  <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-bacsa-cloud-burst" />
                  <span>{value}</span>
                </li>
              ) : null,
            )}
          </ul>
          {event.detailsUrl && (
            <Button asChild variant="outline" className="mt-6 w-full border-bacsa-cloud-burst text-bacsa-cloud-burst">
              <Link href={event.detailsUrl} className="after:absolute after:inset-0" aria-label={`${detailsLabel} for ${event.title}`}>
                {detailsLabel}
              </Link>
            </Button>
          )}
          {event.registrationUrl && (
            <Button asChild className="mt-6 w-full bg-bacsa-cloud-burst text-white">
              <a href={event.registrationUrl} className="relative z-10" aria-label={`Register now for ${event.title}`}>
                Register Now
              </a>
            </Button>
          )}
        </li>
      ))}
    </ul>
  )
}
