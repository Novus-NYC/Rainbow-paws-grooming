import Link from "next/link"
import type { CSSProperties } from "react"
import { businessInfo, openingDaysLabel } from "@/lib/data/business"
import { groomingSteps } from "@/lib/data/services"
import { faqs } from "@/lib/data/support"

const homepageFaqs = faqs.filter((item) => item.placement.home === "list")
const stepColors = ["var(--r2)", "var(--r3)", "var(--r4)", "var(--r5)", "var(--r6)"] as const

/** "Good to know": the visit steps live inside the first question, so the
 *  section reads as one list of answers instead of two competing blocks. */
export function HomeFaqs() {
  return (
    <section
      className="home-faqs section-wave"
      id="faq"
      aria-labelledby="home-faqs-title"
    >
      <div className="home-faqs__inner">
        <div className="home-faqs__intro">
          <p className="section-note">Before you book</p>
          <h2 id="home-faqs-title">Good to know</h2>
          <p className="home-faqs__lead">
            What happens during a visit, plus the questions pet parents ask most.
          </p>
          <p className="home-faqs__contact">
            Still wondering about something? Call or text{" "}
            <a href={businessInfo.phone.href}>{businessInfo.phone.display}</a>
          </p>
          <p className="home-faqs__hours">
            {openingDaysLabel ? `${openingDaysLabel}, ` : ""}
            {businessInfo.hours}
          </p>
        </div>

        <div className="home-faqs__content">
          <div className="good-to-know__list">
            <details name="homepage-faq" open>
              <summary>What happens at my appointment?</summary>
              <ol className="home-faqs__steps">
                {groomingSteps.map((step, index) => (
                  <li
                    key={step.title}
                    style={{ "--step-color": stepColors[index % stepColors.length] } as CSSProperties}
                  >
                    <span><strong>{step.shortTitle}.</strong> {step.description}</span>
                  </li>
                ))}
              </ol>
            </details>

            {homepageFaqs.map((item) => (
              <details name="homepage-faq" key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>

          <Link className="home-faqs__all-link" href="/contact#faqs">
            See all FAQs
          </Link>
        </div>
      </div>
    </section>
  )
}
