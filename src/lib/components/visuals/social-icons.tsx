/** Brand glyphs for the social links (footer and the About video section). */
export function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M16.6 3c.3 2.2 1.6 3.7 3.9 3.9v3.1c-1.3.1-2.5-.3-3.8-1.1v5.9c0 3.6-2.5 5.7-5.5 5.7-3.1 0-5.5-2.4-5.5-5.4 0-3.3 2.8-5.8 6.2-5.3v3.2c-1.5-.5-3 .4-3 2 0 1.2.9 2.1 2.1 2.1 1.3 0 2.2-1 2.2-2.4V3z" />
    </svg>
  )
}

export function SocialIcon({ label }: { label: string }) {
  return label === "Instagram" ? <InstagramIcon /> : <TikTokIcon />
}
