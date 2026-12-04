import "./globals.css"
import "@/lib/components/chrome/site-chrome.css"
import Navbar from "@/lib/components/chrome/navbar"
import { SectionReveal } from "@/lib/components/chrome/section-reveal"
import Footer from "@/lib/components/chrome/footer"
import { businessInfo, siteUrl } from "@/lib/data/business"
import { sharedOpenGraph } from "@/lib/data/page-metadata"
import { localBusinessJsonLd, toJsonLdScript } from "@/lib/data/structured-data"
import { Caveat, Figtree, Fraunces } from "next/font/google"
import type { Metadata } from "next"

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["SOFT", "WONK"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
})

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-figtree",
  display: "swap",
})

const caveat = Caveat({
  subsets: ["latin"],
  weight: "600",
  variable: "--font-caveat",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: businessInfo.name,
    template: `%s | ${businessInfo.shortName}`,
  },
  description: businessInfo.description,
  alternates: { canonical: "/" },
  openGraph: {
    ...sharedOpenGraph,
    title: businessInfo.name,
    description: businessInfo.description,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: "/logo/rainbow-paws-dog-mark.png",
    // Listed explicitly: a config `icons` object stops Next from linking app/apple-icon.tsx on its own.
    apple: [{ url: "/apple-icon", sizes: "180x180", type: "image/png" }],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      // Without this, Next smooth-scrolls between pages instead of jumping to the top.
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${figtree.variable} ${caveat.variable}`}
    >
      <body className="min-h-screen flex flex-col font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: toJsonLdScript(localBusinessJsonLd()) }}
        />
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <SectionReveal />
      </body>
    </html>
  )
}
