import gsap from 'gsap'
import type Lenis from 'lenis'
import type { Tick } from './fields'

/** Shared by the engine and the homepage patterns. */
export type Kit = {
  off: Array<() => void>
  listen: (t: EventTarget, e: string, f: EventListener, o?: AddEventListenerOptions) => void
  desk: boolean
  reduce: boolean
  lenis: Lenis | null
  fields: Tick[]
  ctx: gsap.Context | null
}

/** Title lines drift apart and the hero content fades as it scrolls away. */
export function part(el: HTMLElement) {
  const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } })
  Array.from(el.querySelectorAll('h1 .ln>span')).forEach((s, i) => tl.to(s, { xPercent: [-18, 14, -8, 10][i % 4], ease: 'none' }, 0))
  tl.to(el.querySelectorAll('.in'), { opacity: 0, ease: 'power1.in' }, 0)
  const bg = el.querySelector('canvas.bg')
  if (bg) tl.to(bg, { scale: 1.2, yPercent: 10, ease: 'none' }, 0)
}
