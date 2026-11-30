import { Fragment } from "react"
import { PawPrint } from "@/lib/components/visuals/photo-accents"
import { trustSignals } from "@/lib/data/business"

export function TrustBanner() {
  return (
    <section className="home-trust-banner" aria-label="Rainbow Paws at a glance">
      <ul className="home-trust-list">
        {trustSignals.map((fact, index) => (
          <Fragment key={fact}>
            {index > 0 && (
              <li className="home-trust-paw" aria-hidden="true">
                <PawPrint />
              </li>
            )}
            <li>{fact}</li>
          </Fragment>
        ))}
      </ul>
    </section>
  )
}
