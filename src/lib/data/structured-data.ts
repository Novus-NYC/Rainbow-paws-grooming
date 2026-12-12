import { businessInfo, heroPortrait, siteUrl } from "@/lib/data/business"

/**
 * LocalBusiness JSON-LD built from the same data the site displays.
 * The Google rating is intentionally left out: Google does not show review
 * stars for a business's own reviews or ratings collected on other sites.
 * https://developers.google.com/search/docs/appearance/structured-data/review-snippet#guidelines
 */
export function localBusinessJsonLd() {
  const { name, description, phone, address, openingDays, hoursRange, socialLinks } = businessInfo

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteUrl}/#business`,
    name,
    description,
    url: siteUrl,
    telephone: phone.href.replace(/^tel:/, ""),
    image: `${siteUrl}${heroPortrait.src}`,
    logo: `${siteUrl}/logo/rainbow-paws-logo-transparent.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: "US",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [...openingDays],
        opens: hoursRange.opens,
        closes: hoursRange.closes,
      },
    ],
    sameAs: socialLinks.map((link) => link.href),
  }
}

/** Serialize for a <script> tag, escaping "<" so content cannot close the tag. */
export function toJsonLdScript(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}
