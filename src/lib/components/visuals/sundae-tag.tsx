/**
 * Sundae's blue bone-shaped name tag, drawn from the real tag in Wynter's photos.
 * Decorative: the surrounding heading already names him.
 */
export function SundaeTag({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 132 84" aria-hidden="true" focusable="false">
      {/* split ring the tag hangs from */}
      <circle cx="66" cy="20" r="9" fill="none" stroke="#b9c3cc" strokeWidth="3.5" />
      <g transform="translate(0 20)">
        <g fill="#2d6cb5" stroke="#1f4f88" strokeWidth="2">
          <circle cx="18" cy="17" r="15" />
          <circle cx="18" cy="45" r="15" />
          <circle cx="114" cy="17" r="15" />
          <circle cx="114" cy="45" r="15" />
        </g>
        <rect x="16" y="9" width="100" height="44" rx="6" fill="#2d6cb5" />
        <text
          x="66"
          y="38"
          fill="#dbe7f4"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontSize="19"
          letterSpacing="1.5"
          textAnchor="middle"
        >
          SUNDAE
        </text>
      </g>
    </svg>
  )
}
