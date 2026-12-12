import type { SVGProps } from "react"

type IconProps = SVGProps<SVGSVGElement>

function LineIcon({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  )
}

export function PawPrint({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <ellipse cx="5.2" cy="8.6" rx="2.3" ry="3" transform="rotate(-22 5.2 8.6)" />
      <ellipse cx="9.8" cy="4.6" rx="2.3" ry="3.1" transform="rotate(-7 9.8 4.6)" />
      <ellipse cx="15.2" cy="4.8" rx="2.3" ry="3.1" transform="rotate(8 15.2 4.8)" />
      <ellipse cx="19.4" cy="8.9" rx="2.3" ry="3" transform="rotate(23 19.4 8.9)" />
      <path d="M12 9.6c-3.9 0-7.3 4.4-7.3 7.7 0 2 1.5 3.2 3.5 2.5.9-.3 1.8-.8 3.8-.8s2.9.5 3.8.8c2 .7 3.5-.5 3.5-2.5 0-3.3-3.4-7.7-7.3-7.7Z" />
    </svg>
  )
}

export function ClockIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </LineIcon>
  )
}

export function StethoscopeIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <path d="M6 4v5a4 4 0 0 0 8 0V4" />
      <path d="M10 13v2a5 5 0 0 0 10 0v-2" />
      <circle cx="20" cy="11" r="2" />
    </LineIcon>
  )
}

export function HouseIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <path d="M3 11 12 4l9 7" />
      <path d="M5 10v10h14V10" />
      <path d="M10 20v-5h4v5" />
    </LineIcon>
  )
}

export function PinIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <path d="M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </LineIcon>
  )
}

export function PhoneIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <path
        d="M6.6 3.8 9.2 7a2 2 0 0 1-.2 2.7l-1.2 1.2a15 15 0 0 0 5.3 5.3l1.2-1.2a2 2 0 0 1 2.7-.2l3.2 2.6a2 2 0 0 1 .4 2.7l-.8 1.1a3 3 0 0 1-3.1 1.2C9.8 20.8 3.2 14.2 1.6 7.3a3 3 0 0 1 1.2-3.1l1.1-.8a2 2 0 0 1 2.7.4Z"
        transform="translate(1 -1) scale(.92)"
      />
    </LineIcon>
  )
}

export function MessageIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-4 3.5V17H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" />
      <path d="M8 10h8M8 13h5" />
    </LineIcon>
  )
}

export function InfoIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5m0-8h.01" />
    </LineIcon>
  )
}

export function ChevronIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={direction === "left" ? "M15 5 8 12l7 7" : "m9 5 7 7-7 7"} />
    </svg>
  )
}

export function SocialIcon({ label }: { label: string }) {
  if (label === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M16.6 3c.3 2.2 1.6 3.7 3.9 3.9v3.1c-1.3.1-2.5-.3-3.8-1.1v5.9c0 3.6-2.5 5.7-5.5 5.7-3.1 0-5.5-2.4-5.5-5.4 0-3.3 2.8-5.8 6.2-5.3v3.2c-1.5-.5-3 .4-3 2 0 1.2.9 2.1 2.1 2.1 1.3 0 2.2-1 2.2-2.4V3z" />
    </svg>
  )
}
