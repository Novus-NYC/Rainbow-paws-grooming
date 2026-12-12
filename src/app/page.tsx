import "@/lib/components/home/home-sections.css"
import { HomeHero } from "@/lib/components/home/home-hero"
import { TrustBanner } from "@/lib/components/home/trust-banner"
import { HomeAbout } from "@/lib/components/home/home-about"
import { HomeServices } from "@/lib/components/home/home-services"
import { HomeGallery } from "@/lib/components/home/home-gallery"
import { ReviewsSection } from "@/lib/components/sections/reviews-section"
import { HomeFaqs } from "@/lib/components/home/home-faqs"

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <TrustBanner />
      <HomeAbout />
      <HomeGallery />
      <ReviewsSection />
      <HomeServices />
      <HomeFaqs />
    </>
  )
}
