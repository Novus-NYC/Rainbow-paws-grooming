import type { ReactNode } from "react"
import { ClockIcon, HouseIcon, PawPrint, StethoscopeIcon } from "@/lib/components/visuals/icons"
import { trustSignals } from "@/lib/data/business"

const trustIcons: Record<(typeof trustSignals)[number], ReactNode> = {
  "16+ years grooming": <ClockIcon strokeWidth="2" />,
  "Former vet tech": <StethoscopeIcon strokeWidth="2" />,
  "One dog at a time": <PawPrint />,
  "Private studio": <HouseIcon strokeWidth="2" />,
}

export function TrustBanner() {
  return (
    <section className="home-trust-banner" aria-label="Rainbow Paws at a glance">
      <ul className="home-trust-list">
        {trustSignals.map((fact) => (
          <li key={fact}>
            <span className="home-trust-icon">{trustIcons[fact]}</span>
            {fact}
          </li>
        ))}
      </ul>
    </section>
  )
}
