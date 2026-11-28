import Image from "next/image"
import Link from "next/link"
import { GroomingIllustration } from "@/lib/components/visuals/grooming-illustrations"
import { Accent, BurstDoodle, PawPrint } from "@/lib/components/visuals/photo-accents"
import { faqPhoto } from "@/lib/data/business"
import { faqs } from "@/lib/data/support"

const homepageFaqs = faqs.filter((item) => item.placement.home === "list")

export function HomeFaqs() {
  return (
    <section
      className="home-faqs section-wave"
      id="faq"
      aria-labelledby="home-faqs-title"
    >
      <div className="home-faqs__inner">
        <figure className="home-faqs__studio-photo">
          <div className="home-faqs__studio-frame">
            <div className="home-faqs__studio-image">
              <Image
                src={faqPhoto.src}
                alt={faqPhoto.alt}
                fill
                sizes="(max-width: 400px) calc(100vw - 56px), 330px"
              />
            </div>
            <Accent pos={{ left: "-3%", top: "3%" }} size={12} tilt={-24} color="var(--r3)">
              <BurstDoodle />
            </Accent>
            <Accent pos={{ right: "-2%", bottom: "7%" }} size={19} tilt={24}>
              <GroomingIllustration type="scissors" decorative />
            </Accent>
            <Accent pos={{ left: "-4%", bottom: "14%" }} size={8} tilt={-24} color="var(--deep)">
              <PawPrint />
            </Accent>
            <Accent pos={{ left: "-1%", bottom: "23%" }} size={5.5} tilt={-10} color="var(--deep)" opacity={0.72}>
              <PawPrint />
            </Accent>
          </div>
        </figure>

        <div className="home-faqs__content">
          <h2 id="home-faqs-title">Frequently asked questions</h2>
          <div
            className="home-faqs__accordion"
            role="group"
            aria-label="Frequently asked questions"
          >
            {homepageFaqs.map((item) => (
              <details name="homepage-faq" key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>

          <div className="home-faqs__more">
            <Link className="home-faqs__all-link" href="/contact#faqs">
              See All FAQs
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
