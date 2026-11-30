const rainbow = ["var(--r1)", "var(--r2)", "var(--r3)", "var(--r4)", "var(--r5)", "var(--r6)", "var(--r7)"]

/**
 * Painted rainbow stroke, borrowed from Wynter's flyer and report card.
 * Sits behind a word; use sparingly as a signature accent.
 * Rainbow by default; pass `color` for a single-color stroke.
 * `gradientId` must be unique on the page when using the rainbow.
 */
export function BrushSwash({
  className,
  color,
  gradientId = "brush-swash-gradient",
}: {
  className?: string
  color?: string
  gradientId?: string
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 320 44"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      {!color && (
        <defs>
          <linearGradient id={gradientId} x1="0" x2="1" y1="0" y2="0">
            {rainbow.map((stop, index) => (
              <stop key={stop} offset={`${(index / (rainbow.length - 1)) * 100}%`} stopColor={stop} />
            ))}
          </linearGradient>
        </defs>
      )}
      <path
        // style (not the fill attribute) so CSS variables such as var(--card-accent) resolve
        style={{ fill: color ?? `url(#${gradientId})` }}
        d="M6 22c12-9 40-14 78-15 52-2 104 1 150-1 30-1 58-3 78 1 7 2 7 9 1 12-6 3-20 3-27 6 9 2 14 6 6 9-18 6-62 3-104 4-48 1-96 3-136 1-22-1-40-2-45-7-3-4 2-7 10-9-9-1-14-4-11-1Z"
      />
      <path
        fill="#fff"
        opacity="0.35"
        d="M30 18c40-4 98-5 150-4 40 1 80 0 108 2-30 3-84 3-128 3-46 0-96 1-130-1Z"
      />
    </svg>
  )
}
