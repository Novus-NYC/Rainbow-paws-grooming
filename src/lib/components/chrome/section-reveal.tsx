"use client"

import { usePathname } from "next/navigation"
import { useEffect } from "react"

/** A little longer than the CSS transition, then the attribute comes off so
 *  the element's own hover transitions work again. */
const DONE_MS = 900

/** The pieces of a section that fade separately: the columns or rows inside
 *  its content wrapper, or the wrapper itself when it holds only one thing. */
function piecesOf(section: Element) {
  return Array.from(section.children)
    .filter((child) => child instanceof HTMLElement && child.getAttribute("aria-hidden") !== "true")
    .flatMap((child) => {
      const inner = Array.from(child.children).filter((el) => el instanceof HTMLElement)
      return inner.length > 1 ? inner : [child]
    }) as HTMLElement[]
}

/** Fades section content in once as it scrolls into view. Only content that
 *  starts below the first screen is hidden, so heroes are never touched and
 *  nothing is hidden without JavaScript. Section backgrounds stay put.
 *  Gallery has its own photo reveal. */
export function SectionReveal() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (!("IntersectionObserver" in window)) return

    const timers: number[] = []
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const piece = entry.target
          observer.unobserve(piece)
          piece.setAttribute("data-reveal", "in")
          timers.push(window.setTimeout(() => piece.removeAttribute("data-reveal"), DONE_MS))
        })
      },
      { rootMargin: "0px 0px -15% 0px" },
    )

    const marked: HTMLElement[] = []
    document.querySelectorAll("main section").forEach((section) => {
      if (section.parentElement?.closest("section")) return
      if (section.querySelector("[data-gallery-reveal]")) return
      piecesOf(section).forEach((piece) => {
        // measured from the top of the page, so it holds even mid-scroll
        const top = piece.getBoundingClientRect().top + window.scrollY
        if (top < window.innerHeight) return
        piece.setAttribute("data-reveal", "wait")
        marked.push(piece)
        observer.observe(piece)
      })
    })

    return () => {
      observer.disconnect()
      timers.forEach((timer) => window.clearTimeout(timer))
      marked.forEach((piece) => piece.removeAttribute("data-reveal"))
    }
  }, [pathname])

  return null
}
