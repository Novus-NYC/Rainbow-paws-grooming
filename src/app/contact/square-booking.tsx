"use client"

import { useEffect, useState } from "react"

/** Square keeps drawing for a moment after the frame's load event. */
const SETTLE_MS = 1200
/** Never leave the placeholder up, even if the load event is missed. */
const FALLBACK_MS = 6000

/** The Square booking frame, with gray placeholder blocks while it loads.
 *  The placeholder never takes clicks, so it can't get in the way of booking. */
export function SquareBooking({ src }: { src: string }) {
  const [loaded, setLoaded] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), loaded ? SETTLE_MS : FALLBACK_MS)
    return () => window.clearTimeout(timer)
  }, [loaded])

  return (
    <div className="contact-page__square-surface">
      <iframe
        className="contact-page__square-frame"
        title="Rainbow Paws Grooming online appointments"
        src={src}
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-presentation allow-top-navigation-by-user-activation"
        allow="payment app.squareup.com"
        referrerPolicy="strict-origin-when-cross-origin"
        loading="lazy"
        onLoad={() => setLoaded(true)}
      />
      <div className={`square-skeleton${ready ? " is-ready" : ""}`} aria-hidden="true">
        <div className="square-skeleton__list">
          {[0, 1, 2, 3, 4].map((row) => (
            <div className="square-skeleton__row" key={row}>
              <span />
              <span />
              <span />
            </div>
          ))}
        </div>
        <div className="square-skeleton__side">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  )
}
