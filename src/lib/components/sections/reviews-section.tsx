"use client"

import "./reviews-section.css"
import Image from "next/image"
import { CarouselControls } from "@/lib/components/carousel/carousel-controls"
import { reviewSummary, reviews } from "@/lib/data/reviews"
import { useCarousel } from "@/lib/hooks/use-carousel"

export function ReviewsSection() {
  const { page, pageCount, goTo, trackProps } = useCarousel(reviews.length)

  return (
    <section
      className="home-reviews section-wave"
      id="reviews"
      aria-labelledby="home-reviews-title"
    >
      <div className="home-reviews__inner">
        <header className="home-reviews__heading">
          <div className="home-reviews__title">
            <Image
              className="home-reviews__mascot"
              src="/logo/rainbow-paws-dog-mark.png"
              alt=""
              width={76}
              height={98}
            />
            <h2 className="home-reviews__banner" id="home-reviews-title">
              <span className="home-reviews__brush">
                <span className="home-reviews__banner-label">Pet parent</span>
                Report card
              </span>
            </h2>
          </div>

          <div className="home-reviews__grade">
            <p className="home-reviews__overall">
              Overall: {reviewSummary.rating}
              <span className="sr-only"> out of 5 stars on {reviewSummary.platform}</span>
              <svg className="home-reviews__pen-star" viewBox="0 0 460 390" aria-hidden="true">
                <path d="M106 350 229 33l141 292L48 158l357-63-301 263" />
              </svg>
              <svg className="home-reviews__pen-oval" viewBox="0 0 220 76" preserveAspectRatio="none" aria-hidden="true">
                <path d="M118 6C62 3 9 15 6 38c-3 22 48 33 108 32 58-1 102-12 101-34C214 15 170 4 104 8" />
              </svg>
            </p>
          </div>
        </header>
      </div>

      <div className="home-reviews__collar" aria-hidden="true" />

      <div className="home-reviews__inner">
        <div
          className="home-reviews__carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Customer reviews"
        >
          <ul className="home-reviews__track" {...trackProps}>
            {reviews.map((review, index) => (
              <li
                className="home-reviews__card"
                key={review.author}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${reviews.length}: review by ${review.author}`}
              >
                <blockquote>{review.quote}</blockquote>
                <footer className="home-reviews__byline">
                  <p className="home-reviews__reviewer">{review.author}</p>
                  <span className="home-reviews__stars" role="img" aria-label="5 out of 5 stars">★★★★★</span>
                </footer>
              </li>
            ))}
          </ul>

          <div className="home-reviews__controls">
            <CarouselControls
              className="home-reviews__paging"
              label="reviews"
              page={page}
              pageCount={pageCount}
              goTo={goTo}
            />

            <a className="home-reviews__google-link" href={reviewSummary.href} target="_blank" rel="noreferrer">
              Read all {reviewSummary.count} {reviewSummary.platform} reviews
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
