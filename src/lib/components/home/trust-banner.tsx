"use client"

import { useState } from "react"
import { PawPrint } from "@/lib/components/visuals/photo-accents"
import { trustSignals } from "@/lib/data/business"

const copies = [0, 1, 2, 3, 4] as const

function TrustFacts({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul className="home-trust-list" aria-hidden={duplicate || undefined}>
      {trustSignals.map((fact) => (
        <li key={fact}>
          <span>{fact}</span>
          <PawPrint />
        </li>
      ))}
    </ul>
  )
}

export function TrustBanner() {
  const [paused, setPaused] = useState(false)

  return (
    <section className="home-trust-banner" aria-label="Rainbow Paws at a glance">
      <div className="home-trust-viewport" tabIndex={0}>
        <div className="home-trust-track" data-paused={paused}>
          {copies.map((copy) => <TrustFacts key={copy} duplicate={copy > 0} />)}
        </div>
      </div>
      <button
        type="button"
        className="home-trust-pause"
        aria-label={paused ? "Resume scrolling facts" : "Pause scrolling facts"}
        title={paused ? "Resume scrolling facts" : "Pause scrolling facts"}
        onClick={() => setPaused((value) => !value)}
      />
    </section>
  )
}
