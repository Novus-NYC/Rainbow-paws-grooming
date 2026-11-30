"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { primaryActions } from "@/lib/data/business"
import { homepageGalleryItems } from "@/lib/data/gallery"

const galleryColors = [
  "var(--r1)",
  "var(--r3)",
  "var(--r5)",
  "var(--r7)",
  "var(--r2)",
] as const

/**
 * Paged strip: three whole cards per page on desktop, one on phones.
 * The last page lines up with the end of the strip, so seven cards page as
 * 1 to 3, 4 to 6, then 5 to 7, and no page is ever half empty.
 */
export function HomeGallery() {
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
    const pages = Math.ceil(homepageGalleryItems.length / perView)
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
      className="home-gallery section-rainbow"
      id="gallery"
      aria-labelledby="home-gallery-title"
    >
      <div className="home-gallery__inner">
        <header className="home-gallery__heading">
          <div>
            <p className="section-note">Recent work</p>
            <h2 id="home-gallery-title">Fresh from the studio</h2>
          </div>
          <Link className="home-gallery__button" href={primaryActions.gallery.href}>
            See the Full Gallery
          </Link>
        </header>

        <div
          className="home-gallery__carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Gallery photos"
        >
          <ul
            className="home-gallery__track"
            ref={trackRef}
            tabIndex={0}
            onScroll={syncPage}
            onKeyDown={handleKeyDown}
          >
            {homepageGalleryItems.map((item, index) => (
              <li
                className="home-gallery__card"
                key={item.title}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${homepageGalleryItems.length}: ${item.title}`}
              >
                <div
                  className="home-gallery__photo"
                  style={{ "--card-accent": galleryColors[index % galleryColors.length] } as React.CSSProperties}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 86vw, 340px"
                    loading="lazy"
                  />
                  {item.comparison && (
                    <>
                      <span className="home-gallery__photo-tag home-gallery__photo-tag--before" aria-hidden="true">
                        Before
                      </span>
                      <span className="home-gallery__photo-tag home-gallery__photo-tag--after" aria-hidden="true">
                        After
                      </span>
                    </>
                  )}
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ul>

          {pageCount > 1 && (
            <div className="home-gallery__controls">
              <button
                className="home-gallery__arrow"
                type="button"
                aria-label="Previous gallery photos"
                onClick={() => goTo(page - 1)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M15 5 8 12l7 7" />
                </svg>
              </button>

              <span className="carousel-counter" role="status">
                <span className="sr-only">Gallery page </span>
                {page + 1} / {pageCount}
              </span>

              <button
                className="home-gallery__arrow"
                type="button"
                aria-label="Next gallery photos"
                onClick={() => goTo(page + 1)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m9 5 7 7-7 7" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
