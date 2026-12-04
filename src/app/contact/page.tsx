import "./contact.css"
import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/data/page-metadata"
import { businessInfo, openingDaysLabel, squareBookingUrl } from "@/lib/data/business"
import { AppointmentSteps, appointmentQuestion } from "@/lib/components/sections/appointment-steps"
import { ClockIcon, InfoIcon, MessageIcon, PhoneIcon, PinIcon } from "@/lib/components/visuals/icons"
import { faqs } from "@/lib/data/support"
import { SquareBooking } from "./square-booking"

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: `Book an appointment or contact ${businessInfo.name}.`,
  path: "/contact",
})

const half = Math.ceil(faqs.length / 2)
const faqColumns = [faqs.slice(0, half), faqs.slice(half)]

function FaqAnswer({ answer, link }: { answer: string; link?: { text: string; href: string } }) {
  if (!link) return answer

  const [before, after] = answer.split(link.text)
  return (
    <>
      {before}
      <Link href={link.href}>{link.text}</Link>
      {after}
    </>
  )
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
            <a className="site-button site-button-primary" href={phone.href}>
              <span className="contact-page__button-icon"><PhoneIcon /></span>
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
            <InfoIcon strokeWidth="1.7" />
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
                  <span className="contact-page__info-icon"><PinIcon /></span>
                  <span><strong>Studio</strong>{address.street}, {address.city}, {address.region} {address.postalCode}</span>
                </li>
                <li>
                  <span className="contact-page__info-icon"><ClockIcon /></span>
                  <span><strong>Hours</strong>{openingDaysLabel}, {hours}</span>
                </li>
                <li>
                  <span className="contact-page__info-icon"><PhoneIcon /></span>
                  <span><strong>Phone</strong><a href={phone.href}>{phone.display}</a></span>
                </li>
              </ul>
              <div className="contact-page__studio-actions">
                <a className="site-button site-button-primary" href={phone.href}>
                  <span className="contact-page__button-icon"><PhoneIcon /></span>
                  Call Now
                </a>
                <a className="site-button site-button-secondary" href={phone.smsHref}>
                  <span className="contact-page__button-icon"><MessageIcon /></span>
                  Text
                </a>
                <a className="site-button site-button-secondary" href={address.mapsUrl} target="_blank" rel="noreferrer">
                  <span className="contact-page__button-icon"><PinIcon /></span>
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
                      <p><FaqAnswer answer={item.answer} link={item.link} /></p>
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
