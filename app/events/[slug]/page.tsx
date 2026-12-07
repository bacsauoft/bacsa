import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight, Calendar, MapPin } from "lucide-react"
import { pastEvents } from "@/lib/events"

type RecapPageProps = { params: { slug: string } }

export function generateStaticParams() {
  return pastEvents.map(({ slug }) => ({ slug }))
}

export function generateMetadata({ params }: RecapPageProps): Metadata {
  const event = pastEvents.find(({ slug }) => slug === params.slug)
  if (!event) notFound()

  return {
    title: `${event.title} | BACSA Event Recap`,
    description: event.description,
  }
}

export default function RecapPage({ params }: RecapPageProps) {
  const event = pastEvents.find(({ slug }) => slug === params.slug)
  if (!event) notFound()

  return (
    <article className="mx-auto max-w-5xl px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-8">
      <Link href="/events#past-events" className="inline-flex items-center gap-2 font-semibold text-bacsa-royal-blue hover:underline">
        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        Back to Past Events
      </Link>
      <header className="mt-8">
        <h1 className="text-4xl font-bold tracking-tight text-bacsa-cloud-burst sm:text-5xl">{event.title}</h1>
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
          <li className="flex items-center gap-2">
            <Calendar aria-hidden="true" className="h-4 w-4" />
            {event.date}
          </li>
          {event.location && (
            <li className="flex items-center gap-2">
              <MapPin aria-hidden="true" className="h-4 w-4" />
              {event.location}
            </li>
          )}
        </ul>
      </header>

      <p className="mt-8 max-w-2xl text-lg leading-relaxed text-gray-700">{event.recap}</p>

      {event.relatedLink && (
        <a href={event.relatedLink.href} className="mt-6 inline-flex items-center gap-2 font-semibold text-bacsa-royal-blue underline underline-offset-4">
          {event.relatedLink.label}
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </a>
      )}

      {event.photos && (
        <section className="mt-12">
          <h2 className="mb-5 text-2xl font-bold text-bacsa-cloud-burst">Event Photos</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {event.photos.map((photo) => (
              <Image
                key={photo.src}
                {...photo}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 470px"
                className="h-auto w-full rounded-xl"
              />
            ))}
          </div>
        </section>
      )}
    </article>
  )
}
