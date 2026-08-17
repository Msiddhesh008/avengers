import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MOBILE_MAX_WIDTH, PIN_END_DESKTOP, PIN_END_MOBILE } from '../constants/labels'

gsap.registerPlugin(ScrollTrigger)

function getPinEnd(): string {
  return window.innerWidth < MOBILE_MAX_WIDTH ? PIN_END_MOBILE : PIN_END_DESKTOP
}

function animateIntroLoad(): void {
  const letters = document.querySelectorAll('.intro__letter')
  const mark = document.querySelector('.intro__mark')
  const burst = document.querySelector('.intro__burst')
  const flash = document.querySelector('.intro__flash')
  const meta = document.querySelectorAll('.intro__meta')

  gsap.from(flash, { opacity: 0.7, duration: 0.35, ease: 'power2.out' })
  gsap.from(mark, { scale: 1.4, opacity: 0, duration: 0.9, ease: 'power3.out' })
  gsap.from(burst, { scale: 0.5, opacity: 0, rotate: -16, duration: 0.8, ease: 'power3.out' })
  gsap.from(letters, {
    yPercent: 80,
    opacity: 0,
    stagger: 0.04,
    duration: 0.55,
    ease: 'power3.out',
    delay: 0.08,
  })
  gsap.from(meta, { opacity: 0, y: 18, stagger: 0.07, duration: 0.5, delay: 0.2, ease: 'power3.out' })
}

function animateIntroScroll(): void {
  const intro = document.querySelector('.intro')
  if (!intro) {
    return
  }

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: intro,
      start: 'top top',
      end: '+=120%',
      pin: true,
      scrub: 1,
    },
  })

  timeline
    .fromTo('.intro__bg', { scale: 1 }, { scale: 1.2, ease: 'none' }, 0)
    .fromTo('.intro__mark', { rotate: 0, scale: 1, opacity: 0.28 }, { rotate: 12, scale: 1.3, opacity: 0, ease: 'none' }, 0)
    .fromTo('.intro__burst', { scale: 1, opacity: 0.16 }, { scale: 2.2, opacity: 0, ease: 'none' }, 0)
    .fromTo(
      '.intro__letter',
      { yPercent: 0, opacity: 1 },
      { yPercent: -70, opacity: 0, stagger: 0.03, ease: 'none' },
      0,
    )
    .fromTo('.intro__content', { y: 0, opacity: 1 }, { y: -28, opacity: 0, ease: 'none' }, 0)
}

function animateNameGlitch(name: Element): void {
  gsap.fromTo(
    name,
    { y: 48, opacity: 0, clipPath: 'inset(100% 0 0 0)' },
    {
      y: 0,
      opacity: 1,
      clipPath: 'inset(0% 0 0 0)',
      ease: 'none',
      scrollTrigger: {
        trigger: name.closest('.character-scene'),
        start: 'top top',
        end: '+=40%',
        scrub: 1,
      },
    },
  )

  gsap.fromTo(
    name,
    { textShadow: '0 0 0 transparent' },
    {
      keyframes: [
        { textShadow: '3px 0 #3b82f6, -3px 0 #ec1d24', duration: 0.08 },
        { textShadow: '-2px 0 #3b82f6, 2px 0 #ec1d24', duration: 0.08 },
        { textShadow: '0 0 24px rgba(236, 29, 36, 0.45)', duration: 0.12 },
      ],
      scrollTrigger: {
        trigger: name.closest('.character-scene'),
        start: 'top 20%',
        toggleActions: 'play none none reverse',
      },
    },
  )
}

function animateCharacterScene(scene: HTMLElement, pinEnd: string): void {
  const media = scene.querySelector('.character-scene__media')
  const name = scene.querySelector('.character-scene__name')
  const reveals = scene.querySelectorAll('.character-scene__reveal')
  const hud = scene.querySelector('.scene-hud')

  gsap.set(media, { scale: 1.15, xPercent: -4 })
  gsap.set(reveals, { y: 28, opacity: 0 })
  gsap.set(hud, { opacity: 0 })

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: scene,
      start: 'top top',
      end: pinEnd,
      pin: true,
      scrub: 1,
      anticipatePin: 1,
    },
  })

  timeline
    .to(media, { scale: 1, xPercent: 0, ease: 'none' }, 0)
    .to(hud, { opacity: 1, ease: 'none' }, 0.05)
    .to(reveals, { y: 0, opacity: 1, stagger: 0.06, ease: 'none' }, 0.18)

  if (name) {
    animateNameGlitch(name)
  }
}

function animateCharacterScenes(): void {
  const pinEnd = getPinEnd()
  const scenes = gsap.utils.toArray<HTMLElement>('.character-scene')
  scenes.forEach((scene) => {
    animateCharacterScene(scene, pinEnd)
  })
}

function animateStamps(): void {
  const stamps = gsap.utils.toArray<HTMLElement>('.section-heading__stamp')
  stamps.forEach((stamp) => {
    gsap.fromTo(
      stamp,
      { scale: 2.2, rotate: -18, opacity: 0 },
      {
        scale: 1,
        rotate: -8,
        opacity: 0.9,
        duration: 0.55,
        ease: 'back.out(1.8)',
        scrollTrigger: {
          trigger: stamp,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      },
    )
  })
}

function animateTeamGrid(): void {
  gsap.set('.team-card', { opacity: 0, y: 40 })
  ScrollTrigger.batch('.team-card', {
    start: 'top 85%',
    onEnter: (batch) => {
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        stagger: 0.08,
        duration: 0.7,
        ease: 'power2.out',
        overwrite: true,
      })
    },
  })
}

function animateHeadings(): void {
  const headings = gsap.utils.toArray<HTMLElement>('.section-heading')
  headings.forEach((heading) => {
    gsap.from(heading.querySelector('.section-heading__title'), {
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: heading,
        start: 'top 80%',
      },
    })
  })
}

function syncProgressRail(): void {
  const dots = gsap.utils.toArray<HTMLElement>('.progress-rail__dot')
  const scenes = gsap.utils.toArray<HTMLElement>('.character-scene')

  scenes.forEach((scene) => {
    const id = scene.dataset.character
    ScrollTrigger.create({
      trigger: scene,
      start: 'top center',
      end: 'bottom center',
      onToggle: (self) => {
        if (!self.isActive) {
          return
        }
        dots.forEach((dot) => {
          dot.classList.toggle('is-active', dot.dataset.target === id)
        })
      },
    })
  })
}

export function useGsapScroll(): void {
  useLayoutEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      return
    }

    const ctx = gsap.context(() => {
      animateIntroLoad()
      animateIntroScroll()
      animateCharacterScenes()
      animateTeamGrid()
      animateHeadings()
      animateStamps()
      syncProgressRail()
    })

    const onLoad = () => {
      ScrollTrigger.refresh()
    }
    window.addEventListener('load', onLoad)

    return () => {
      window.removeEventListener('load', onLoad)
      ctx.revert()
    }
  }, [])
}
