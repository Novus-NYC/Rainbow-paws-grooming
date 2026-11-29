"use client"

import { useRef, useState } from "react"

type GalleryShowMoreProps = {
  /** id of the photo grid this button expands */
  controls: string
  hiddenCount: number
  label: string
}

/**
 * Toggles the extra photos in one gallery category. The photos are
 * server-rendered; CSS hides `.gallery-category__entry--extra` until the
 * section carries data-expanded="true".
 */
export default function GalleryShowMore({ controls, hiddenCount, label }: GalleryShowMoreProps) {
  const [expanded, setExpanded] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)

  function toggle() {
    const next = !expanded
    const section = buttonRef.current?.closest<HTMLElement>(".gallery-category")
    section?.setAttribute("data-expanded", String(next))
    setExpanded(next)

    // Collapsing removes content above the button, so keep it in view.
    if (!next) {
      requestAnimationFrame(() => buttonRef.current?.scrollIntoView({ block: "nearest" }))
    }
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      className="gallery-category__more"
      aria-expanded={expanded}
      aria-controls={controls}
      onClick={toggle}
    >
      {expanded ? "Show fewer" : `Show ${hiddenCount} more`}
      <span className="sr-only"> {label} photos</span>
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d={expanded ? "m6 15 6-6 6 6" : "m6 9 6 6 6-6"} />
      </svg>
    </button>
  )
}
