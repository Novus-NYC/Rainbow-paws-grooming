type NavigationItem = {
  label: string
  href: string
}

type SocialLink = {
  label: string
  href: string
  handle: string
}

/**
 * Public address of this build, used for share previews and structured data.
 * Set NEXT_PUBLIC_SITE_URL when the site moves to its permanent domain.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://rainbow-paws-grooming.vercel.app"
).replace(/\/$/, "")

type BusinessInfo = {
  name: string
  shortName: string
  tagline: { opening: string; emphasis: string }
  description: string
  phone: {
    display: string
    href: string
    /** The flyer says "Call or text", so texting is a supported contact path. */
    smsHref: string
  }
  address: {
    street: string
    city: string
    region: string
    postalCode: string
    mapsUrl: string
  }
  appointmentNote: string
  openingDays: readonly string[]
  hours: string
  /** 24-hour opening and closing times for structured data. */
  hoursRange: { opens: string; closes: string }
  socialLinks: SocialLink[]
}

export const businessInfo = {
  name: "Rainbow Paws Grooming",
  shortName: "Rainbow Paws",
  tagline: {
    opening: "A quieter way to groom a",
    emphasis: "nervous dog.",
  },
  description:
    "Private, one-on-one grooming in a calm home studio in Brooklyn, for anxious dogs, seniors, and first-time puppies.",
  phone: {
    display: "(646) 963-1094",
    href: "tel:+16469631094",
    smsHref: "sms:+16469631094",
  },
  address: {
    street: "660 Hegeman Ave",
    city: "Brooklyn",
    region: "NY",
    postalCode: "11207",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=660+Hegeman+Ave+Brooklyn+NY+11207",
  },
  appointmentNote: "Private studio, by appointment.",
  openingDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  hours: "11:00 AM to 7:00 PM",
  hoursRange: { opens: "11:00", closes: "19:00" },
  socialLinks: [
    {
      label: "Instagram",
      href: "https://www.instagram.com/rainbowpawsgrooming/",
      handle: "@rainbowpawsgrooming",
    },
    {
      label: "TikTok",
      href: "https://www.tiktok.com/@Groomerwynter",
      handle: "@Groomerwynter",
    },
  ],
} satisfies BusinessInfo

export const squareBookingUrl =
  "https://app.squareup.com/appointments/buyer/widget/1j3hd8tkzpanlz/LSPXZKYHM07FM"

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services & Pricing", href: "/services" },
  { label: "Contact", href: "/contact" },
  { label: "Gallery", href: "/gallery" },
] satisfies NavigationItem[]

export const primaryActions = {
  booking: {
    label: "Book an Appointment",
    href: "/contact#book",
  },
  services: {
    label: "View Services and Pricing",
    href: "/services",
  },
  gallery: {
    label: "See the Full Gallery",
    href: "/gallery",
  },
} satisfies Record<string, NavigationItem>

export const trustSignals = [
  "16+ years grooming",
  "Former vet tech",
  "One dog at a time",
  "Private studio",
] as const

type SitePhoto = { src: string; alt: string }

export const heroPortrait = {
  src: "/wynter/wynter-4.webp",
  alt: "Wynter seated with a small black-and-tan dog on her lap",
} as const satisfies SitePhoto

export const sundaePhoto = {
  src: "/wynter/sundae-park-selfie.webp",
  alt: "Wynter smiling in a park, holding Sundae, a small black-and-tan dog with rainbow-dyed fur and a name tag that reads Sundae",
} as const satisfies SitePhoto

export const apronPhoto = {
  src: "/wynter/wynter-apron-white-dog.webp",
  alt: "Wynter in a dog-print apron, holding a small white dog wearing a plaid bandana",
} as const satisfies SitePhoto

export const sundaeEventPhoto = {
  src: "/wynter/sundae-rainbow-event.webp",
  alt: "Sundae at an outdoor event, rainbow-dyed from nose to paws, with a pink flower clipped to one ear",
} as const satisfies SitePhoto

export const houseCallPhoto = {
  src: "/wynter/wynter-house-call.webp",
  alt: "Wynter trimming a fluffy apricot doodle on a kitchen counter",
} as const satisfies SitePhoto

export const openingDaysLabel =
  businessInfo.openingDays.length === 7 ? "Every day" : businessInfo.openingDays.join(", ")
