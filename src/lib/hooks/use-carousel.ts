import { type KeyboardEvent, useCallback, useEffect, useRef, useState } from "react"

/**
 * Pages a horizontally scrolling list by however many whole cards fit. The last
 * page lines up with the end of the list, so no page is ever half empty.
 */
export function useCarousel(itemCount: number) {
  const trackRef = useRef<HTMLUListElement>(null)
  const [page, setPage] = useState(0)
  const [pageCount, setPageCount] = useState(1)

  const measure = useCallback(() => {
    const track = trackRef.current
    const card = track?.firstElementChild
    if (!track || !(card instanceof HTMLElement)) return null

    const gap = parseFloat(getComputedStyle(track).columnGap) || 0
    const step = card.offsetWidth + gap
    const perView = Math.max(1, Math.round((track.clientWidth + gap) / step))

    return {
      track,
      pageWidth: perView * step,
      pages: Math.ceil(itemCount / perView),
      maxScroll: track.scrollWidth - track.clientWidth,
    }
  }, [itemCount])

  const syncPage = useCallback(() => {
    const size = measure()
    if (!size) return

    const { track, pageWidth, pages, maxScroll } = size
    const atEnd = track.scrollLeft >= maxScroll - 4
    setPageCount(pages)
    setPage(atEnd ? pages - 1 : Math.min(pages - 1, Math.round(track.scrollLeft / pageWidth)))
  }, [measure])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    // The observer reports once on observe, which sets the first page count.
    const observer = new ResizeObserver(syncPage)
    observer.observe(track)
    return () => observer.disconnect()
  }, [syncPage])

  function goTo(nextPage: number) {
    const size = measure()
    if (!size) return

    const { track, pageWidth, pages, maxScroll } = size
    const target = (nextPage + pages) % pages
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    track.scrollTo({
      left: Math.min(target * pageWidth, maxScroll),
      behavior: reduceMotion ? "auto" : "smooth",
    })
  }

  function handleKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
    event.preventDefault()
    goTo(page + (event.key === "ArrowLeft" ? -1 : 1))
  }

  return {
    page,
    pageCount,
    goTo,
    trackProps: { ref: trackRef, tabIndex: 0, onScroll: syncPage, onKeyDown: handleKeyDown },
  }
}
