import "./contact.css"
import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/data/page-metadata"
import { businessInfo, openingDaysLabel } from "@/lib/data/business"
import { AppointmentSteps, appointmentQuestion } from "@/lib/components/sections/appointment-steps"
import { faqs } from "@/lib/data/support"
import { SquareBooking } from "./square-booking"

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: `Book an appointment or contact ${businessInfo.name}.`,
  path: "/contact",
})

const squareBookingUrl =
  "https://app.squareup.com/appointments/buyer/widget/1j3hd8tkzpanlz/LSPXZKYHM07FM"

const contactFaqs = faqs.filter((item) => item.placement.contact === "list")
/** Two independent columns, so opening a question only moves its own column. */
const faqColumns = [
  contactFaqs.slice(0, Math.ceil(contactFaqs.length / 2)),
  contactFaqs.slice(Math.ceil(contactFaqs.length / 2)),
]

function ContactIcon({ kind }: { kind: "pin" | "clock" | "phone" | "message" }) {
  if (kind === "message") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-4 3.5V17H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" />
        <path d="M8 10h8M8 13h5" />
      </svg>
    )
  }

  if (kind === "pin") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    )
  }

  if (kind === "clock") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6.6 3.8 9.2 7a2 2 0 0 1-.2 2.7l-1.2 1.2a15 15 0 0 0 5.3 5.3l1.2-1.2a2 2 0 0 1 2.7-.2l3.2 2.6a2 2 0 0 1 .4 2.7l-.8 1.1a3 3 0 0 1-3.1 1.2C9.8 20.8 3.2 14.2 1.6 7.3a3 3 0 0 1 1.2-3.1l1.1-.8a2 2 0 0 1 2.7.4Z" transform="translate(1 -1) scale(.92)" />
    </svg>
  )
}

function ContactFaqAnswer({ question, answer }: { question: string; answer: string }) {
  if (question === "How much does it cost?") {
    return (
      <>
        Prices depend on breed, size, and coat condition. See{" "}
        <Link href="/services">Services &amp; Pricing</Link> for current rates.
      </>
    )
  }

  return answer
}

export default function ContactPage() {
  const { address, phone, hours } = businessInfo

  return (
    <div className="contact-page">
      <header className="contact-page__hero" aria-labelledby="contact-title">
        <div className="contact-page__hero-inner">
          <div className="contact-page__hero-copy">
            <h1 id="contact-title">Book online or ask a question.</h1>
            <p className="contact-page__lead">
              Same day appointments may be available. Request a time below, or call or text to
              check availability.
            </p>
            <a className="home-hero-button home-hero-button-primary" href={phone.href}>
              <span className="contact-page__button-icon"><ContactIcon kind="phone" /></span>
              Call {phone.display}
            </a>
          </div>

          <div className="contact-page__logo">
            <Image
              src="/logo/rainbow-paws-logo-clean.webp"
              alt={`${businessInfo.name} logo`}
              width={763}
              height={801}
              sizes="200px"
              priority
            />
          </div>
        </div>
      </header>

      <section className="contact-page__booking section-wave" id="book" aria-label="Booking and studio information">
        <div className="contact-page__booking-inner">
          <div className="contact-page__booking-copy">
            <h2>Pick a time for your dog</h2>
            <p>
              If you’re unsure which service fits, choose the closest one and add a note. Wynter
              will confirm the best service, timing, and pricing after you request.
            </p>
          </div>
          <div className="contact-page__square-panel">
            <SquareBooking src={squareBookingUrl} />
          </div>
          <div className="contact-page__booking-fallback">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
              <path d="M12 11v5m0-8h.01" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
            <p>
              Form not loading, or want to ask something first? Call or text{" "}
              <a href={phone.href}>{phone.display}</a>, or{" "}
              <a href={squareBookingUrl} target="_blank" rel="noreferrer">open booking in a full page</a>.
            </p>
          </div>

          <section className="contact-page__studio" aria-labelledby="studio-title">
            <div className="contact-page__studio-info">
              <h2 id="studio-title">Visit the studio</h2>
              <ul className="contact-page__studio-details">
                <li>
                  <span className="contact-page__info-icon"><ContactIcon kind="pin" /></span>
                  <span><strong>Studio</strong>{address.street}, {address.city}, {address.region} {address.postalCode}</span>
                </li>
                <li>
                  <span className="contact-page__info-icon"><ContactIcon kind="clock" /></span>
                  <span><strong>Hours</strong>{openingDaysLabel}, {hours}</span>
                </li>
                <li>
                  <span className="contact-page__info-icon"><ContactIcon kind="phone" /></span>
                  <span><strong>Phone</strong><a href={phone.href}>{phone.display}</a></span>
                </li>
              </ul>
              <div className="contact-page__studio-actions">
                <a className="home-hero-button home-hero-button-primary" href={phone.href}>
                  <span className="contact-page__button-icon"><ContactIcon kind="phone" /></span>
                  Call Now
                </a>
                <a className="home-hero-button home-hero-button-secondary" href={phone.smsHref}>
                  <span className="contact-page__button-icon"><ContactIcon kind="message" /></span>
                  Text
                </a>
                <a className="home-hero-button home-hero-button-secondary" href={address.mapsUrl} target="_blank" rel="noreferrer">
                  <span className="contact-page__button-icon"><ContactIcon kind="pin" /></span>
                  Get Directions
                </a>
              </div>
            </div>

            <iframe
              className="contact-page__map"
              title="Map showing the Rainbow Paws Grooming studio location"
              src={`https://www.google.com/maps?q=${encodeURIComponent(
                `${address.street}, ${address.city}, ${address.region} ${address.postalCode}`,
              )}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </section>
        </div>
      </section>

      <section className="contact-page__answers section-wave" id="faqs" aria-labelledby="faq-title">
        <div className="contact-page__answers-inner">
          <div className="contact-page__faq">
            <div className="contact-page__faq-intro">
              <h2 id="faq-title">Frequently asked questions</h2>
              <p className="contact-page__faq-help">
                Please call <a href={phone.href}>{phone.display}</a> if you cannot find the answer
                to your question.
              </p>
            </div>
            {/* the visit question sits beside the title, open, like Home's "Good to know" */}
            <div className="contact-page__faq-list contact-page__faq-featured">
              <details open>
                <summary>{appointmentQuestion}</summary>
                <AppointmentSteps />
              </details>
            </div>

            <div className="contact-page__faq-columns">
              {faqColumns.map((column, index) => (
                <div className="contact-page__faq-list" key={index}>
                  {column.map((item) => (
                    <details name="contact-faq" key={item.question}>
                      <summary>{item.question}</summary>
                      <p><ContactFaqAnswer question={item.question} answer={item.answer} /></p>
                    </details>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
