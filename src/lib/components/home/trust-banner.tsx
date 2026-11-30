import type { ReactNode } from "react"
import { PawPrint } from "@/lib/components/visuals/photo-accents"
import { trustSignals } from "@/lib/data/business"

type TrustSignal = (typeof trustSignals)[number]

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const

/** One icon per fact, so each reads as its own point. */
const trustIcons: Record<TrustSignal, { color: string; icon: ReactNode }> = {
  "16+ years grooming": {
    color: "var(--r2)",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...line}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  "Former vet tech": {
    color: "var(--r1)",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...line}>
        <path d="M6 4v5a4 4 0 0 0 8 0V4" />
        <path d="M10 13v2a5 5 0 0 0 10 0v-2" />
        <circle cx="20" cy="11" r="2" />
      </svg>
    ),
  },
  "One dog at a time": {
    color: "var(--r5)",
    icon: <PawPrint />,
  },
  "Private studio": {
    color: "var(--r6)",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...line}>
        <path d="M3 11 12 4l9 7" />
        <path d="M5 10v10h14V10" />
        <path d="M10 20v-5h4v5" />
      </svg>
    ),
  },
}

export function TrustBanner() {
  return (
    <section className="home-trust-banner" aria-label="Rainbow Paws at a glance">
      <ul className="home-trust-list">
        {trustSignals.map((fact) => (
          <li key={fact}>
            <span className="home-trust-icon" style={{ color: trustIcons[fact].color }}>
              {trustIcons[fact].icon}
            </span>
            {fact}
          </li>
        ))}
      </ul>
    </section>
  )
}
