import "./carousel-controls.css"
import { ChevronIcon } from "@/lib/components/visuals/icons"

type CarouselControlsProps = {
  className: string
  /** Names the arrows for screen readers, e.g. "reviews" gives "Next reviews". */
  label: string
  page: number
  pageCount: number
  goTo: (page: number) => void
}

export function CarouselControls({ className, label, page, pageCount, goTo }: CarouselControlsProps) {
  return (
    <div className={className}>
      <button className="carousel-arrow" type="button" aria-label={`Previous ${label}`} onClick={() => goTo(page - 1)}>
        <ChevronIcon direction="left" />
      </button>

      <span className="carousel-counter" role="status">
        <span className="sr-only">Page </span>
        {page + 1} / {pageCount}
      </span>

      <button className="carousel-arrow" type="button" aria-label={`Next ${label}`} onClick={() => goTo(page + 1)}>
        <ChevronIcon direction="right" />
      </button>
    </div>
  )
}
