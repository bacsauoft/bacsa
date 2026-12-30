export type Event = {
  title: string
  date: string
  description: string
  type: "Social" | "Workshop" | "Hackathon" | "Conference"
  time?: string
  location?: string
  capacity?: string
  registrationUrl?: string
  detailsUrl?: string
}

export const upcomingEvents: Event[] = [
  {
    title: "Eye on AI: Computer Vision & Interactive Webcams",
    date: "January 2027",
    description:
      "See how a webcam can track where you’re looking in a live demo. Explore facial landmark tracking and learn how Python, OpenCV, and MediaPipe turn those signals into an interactive app.",
    type: "Workshop",
  },
  {
    title: "BACSAHacks 2027",
    date: "February 20–21, 2027 (planned)",
    description:
      "A weekend of biology, tech, and making things together. Signups open soon. Venue and full schedule to follow.",
    type: "Hackathon",
    detailsUrl: "/bacsahacks",
  },
]

type PastEvent = Event & {
  slug: string
  recap: string
  photos?: { src: string; alt: string; width: number; height: number }[]
  relatedLink?: { href: string; label: string }
}

export const pastEvents: PastEvent[] = [
  {
    slug: "social-january-2026",
    title: "Social",
    date: "Wednesday, January 28, 2026",
    description:
      "A winter semester kickoff for students interested in biotechnology and applied sciences.",
    recap:
      "BACSA started the winter semester with a casual meetup where students could get to know one another, make connections, and hear about opportunities with the club.",
    type: "Social",
    capacity: "Open to all students",
  },
  {
    slug: "cs-workshop-february-2026",
    title: "CS Workshop (Online)",
    date: "February 9-13, 2026",
    location: "Online",
    description:
      "An online introduction to programming and data analysis for biotechnology.",
    recap:
      "The virtual workshop introduced foundational programming and data analysis concepts, with an emphasis on how computational tools can be applied in the life sciences.",
    type: "Workshop",
    capacity: "Open to all students",
  },
  {
    slug: "biotech-workshop-february-2026",
    title: "Biotech Workshop",
    date: "Monday, February 23, 2026",
    description:
      "An interactive workshop on emerging biotechnology topics.",
    recap:
      "The workshop explored CRISPR and AI in genomics, with hands-on activities connecting those topics to real-world biotechnology applications.",
    type: "Workshop",
    capacity: "Open to all students",
  },
  {
    slug: "bacsa-hacks-2026",
    title: "BACSA Hacks 2026",
    date: "Saturday, March 7, 2026",
    description:
      "A student hackathon bringing computer science and biotechnology together.",
    recap:
      "Teams built projects that applied computing to real-world problems. Submissions included FormCop, a biomechanics coaching tool, and re-medy, a medication safety app. The Devpost gallery collects the projects and prize results.",
    photos: [
      {
        src: "/events/bacsa-hacks-2026-group.jpg",
        alt: "BACSA Hacks 2026 participants gather for a group photo in the lecture hall",
        width: 1800,
        height: 1350,
      },
      {
        src: "/events/bacsa-hacks-2026-challenge.jpg",
        alt: "A mock crime scene with evidence sheets and yellow tape set up for the 2026 hackathon challenge",
        width: 1800,
        height: 1350,
      },
    ],
    relatedLink: {
      href: "https://bacsa-hacks26.devpost.com/project-gallery",
      label: "Explore the 2026 projects on Devpost",
    },
    type: "Hackathon",
    capacity: "Open to all students",
  },
  {
    slug: "research-conference-march-2026",
    title: "Research Conference",
    date: "Saturday, March 21, 2026",
    description:
      "A showcase for student research in biotechnology and applied sciences.",
    recap:
      "The conference brought students together at the University of Toronto Scarborough to share their research. The program included discussions on AI in biotechnology and biotech careers, along with opportunities to meet researchers and industry professionals.",
    photos: [
      {
        src: "/events/research-conference-group.jpg",
        alt: "Conference participants pose on a staircase holding certificates",
        width: 1200,
        height: 800,
      },
      {
        src: "/events/research-conference-certificates.jpg",
        alt: "A small group holds certificates at the research conference",
        width: 1200,
        height: 800,
      },
    ],
    location: "University of Toronto Scarborough",
    type: "Conference",
    capacity: "Open to all students",
  },
]
