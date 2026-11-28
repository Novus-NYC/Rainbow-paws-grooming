import Link from "next/link"
import { PawPrint } from "@/lib/components/visuals/photo-accents"
import { primaryActions } from "@/lib/data/business"
import { groomingServices, pricingNote } from "@/lib/data/services"

const rainbowAccents = [
  "var(--r1)",
  "var(--r2)",
  "var(--r3)",
  "var(--r4)",
  "var(--r5)",
  "var(--r6)",
  "var(--r7)",
] as const

export function HomeServices() {
  return (
    <section
      className="home-services section-wave"
      aria-labelledby="home-services-title"
    >
      <div className="home-services__inner">
        <div className="home-services__intro">
          <h2 id="home-services-title">Services &amp; Pricing</h2>
          <p>{pricingNote}</p>
          <div className="home-services__actions">
            <Link
              className="home-services__button home-services__button--primary"
              href={primaryActions.services.href}
            >
              View Full Menu
            </Link>
            <Link
              className="home-services__button home-services__button--outline"
              href={primaryActions.booking.href}
            >
              Book an Appointment
            </Link>
          </div>
        </div>

        <ul className="home-services__list">
          {groomingServices.map((service, index) => {
            const price = service.prices[0]
            const audience = price && "appliesTo" in price ? price.appliesTo.split(/\s+/)[0] : undefined

            return (
              <li className="home-services__row" key={service.name}>
                <span
                  className="home-services__paw"
                  style={{ color: rainbowAccents[(index * 2) % rainbowAccents.length] }}
                >
                  <PawPrint />
                </span>
                <h3>{service.name}</h3>
                <div className="home-services__price">
                  {price?.amount}
                  {audience && <small>{audience}</small>}
                </div>
                <p>{service.summary}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
