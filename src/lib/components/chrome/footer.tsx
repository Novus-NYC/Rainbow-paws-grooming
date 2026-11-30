import Link from "next/link"
import Image from "next/image"
import { businessInfo, navigation, openingDaysLabel, primaryActions } from "@/lib/data/business"
import { SocialIcon } from "@/lib/components/visuals/social-icons"

export default function Footer() {
  const address = businessInfo.address

  return (
    <footer className="site-footer section-rainbow">
      <div className="footer-inner">
        <div className="footer-lead">
          <h2>Give your dog a <em>calmer groom.</em></h2>
          <div className="footer-actions">
            <Link className="footer-button" href={primaryActions.booking.href}>
              {primaryActions.booking.label}
            </Link>
            <a className="footer-button footer-button-outline" href={businessInfo.phone.href}>
              Call {businessInfo.phone.display}
            </a>
          </div>
        </div>

        <div className="footer-columns">
          <div className="footer-about">
            <div className="footer-brand">
              <Image
                src="/logo/rainbow-paws-dog-mark.png"
                alt=""
                width={76}
                height={98}
              />
              <h3>{businessInfo.name}</h3>
            </div>
            <p className="footer-tagline">
              Private, home-based grooming for dogs who need extra patience and comfort.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h3>Explore</h3>
            <div className="footer-explore-links">
              {navigation.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>

          <div>
            <h3>Contact</h3>
            <a href={businessInfo.phone.href}>{businessInfo.phone.display}</a>
            <a href={address.mapsUrl} target="_blank" rel="noreferrer">
              {address.street}, {address.city}, {address.region} {address.postalCode}
            </a>
            <p>
              {openingDaysLabel ? `${openingDaysLabel}, ` : ""}
              {businessInfo.hours}
            </p>
            <div className="footer-socials">
              {businessInfo.socialLinks.map((item) => (
                <a
                  key={item.label}
                  className="footer-social-link"
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <SocialIcon label={item.label} />
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{String.fromCharCode(169)} {new Date().getFullYear()} {businessInfo.name}</span>
          <a href="https://novusnyc.org" target="_blank" rel="noreferrer">
            Made by Novus
          </a>
        </div>
      </div>
      <div className="footer-rainbow" aria-hidden="true" />
    </footer>
  )
}

