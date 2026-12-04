import "./about.css"
import Link from "next/link"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/data/page-metadata"
import Image from "next/image"
import {
  businessInfo,
  apronPhoto,
  houseCallPhoto,
  primaryActions,
  sundaeEventPhoto,
  sundaePhoto,
} from "@/lib/data/business"
import { beliefs, reels, serviceAreas } from "@/lib/data/about"
import { BrushSwash } from "@/lib/components/visuals/brush-swash"
import { SundaeTag } from "@/lib/components/visuals/sundae-tag"
import { PawPrint, SocialIcon } from "@/lib/components/visuals/icons"
import { PhotoFrame, PhotoShapeDefs } from "@/lib/components/visuals/photo-frames"

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: "Over 16 years of grooming, a veterinary technician background, and a studio built around patience.",
  path: "/about",
})

const instagram = businessInfo.socialLinks.find((link) => link.label === "Instagram")
const tiktok = businessInfo.socialLinks.find((link) => link.label === "TikTok")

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
                className="site-button site-button-primary"
                href={primaryActions.booking.href}
              >
                {primaryActions.booking.label}
              </Link>
            </div>
          </div>

          <PhotoFrame
            className="about-page__hero-photo"
            shape="ripple"
            accent="var(--aqua)"
            src={apronPhoto.src}
            alt={apronPhoto.alt}
            sizes="(max-width: 980px) min(82vw, 400px), 420px"
            priority
          />
        </div>
      </section>

      <section
        className="about-page__story section-wave"
        aria-label="About Rainbow Paws Grooming"
      >
        <div className="about-page__story-inner">
          <div className="about-page__story-row">
            <PhotoFrame
              className="about-page__photo about-page__photo--second"
              shape="cutout"
              accent="var(--aqua)"
              src="/wynter/wynter-1.webp"
              alt="Wynter smiling beside a fluffy goldendoodle."
              sizes="(max-width: 980px) min(82vw, 420px), (max-width: 1200px) 40vw, 440px"
            />

            <div className="about-page__story-copy">
              <h2>Why I started Rainbow Paws</h2>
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
            />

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
            <p className="section-note">The Rainbow Dog</p>
            <div className="about-page__sundae-heading">
              <h2 id="about-sundae-title">
                Meet{" "}
                <span className="about-page__brush-word">
                  Sundae
                  <BrushSwash className="about-page__brush" gradientId="about-sundae-brush" />
                </span>
              </h2>
              <Image
                className="about-page__sundae-mascot"
                src="/logo/rainbow-paws-dog-mark.png"
                alt="Sundae, drawn as the Rainbow Paws logo"
                width={76}
                height={98}
              />
            </div>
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
              </p>
            </blockquote>
          </div>
        </div>
      </section>

      <section
        className="about-page__areas section-wave"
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
            />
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
              You can find first grooms, nervous pups, and color on Instagram and TikTok.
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
