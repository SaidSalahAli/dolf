import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { makeFlow, makeCard, type Tick } from './fields'
import { homeHero, homeStory, homeExpert } from './home'
import { part, type Kit } from './part'

/**
 * Motion engine. Every section declares its pattern with data-m="…"; the engine walks the page in
 * document order and wires each one, so pinned sections always account for the ones above them.
 *
 *   hero      title lines rise on load, part on scroll          components/sections/Hero
 *   words     sentence comes into focus word by word             components/sections/Statement, CtaBand
 *   steps     section holds while steps light up one by one      components/sections/PinnedSteps
 *   hpanels   panels travel sideways, titles flip in by letter   components/sections/HorizontalPanels
 *   stack     cards stack; halftone and letters ride one wave    components/sections/StackCards
 *   home-*    the homepage's own moments                         components/home
 *
 * Plus [data-rise] (fade up once), [data-count] (count up once) and canvas[data-flow] (shader).
 */

const palettes: Record<string, string[]> = {
  hero: ['#050F24', '#0B1E3F', '#38B6D8', '#E8DFCE'],
  gulf: ['#2C9FC2', '#38B6D8', '#7FD3EA', '#E8F6FB'],
}
const inks: Record<string, string> = {
  navy: 'rgba(56,182,216,.85)', deep: 'rgba(56,182,216,.85)', sand: 'rgba(11,30,63,.7)',
  gulf: 'rgba(255,255,255,.9)', white: 'rgba(11,30,63,.45)',
}
const toneOf = (el: Element) => (el.className.match(/tone-(\w+)/) || [])[1] || 'navy'
const q = <T extends Element = HTMLElement>(root: ParentNode, s: string) => Array.from(root.querySelectorAll(s)) as T[]

/* ---------------- patterns ---------------- */

function hero(el: HTMLElement) {
  const lines = q(el, 'h1 .ln>span')
  gsap.fromTo(lines, { y: 0, yPercent: 110 }, { yPercent: 0, stagger: 0.1, duration: 1.2, ease: 'expo.out', delay: 0.1 })
  gsap.fromTo(q(el, '.hero-row, .kicker'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1, delay: 0.5, ease: 'power2.out' })
  part(el)
}

function words(el: HTMLElement) {
  const target = el.querySelector('.say, h2') || el
  gsap.to(q(el, '.wd'), { opacity: 1, stagger: 1, ease: 'none', scrollTrigger: { trigger: target, start: 'top 82%', end: 'bottom 45%', scrub: true } })
}

function steps(el: HTMLElement, k: Kit) {
  const lis = q<HTMLLIElement>(el, '.steps li')
  const fill = el.querySelector('.fl'), num = el.querySelector('[data-steps-n]')
  const set = (i: number) => {
    lis.forEach((li, j) => { li.classList.toggle('on', j <= i); li.classList.toggle('cur', j === i) })
    if (num) num.textContent = String(i + 1).padStart(2, '0')
  }
  if (!k.desk) { lis.forEach((li) => li.classList.add('on')); return }
  set(0)
  ScrollTrigger.create({
    trigger: el, start: 'top top', end: '+=' + lis.length * 55 + '%', pin: el, scrub: true, anticipatePin: 1,
    onUpdate: (s) => { set(Math.min(lis.length - 1, Math.floor(s.progress * lis.length))); if (fill) gsap.set(fill, { scaleY: s.progress }) },
  })
}

function hpanels(el: HTMLElement, k: Kit) {
  if (!k.desk) return
  el.classList.add('kin')
  const tr = el.querySelector('.track') as HTMLElement
  const bar = el.querySelector('.bar')
  const dist = () => tr.scrollWidth - innerWidth
  const hz = gsap.to(tr, {
    x: () => -dist(), ease: 'none',
    scrollTrigger: {
      trigger: el, start: 'top top', end: () => '+=' + dist(), pin: el, scrub: 0.8, anticipatePin: 1, invalidateOnRefresh: true,
      onUpdate: (s) => { if (bar) gsap.set(bar, { scaleX: s.progress }) },
    },
  })
  gsap.to(q(el, '.intro .row'), { x: (i: number) => -(i + 1) * innerWidth * 0.07, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: () => '+=' + innerWidth * 0.6, scrub: true } })
  q(el, '.panel:not(.intro)').forEach((p) => {
    const ch = q(p, '.ch')
    const tc = getComputedStyle(p).getPropertyValue('--tc').trim() || getComputedStyle(p).color
    gsap.fromTo(ch, { yPercent: 110, rotateX: -95, opacity: 0 }, { yPercent: 0, rotateX: 0, opacity: 1, stagger: 0.04, ease: 'power3.out', scrollTrigger: { trigger: p, containerAnimation: hz, start: 'left 95%', end: 'left 40%', scrub: true } })
    gsap.to(ch, { color: tc, webkitTextStrokeColor: 'rgba(0,0,0,0)', stagger: 0.03, ease: 'none', scrollTrigger: { trigger: p, containerAnimation: hz, start: 'left 45%', end: 'left 5%', scrub: true } })
    gsap.from(q(p, '.sum, li'), { x: 120, opacity: 0, stagger: 0.08, ease: 'power2.out', scrollTrigger: { trigger: p, containerAnimation: hz, start: 'left 80%', end: 'left 25%', scrub: true } })
  })
}

function stack(el: HTMLElement, k: Kit) {
  if (!k.desk) return
  const cards = q(el, '.wc')
  cards.slice(0, -1).forEach((c, i) =>
    gsap.to(c, { scale: 0.92, opacity: 0.55, ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 100px', scrub: true } }),
  )
}

const patterns: Record<string, (el: HTMLElement, k: Kit) => void> = {
  hero, words, steps, hpanels, stack,
  'home-hero': homeHero, 'home-story': homeStory, 'home-expert': homeExpert,
}

/* ---------------- engine ---------------- */

export function initMotion(_: { home: boolean }): () => void {
  const root = document.documentElement
  const off: Array<() => void> = []
  const listen: Kit['listen'] = (t, e, f, o) => { t.addEventListener(e, f, o); off.push(() => t.removeEventListener(e, f, o)) }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const desk = matchMedia('(min-width: 901px) and (min-height: 560px)').matches
  const kit: Kit = { off, listen, desk, reduce, lenis: null, fields: [], ctx: null }
  root.classList.add('motion-ready')
  off.push(() => root.classList.remove('motion-ready', 'gated', 'pre'))

  // Living surfaces: shader backgrounds and halftone cards
  q<HTMLCanvasElement>(document, 'canvas[data-flow]').forEach((c) => kit.fields.push(makeFlow(c, palettes[c.dataset.flow || 'hero'] || palettes.hero, 0.75, off)))
  q(document, '[data-m="stack"] .wc').forEach((c) => kit.fields.push(makeCard(c, inks[toneOf(c)] || inks.navy, off)))

  if (reduce) {
    // Reduced motion: no smooth scroll, no pinning; every element in its final, readable state
    root.classList.remove('mo', 'gated', 'pre')
    q(document, '.steps li').forEach((li) => li.classList.add('on'))
    q(document, '[data-m^="home-"]').forEach((el) => patterns[el.dataset.m || '']?.(el, kit))
    return () => off.reverse().forEach((f) => f())
  }

  gsap.registerPlugin(ScrollTrigger)
  const tick = (_t: number, dt: number) => kit.fields.forEach((f) => f(Math.min(0.05, dt / 1000)))
  gsap.ticker.add(tick)
  off.push(() => gsap.ticker.remove(tick))

  const lenis = new Lenis({ lerp: 0.09 })
  kit.lenis = lenis
  lenis.on('scroll', ScrollTrigger.update)
  const raf = (t: number) => lenis.raf(t * 1000)
  gsap.ticker.add(raf)
  gsap.ticker.lagSmoothing(0)
  off.push(() => { gsap.ticker.remove(raf); lenis.destroy() })
  // The header's menu covers the page; hold the page still while it is open
  const onMenu = (e: Event) => ((e as CustomEvent<boolean>).detail ? lenis.stop() : lenis.start())
  window.addEventListener('dolf:menu', onMenu)
  off.push(() => window.removeEventListener('dolf:menu', onMenu))

  q<HTMLAnchorElement>(document, 'a[href^="#"]:not([href="#"])').forEach((a) =>
    listen(a, 'click', (e) => {
      const t = document.querySelector(a.getAttribute('href') || '')
      if (t) { e.preventDefault(); lenis.scrollTo(t as HTMLElement) }
    }),
  )

  const ctx = gsap.context(() => {
    // Sections in document order: pins are created top to bottom
    q(document, '[data-m]').forEach((el) => patterns[el.dataset.m || '']?.(el, kit))

    // One-off reveals, created after every pin so their positions are final
    ScrollTrigger.batch('[data-rise]', {
      start: 'top 88%', once: true,
      onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, stagger: 0.06, duration: 0.9, ease: 'power3.out', overwrite: true }),
    })
    q(document, '[data-count]').forEach((n) => {
      const end = Number(n.dataset.count), suffix = n.dataset.suffix || '', o = { v: 0 }
      n.textContent = '0' + suffix
      ScrollTrigger.create({
        trigger: n, start: 'top 88%', once: true,
        onEnter: () => gsap.to(o, { v: end, duration: 1.6, ease: 'power2.out', onUpdate: () => { n.textContent = Math.round(o.v).toLocaleString('en-US') + suffix } }),
      })
    })
  })
  kit.ctx = ctx
  off.push(() => ctx.revert())

  ScrollTrigger.sort()
  const refresh = () => ScrollTrigger.refresh()
  if (document.readyState !== 'complete') listen(window, 'load', refresh)
  document.fonts?.ready.then(refresh)

  return () => off.reverse().forEach((f) => f())
}
