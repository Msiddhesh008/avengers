import { useEffect, useRef } from 'react'

export function RepulsorCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) {
      return
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isCoarse = window.matchMedia('(pointer: coarse)').matches
    if (reducedMotion || isCoarse) {
      return
    }

    document.body.classList.add('has-repulsor-cursor')

    const onMove = (event: MouseEvent) => {
      cursor.style.transform = `translate3d(${String(event.clientX)}px, ${String(event.clientY)}px, 0)`
    }

    window.addEventListener('pointermove', onMove, { passive: true })

    return () => {
      document.body.classList.remove('has-repulsor-cursor')
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <div ref={cursorRef} className="repulsor-cursor" aria-hidden="true">
      <span className="repulsor-cursor__ring" />
      <span className="repulsor-cursor__core" />
    </div>
  )
}
