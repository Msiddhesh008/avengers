import { useEffect, useRef } from 'react'

interface Ember {
  x: number
  y: number
  size: number
  speed: number
  drift: number
  alpha: number
}

function createEmbers(count: number, width: number, height: number): Ember[] {
  return Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    size: 1 + Math.random() * 2.4,
    speed: 0.25 + Math.random() * 0.7,
    drift: -0.35 + Math.random() * 0.7,
    alpha: 0.15 + Math.random() * 0.45,
  }))
}

export function EnergyField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) {
      return
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      return
    }

    const context = canvas.getContext('2d')
    if (!context) {
      return
    }

    let width = window.innerWidth
    let height = window.innerHeight
    let embers = createEmbers(40, width, height)
    let frame = 0
    let running = true

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      const ratio = window.devicePixelRatio || 1
      canvas.width = width * ratio
      canvas.height = height * ratio
      canvas.style.width = `${String(width)}px`
      canvas.style.height = `${String(height)}px`
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      embers = createEmbers(40, width, height)
    }

    const draw = () => {
      if (!running) {
        return
      }
      context.clearRect(0, 0, width, height)
      embers.forEach((ember) => {
        ember.y -= ember.speed
        ember.x += ember.drift
        if (ember.y < -4) {
          ember.y = height + 4
          ember.x = Math.random() * width
        }
        context.beginPath()
        context.fillStyle = `rgba(236, 29, 36, ${String(ember.alpha)})`
        context.arc(ember.x, ember.y, ember.size, 0, Math.PI * 2)
        context.fill()
      })
      frame = window.requestAnimationFrame(draw)
    }

    const onVisibility = () => {
      running = document.visibilityState === 'visible'
      if (running) {
        frame = window.requestAnimationFrame(draw)
      } else {
        window.cancelAnimationFrame(frame)
      }
    }

    resize()
    frame = window.requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      running = false
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <canvas ref={canvasRef} className="energy-field" aria-hidden="true" />
}
