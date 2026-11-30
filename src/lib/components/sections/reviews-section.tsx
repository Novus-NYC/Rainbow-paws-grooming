"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { primaryActions } from "@/lib/data/business"
import { reviewSummary, reviews } from "@/lib/data/reviews"

/**
 * A "pet parent report card": Sundae signs off on a rainbow banner, and the
 * review cards hang like tags from a rainbow collar. Three cards per page on
 * desktop (one on phones), swipeable and paged with arrows like the homepage
 * gallery. Nine reviews page cleanly as 1 to 3, 4 to 6, 7 to 9.
 */
export function ReviewsSection({ showBooking = true }: { showBooking?: boolean }) {
  const trackRef = useRef<HTMLUListElement>(null)
  const [page, setPage] = useState(0)
  const [pageCount, setPageCount] = useState(1)

  function measure() {
    const track = trackRef.current
    const card = track?.firstElementChild as HTMLElement | null
    if (!track || !card) return null

    const gap = parseFloat(getComputedStyle(track).columnGap) || 0
    const step = card.offsetWidth + gap
    const perView = Math.max(1, Math.round((track.clientWidth + gap) / step))
    const pages = Math.ceil(reviews.length / perView)
    const maxScroll = track.scrollWidth - track.clientWidth

    return { track, step, perView, pages, maxScroll }
  }

  function syncPage() {
    const m = measure()
    if (!m) return

    const atEnd = m.track.scrollLeft >= m.maxScroll - 4
    const current = Math.round(m.track.scrollLeft / (m.step * m.perView))
    setPageCount(m.pages)
    setPage(atEnd ? m.pages - 1 : Math.min(m.pages - 1, current))
  }

  useEffect(() => {
    // ResizeObserver reports once on observe, which sets the first page count.
    const track = trackRef.current
    if (!track) return
    const observer = new ResizeObserver(syncPage)
    observer.observe(track)
    return () => observer.disconnect()
  }, [])

  function goTo(nextPage: number) {
    const m = measure()
    if (!m) return

    const target = (nextPage + m.pages) % m.pages
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    m.track.scrollTo({
      left: Math.min(target * m.perView * m.step, m.maxScroll),
      behavior: reduceMotion ? "auto" : "smooth",
    })
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLUListElement>) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault()
      goTo(page + (event.key === "ArrowLeft" ? -1 : 1))
    }
  }

  return (
    <section
      className="home-reviews section-wave"
      id="reviews"
      aria-labelledby="home-reviews-title"
    >
      <div className="home-reviews__inner">
        <header className="home-reviews__heading">
          <div className="home-reviews__title">
            {/* The Rainbow Paws logo is Sundae. */}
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
              {/* a star drawn in the same red pen */}
              <svg className="home-reviews__pen-star" viewBox="0 0 460 390" aria-hidden="true">
                <path d="M106 350 229 33l141 292L48 158l357-63-301 263" />
              </svg>
              <svg className="home-reviews__pen-oval" viewBox="0 0 220 76" preserveAspectRatio="none" aria-hidden="true">
                <path d="M118 6C62 3 9 15 6 38c-3 22 48 33 108 32 58-1 102-12 101-34C214 15 170 4 104 8" />
              </svg>
            </p>
            {showBooking && (
              <Link className="home-reviews__button" href={primaryActions.booking.href}>
                {primaryActions.booking.label}
              </Link>
            )}
          </div>
        </header>
      </div>

      {/* The collar the review tags hang from, edge to edge. */}
      <div className="home-reviews__collar" aria-hidden="true" />

      <div className="home-reviews__inner">
        <div
          className="home-reviews__carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Customer reviews"
        >
          <ul
            className="home-reviews__track"
            ref={trackRef}
            tabIndex={0}
            onScroll={syncPage}
            onKeyDown={handleKeyDown}
          >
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
            <div className="home-reviews__paging">
              <button
                className="home-reviews__arrow"
                type="button"
                aria-label="Previous reviews"
                onClick={() => goTo(page - 1)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M15 5 8 12l7 7" />
                </svg>
              </button>

              <span className="carousel-counter" role="status">
                <span className="sr-only">Reviews page </span>
                {page + 1} / {pageCount}
              </span>

              <button
                className="home-reviews__arrow"
                type="button"
                aria-label="Next reviews"
                onClick={() => goTo(page + 1)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m9 5 7 7-7 7" />
                </svg>
              </button>
            </div>

            <a className="home-reviews__google-link" href={reviewSummary.href} target="_blank" rel="noreferrer">
              Read all {reviewSummary.count} {reviewSummary.platform} reviews
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
