"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { primaryActions } from "@/lib/data/business"
import { reviewSummary, reviews } from "@/lib/data/reviews"

const cardAccents = ["var(--r1)", "var(--r3)", "var(--r5)", "var(--r7)", "var(--r2)", "var(--r4)"] as const

/**
 * Three straight review cards per page on desktop (one on phones), paged with
 * arrows the same way as the homepage gallery. Nine reviews page cleanly as
 * 1 to 3, 4 to 6, 7 to 9.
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
          <div>
            <p className="section-note">Kind words</p>
            <h2 id="home-reviews-title">What pet parents say</h2>
          </div>
          <p className="home-reviews__google-summary">
            <span className="home-reviews__google-mark" aria-hidden="true">G</span>
            <span>
              {reviewSummary.rating} on {reviewSummary.platform} from {reviewSummary.count} reviews
            </span>
          </p>
        </header>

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
                style={{ "--card-accent": cardAccents[index % cardAccents.length] } as React.CSSProperties}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${reviews.length}: review by ${review.author}`}
              >
                <blockquote>{review.quote}</blockquote>
                <footer className="home-reviews__byline">
                  <p className="home-reviews__reviewer">{review.author}</p>
                  <span className="home-reviews__stars" aria-label="5 out of 5 stars">★★★★★</span>
                </footer>
              </li>
            ))}
          </ul>

          <div className="home-reviews__controls">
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
        </div>

        {showBooking && (
          <p className="home-reviews__booking">
            <Link className="home-reviews__button" href={primaryActions.booking.href}>
              {primaryActions.booking.label}
            </Link>
          </p>
        )}
      </div>
    </section>
  )
}
