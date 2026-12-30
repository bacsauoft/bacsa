import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { pastEvents } from "@/lib/events"
import LivingArtwork from "@/components/bacsahacks/LivingArtwork"
import styles from "./page.module.css"

export const metadata: Metadata = {
  title: "BACSAHacks 2027 | Signups opening soon",
  description:
    "BACSAHacks 2027: a student hackathon about biology and tech, planned for February 20–21. Signups open soon. Venue and full schedule to follow.",
}

const tracks = [
  {
    number: "01",
    type: "Open themed track",
    name: "Open theme 01",
    description: "We’re keeping this one a secret for now.",
    revealLabel: "Revealed before the event",
  },
  {
    number: "02",
    type: "Open themed track",
    name: "Open theme 02",
    description: "Another theme. You’ll find out before the hackathon.",
    revealLabel: "Revealed before the event",
  },
  {
    number: "03",
    type: "General track",
    name: "General track",
    description: "Have something else in mind? Work on your own idea, without a set theme.",
    revealLabel: "Your choice of project",
  },
  {
    number: "04",
    type: "Closed themed track",
    name: "Survival challenge",
    description: "This one has a post-apocalyptic theme. The exact challenge will be revealed on the day.",
    revealLabel: "Revealed on the day",
  },
]

const faqs = [
  {
    question: "When can I sign up?",
    answer: "Soon! We’ll put the signup link on this page as soon as registration opens.",
  },
  {
    question: "Do I need to be a coder?",
    answer: "No. We’re planning this for students from all kinds of backgrounds, including people who haven’t been to a hackathon before. There’s room for research, design, and pitching ideas, too. Full participation details will come with registration.",
  },
  {
    question: "Where is it happening?",
    answer: "We’re still confirming the venue. We’ll post the location and room details here once they’re settled.",
  },
  {
    question: "What is the schedule?",
    answer: "The plan is February 20–21, with hacking from noon on Saturday to noon on Sunday. We’re still sorting out the rest of the schedule, including workshops and judging.",
  },
]

export default function BACSAHacksPage() {
  const previousHackathon = pastEvents.find((event) => event.slug === "bacsa-hacks-2026")

  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="hacks-title">
        <div className={styles.container}>
          <div className={styles.masthead}>
            <span>A student hackathon by BACSA</span>
            <a href="#recap">Last year’s hackathon <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>

          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.heroDate}>February 20–21 <span>2027 · Planned dates</span></p>
              <h1 id="hacks-title" className={styles.title} aria-label="BACSAHacks 2027">
                BACSA<span>HACKS<span className={styles.year}>’27</span></span>
              </h1>
              <p className={styles.heroTagline}>Biology. Code.<br /><em>A whole weekend.</em></p>
              <p className={styles.heroDescription}>
                Get a team together and spend a weekend making something.
                For anyone into biology, tech, or a bit of both.
              </p>
              <div className={styles.heroActions}>
                <p className={styles.signupNotice}>Signups open soon.</p>
                <a className={styles.textLink} href="#tracks">See the tracks <ArrowDown size={16} aria-hidden="true" /></a>
              </div>
            </div>

            <LivingArtwork />
          </div>

          <dl className={styles.eventFacts}>
            <div><dt>When</dt><dd>February 20–21, 2027<span>Saturday & Sunday · planned dates</span></dd></div>
            <div><dt>How long</dt><dd>24 hours of hacking<span>The full schedule is on its way</span></dd></div>
            <div><dt>Where</dt><dd>Venue to be announced<span>Hosted by BACSA at U of T</span></dd></div>
          </dl>
        </div>
      </section>

      <section id="tracks" className={`${styles.section} ${styles.tracks}`} aria-labelledby="tracks-title">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div><p className={styles.eyebrow}>What you can work on</p><h2 id="tracks-title">The tracks.</h2></div>
            <p>Pick a theme, take on the survival challenge, or do your own thing. We’ll announce the two open themes before the event.</p>
          </div>
          <div className={styles.trackGrid}>
            {tracks.map((track) => (
              <article key={track.number} className={`${styles.trackCard} ${track.number === "04" ? styles.closedTrack : ""}`}>
                <span className={styles.trackNumber} aria-hidden="true">{track.number}</span>
                <div className={styles.trackBody}>
                  <p className={styles.trackType}>{track.type}</p>
                  <h3>{track.name}</h3>
                  <p>{track.description}</p>
                </div>
                <span className={styles.trackFoot}>{track.revealLabel}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.briefing}`} aria-labelledby="briefing-title">
        <div className={`${styles.container} ${styles.briefingGrid}`}>
          <div>
            <p className={styles.eyebrow}>Good to know</p>
            <h2 id="briefing-title">First hackathon?<br /><em>Come along.</em></h2>
            <p className={styles.briefingCopy}>You don’t need to have it all figured out. If you’re into biology, coding, design, or just want to try a hackathon, we’d love to have you.</p>
            <div className={styles.registrationBox}>
              <h3>Want to join us?</h3>
              <p>Signups open soon. We’ll post the link here, along with the venue and full schedule.</p>
            </div>
          </div>
          <div className={styles.faqList}>
            {faqs.map((faq) => (
              <details key={faq.question} className={styles.faq}>
                <summary>{faq.question}<span aria-hidden="true">+</span></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {previousHackathon && (
        <section id="recap" className={`${styles.section} ${styles.archive}`} aria-labelledby="recap-title">
          <div className={styles.container}>
            <div className={styles.archiveHeading}><span className={styles.eyebrow}>Last year’s hackathon</span><span className={styles.archiveLabel}>March 7, 2026</span></div>
            <div className={styles.archiveGrid}>
              <div>
                <h2 id="recap-title">BACSA Hacks<br /><em>2026.</em></h2>
                <p>Last March, teams made projects like FormCop, a biomechanics coaching tool, and re-medy, a medication safety app. Take a look at what they built.</p>
                {previousHackathon.relatedLink && (
                  <a className={styles.archiveButton} href={previousHackathon.relatedLink.href} target="_blank" rel="noopener noreferrer">Explore the 2026 projects <ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
                )}
                <Link className={styles.recapLink} href="/events/bacsa-hacks-2026">Read the 2026 recap <ArrowUpRight size={16} aria-hidden="true" /></Link>
              </div>
              <div className={styles.archivePhotos}>
                {previousHackathon.photos?.map((photo, index) => (
                  <figure key={photo.src}>
                    <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(max-width: 760px) 90vw, 55vw" className={styles.archivePhoto} />
                    <figcaption>{index === 0 ? "The 2026 crew" : "Last year’s crime scene challenge"}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
