interface AvengersMarkProps {
  className?: string
}

export function AvengersMark({ className = 'avengers-mark' }: AvengersMarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 200"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" strokeWidth="6" />
      <circle cx="100" cy="100" r="78" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <path
        d="M62 148 L100 42 L138 148 M78 112 H122"
        fill="none"
        stroke="currentColor"
        strokeWidth="10"
        strokeLinejoin="miter"
      />
    </svg>
  )
}
