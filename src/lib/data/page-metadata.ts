import type { Metadata } from "next"
import { businessInfo } from "@/lib/data/business"

export const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${businessInfo.name}: Wynter with a small dog inside a rainbow arch`,
} as const

export const sharedOpenGraph = {
  type: "website",
  siteName: businessInfo.name,
  locale: "en_US",
} as const

/**
 * Next.js replaces (not merges) openGraph per page and then drops the inherited
 * file-based image, so each page restates the shared fields and the share image.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string
  description: string
  path: `/${string}`
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...sharedOpenGraph,
      title: `${title} | ${businessInfo.shortName}`,
      description,
      url: path,
      images: [shareImage],
    },
    twitter: { card: "summary_large_image", images: [shareImage] },
  }
}
