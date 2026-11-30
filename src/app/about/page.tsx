import "./about.css"
import "@/lib/components/home/home-sections.css"
import "@/lib/components/visuals/photo-frames.css"
import Link from "next/link"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/data/page-metadata"
import { GroomingIllustration } from "@/lib/components/visuals/grooming-illustrations"
import Image from "next/image"
import {
  businessInfo,
  apronPhoto,
  houseCallPhoto,
  primaryActions,
  sundaeEventPhoto,
  sundaePhoto,
} from "@/lib/data/business"
import { BrushSwash } from "@/lib/components/visuals/brush-swash"
import { SocialIcon } from "@/lib/components/visuals/social-icons"
import { SundaeTag } from "@/lib/components/visuals/sundae-tag"
import {
  Accent,
  BurstDoodle,
  DiamondDoodle,
  HeartDoodle,
  PawPrint,
  SparkleDoodle,
} from "@/lib/components/visuals/photo-accents"
import { PhotoFrame, PhotoShapeDefs } from "@/lib/components/visuals/photo-frames"

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: "Over 16 years of grooming, a veterinary technician background, and a studio built around patience.",
  path: "/about",
})

const instagram = businessInfo.socialLinks.find((link) => link.label === "Instagram")
const tiktok = businessInfo.socialLinks.find((link) => link.label === "TikTok")

const serviceAreas = [
  "East New York",
  "Brownsville",
  "Canarsie",
  "Bedford-Stuyvesant",
  "Park Slope",
  "Crown Heights",
  "Howard Beach",
  "Flatbush",
] as const

const reels = [
  {
    src: "/social/reel-groom-differently-tall.webp",
    width: 513,
    height: 866,
    title: "This is why I groom differently",
    href: "https://www.instagram.com/reel/DeH3sd-JLWW/",
  },
  {
    src: "/social/reel-puppy-first-groom-tall.webp",
    width: 506,
    height: 851,
    title: "Let’s do a puppy’s first groom",
    href: "https://www.instagram.com/reel/DfazeshOHxN/",
  },
  {
    src: "/social/reel-difficult-puppy-tall.webp",
    width: 495,
    height: 834,
    title: "Meet a puppy who is “difficult for grooming”",
    href: "https://www.instagram.com/reel/DeK6gAwOpkJ/",
  },
  {
    src: "/social/reel-falls-asleep-tall.webp",
    width: 515,
    height: 859,
    title: "When a puppy is so trusting he falls asleep",
    href: "https://www.instagram.com/reel/De23XO_u30O/",
  },
] as const

const beliefs = [
  {
    id: "about-vision",
    title: "My Vision",
    body: "My vision is to create a welcoming space for dogs who have been overlooked, turned away, or misunderstood, where they can finally feel safe. At Rainbow Paws Grooming, I aim to be the first choice for pet parents of anxious dogs, offering compassionate, specialized grooming. I strive to provide an experience built on trust, and I cater to the needs of younger pups too, ensuring that every dog feels comfortable and cared for.",
  },
  {
    id: "about-specialty",
    title: "Specialty Grooming Tailored to Your Dog",
    body: "Every dog is unique, which is why my grooming is designed to cater to your dog’s specific needs. As an experienced groomer, I provide personalized one-on-one grooming that addresses everything from routine maintenance to specialized care for senior, medically compromised, fearful, and first-time puppies.",
  },
  {
    id: "about-philosophy",
    title: "My Philosophy",
    body: "My job isn’t to force your dog through the grooming process; it’s to adjust the experience to fit your dog’s needs. Some dogs require more than just a haircut; they need a groomer who has the patience and experience to handle their unique challenges. That’s exactly why Rainbow Paws Grooming was established in Brooklyn. Every appointment is focused on building trust and reducing stress so your dog feels more comfortable with grooming over time.",
  },
] as const

export default function AboutPage() {
  return (
    <div className="about-page">
      <PhotoShapeDefs />
      <section className="about-page__hero" aria-labelledby="about-page-title">
        <div className="about-page__hero-inner">
          <div className="about-page__hero-copy">
            <h1 id="about-page-title">Meet Wynter, your groomer.</h1>
            <p>
              Over 16 years of grooming, a veterinary technician background,
              and a studio built around patience.
            </p>
            <div className="about-page__actions">
              <Link
                className="home-hero-button home-hero-button-primary"
                href={primaryActions.booking.href}
              >
                {primaryActions.booking.label}
              </Link>
            </div>
          </div>

          <div className="about-page__portrait-wrap">
            <div className="home-hero-image-wrap about-page__portrait-stack">
              <div className="home-hero-rainbow home-hero-red">
                <div className="home-hero-rainbow home-hero-orange">
                  <div className="home-hero-rainbow home-hero-yellow">
                    <div className="home-hero-rainbow home-hero-green">
                      <div className="home-hero-rainbow home-hero-aqua">
                        <div className="home-hero-rainbow home-hero-blue">
                          <div className="home-hero-rainbow home-hero-violet">
                            <div className="home-hero-photo-frame">
                              <Image
                                className="home-hero-photo"
                                src={apronPhoto.src}
                                alt={apronPhoto.alt}
                                fill
                                priority
                                sizes="(max-width: 760px) 78vw, (max-width: 980px) 420px, 36vw"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <Accent pos={{ left: "18px", top: "20px" }} tilt={-50} size={12} color="var(--r3)">
                <BurstDoodle />
              </Accent>
              <Accent a={114} g={2} size={22} tilt={40}>
                <GroomingIllustration type="comb" size={110} decorative />
              </Accent>
              <Accent pos={{ left: "-8cqw", bottom: "4cqw" }} size={9} tilt={-20} color="var(--aqua)">
                <PawPrint />
              </Accent>
              <Accent pos={{ left: "-2cqw", bottom: "15cqw" }} size={6} tilt={-6} color="var(--aqua)" opacity={0.6}>
                <PawPrint />
              </Accent>
            </div>
          </div>
        </div>
      </section>

      <section
        className="about-page__story"
        aria-label="About Rainbow Paws Grooming"
      >
        <div className="about-page__story-inner">
          <div className="about-page__story-row">
            <PhotoFrame
              className="about-page__photo about-page__photo--second"
              shape="blob"
              accent="var(--r7)"
              backdrop="var(--r7)"
              src="/wynter/wynter-1.webp"
              alt="Wynter smiling beside a fluffy goldendoodle."
              sizes="(max-width: 980px) min(82vw, 420px), (max-width: 1200px) 40vw, 440px"
            >
              <Accent pos={{ left: "-5%", top: "4%" }} size={9} color="var(--r3)"><SparkleDoodle /></Accent>
              <Accent pos={{ left: "4%", top: "-7%" }} size={5} color="var(--r3)" minor><SparkleDoodle /></Accent>
              <Accent pos={{ right: "3%", top: "-2%" }} size={11} tilt={34} color="var(--aqua)"><BurstDoodle /></Accent>
              <Accent pos={{ right: "-8%", bottom: "4%" }} size={17} tilt={-134}>
                <GroomingIllustration type="brush" size={96} decorative />
              </Accent>
              <Accent pos={{ left: "-5%", bottom: "-3%" }} size={9} tilt={-18} color="var(--r7)"><PawPrint /></Accent>
              <Accent pos={{ right: "-5%", top: "44%" }} size={5} color="var(--r1)" minor><DiamondDoodle /></Accent>
            </PhotoFrame>

            <div className="about-page__story-copy">
              <h2>Why I started Rainbow Paws</h2>
              {/* Wynter's own sentences from the two former story sections, trimmed. */}
              <p>
                I created Rainbow Paws Grooming to offer something different from
                the fast-paced salon experience. At Rainbow Paws, grooming is never
                rushed. Every appointment is personalized and one-on-one, so I can
                focus entirely on your dog’s comfort, safety, and individual needs.
              </p>
              <p>
                My private, home-based studio is a calm, personalized space,
                perfect for dogs who are senior, medically compromised, fearful,
                or experiencing grooming for the first time. I believe every dog
                deserves to feel safe.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-page__sundae section-wave" aria-labelledby="about-sundae-title">
        <div className="about-page__sundae-inner">
          <div className="about-page__sundae-photos">
            <PhotoFrame
              className="about-page__photo about-page__photo--sundae"
              shape="wave"
              accent="var(--sundae-rainbow)"
              src={sundaePhoto.src}
              alt={sundaePhoto.alt}
              sizes="(max-width: 980px) min(78vw, 400px), 400px"
            >
            </PhotoFrame>

            <PhotoFrame
              className="about-page__sundae-snapshot"
              shape="wave"
              accent="var(--sundae-rainbow)"
              offset={[8, 8]}
              src={sundaeEventPhoto.src}
              alt={sundaeEventPhoto.alt}
              sizes="(max-width: 560px) 40vw, 210px"
            >
              <SundaeTag className="about-page__sundae-tag" />
            </PhotoFrame>
          </div>

          <div className="about-page__sundae-copy">
            <p className="about-page__note">The Rainbow Dog</p>
            <div className="about-page__sundae-heading">
              <h2 id="about-sundae-title">
                Meet{" "}
                <span className="about-page__brush-word">
                  Sundae
                  <BrushSwash className="about-page__brush" gradientId="about-sundae-brush" />
                </span>
              </h2>
              {/* The Rainbow Paws logo is Sundae. */}
              <Image
                className="about-page__sundae-mascot"
                src="/logo/rainbow-paws-dog-mark.png"
                alt="Sundae, drawn as the Rainbow Paws logo"
                width={76}
                height={98}
              />
            </div>
            {/* Wynter's own words, from her Instagram post about Sundae. */}
            <p>
              The name Rainbow Paws Grooming didn’t just come from Pride. It came from Sundae. From
              the way his colorful spirit brought joy, laughter, and comfort to everyone who met
              him. Especially children. Each new person called him “Rainbow Dog” without knowing
              that previous people called him that too.
            </p>
            <p>
              He made people smile without even trying. That’s the kind of feeling I want every dog
              and every owner to leave with after spending time with me. Not just a beautiful
              groom, but a little more happiness than they came in with.
            </p>
            <blockquote className="about-page__sundae-quote">
              <p>
                Rainbow Paws has always been his legacy as much as it is my business.
                <HeartDoodle className="about-page__sundae-heart" />
              </p>
            </blockquote>
          </div>
        </div>
      </section>

      <section
        className="about-page__areas section-rainbow"
        aria-labelledby="about-page-areas-title"
      >
        <div className="about-page__areas-inner">
          <div className="about-page__areas-copy">
            <h2 id="about-page-areas-title">Areas we serve</h2>
            <p>
              My studio is in East New York, and I’m a patient groomer for
              anxious dogs and dogs who aren’t groomed often. Clients travel
              from all over Brooklyn, including the neighborhoods below.
            </p>

            <ul className="about-page__area-list" aria-label="Neighborhoods clients travel from">
              {serviceAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>

            <PhotoFrame
              className="about-page__photo about-page__photo--community"
              shape="blob"
              accent="var(--r5)"
              src={houseCallPhoto.src}
              alt={houseCallPhoto.alt}
              sizes="(max-width: 980px) min(78vw, 360px), 340px"
            >
              <Accent a={-40} g={4} size={9} color="var(--r3)"><SparkleDoodle /></Accent>
              <Accent pos={{ left: "-7%", bottom: "8%" }} size={8} tilt={-20} color="var(--r5)"><PawPrint /></Accent>
            </PhotoFrame>
          </div>

          <div className="about-page__beliefs">
            {beliefs.map((belief) => (
              <section key={belief.title} className="about-page__belief" aria-labelledby={belief.id}>
                <h3 id={belief.id}>
                  <PawPrint className="about-page__belief-paw" />
                  {belief.title}
                </h3>
                <p>{belief.body}</p>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="about-page__social section-wave" aria-labelledby="about-social-title">
        <div className="about-page__social-inner">
          <div className="about-page__social-copy">
            <p className="section-note">Follow along</p>
            <h2 id="about-social-title">See it on video</h2>
            <p>
              Most of what I do is easier to show than tell. You can find first grooms,
              nervous pups, and color on Instagram and TikTok.
            </p>
            {instagram && (
              <a className="about-page__follow" href={instagram.href} target="_blank" rel="noreferrer">
                <SocialIcon label="Instagram" />
                Follow {instagram.handle}
              </a>
            )}
            {tiktok && (
              <a className="about-page__tiktok" href={tiktok.href} target="_blank" rel="noreferrer">
                <SocialIcon label="TikTok" />
                <span>{tiktok.handle} on TikTok</span>
              </a>
            )}
          </div>

          <ul className="about-page__reels">
            {reels.map((reel) => (
              <li key={reel.src}>
                <a href={reel.href} target="_blank" rel="noreferrer">
                  <Image src={reel.src} alt="" width={reel.width} height={reel.height} sizes="(max-width: 560px) 45vw, 180px" />
                  <span className="about-page__reel-play" aria-hidden="true" />
                  <span className="sr-only">Watch on Instagram: </span>
                  <span className="sr-only">{reel.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

    </div>
  )
}
