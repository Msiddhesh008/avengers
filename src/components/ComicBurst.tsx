interface ComicBurstProps {
  className?: string
}

export function ComicBurst({ className = 'comic-burst' }: ComicBurstProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 400 400"
      aria-hidden="true"
      focusable="false"
    >
      <polygon
        points="200,8 232,92 318,48 278,128 392,148 292,188 368,262 268,236 278,352 200,268 122,352 132,236 32,262 108,188 8,148 122,128 82,48 168,92"
        fill="currentColor"
      />
    </svg>
  )
}
