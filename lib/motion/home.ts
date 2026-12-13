import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { makeYear } from './fields'
import { part, type Kit } from './part'

/* The homepage's own moments. Each is a pattern the engine calls in document order. */

const q = <T extends Element = HTMLElement>(root: ParentNode, s: string) => Array.from(root.querySelectorAll(s)) as T[]

/** Opening: the logo while the page loads, then strata open onto the hero and the title rises. */
export function homeHero(el: HTMLElement, k: Kit) {
  const root = document.documentElement
  if (k.reduce) { root.classList.remove('gated', 'pre'); return }
  const lines = q(el, 'h1 .ln>span'), row = q(el, '.hero-row'), nav = document.getElementById('nav')
  if (!k.desk) {
    root.classList.remove('gated', 'pre')
    gsap.timeline({ defaults: { ease: 'expo.out' } })
      .from(el.querySelector('canvas.bg'), { opacity: 0, duration: 2.2, ease: 'power2.out' })
      .fromTo(lines, { y: 0, yPercent: 110 }, { yPercent: 0, duration: 1.3, stagger: 0.1 }, 0.1)
      .fromTo(row, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1 }, 0.8)
    part(el)
    return
  }
  root.classList.add('gated')
  root.classList.remove('pre') // hand the hidden state from CSS to GSAP before it reads transforms
  gsap.set(lines, { y: 0, yPercent: 110 })
  gsap.set(row, { opacity: 0, y: 24 })
  if (nav) gsap.set(nav, { autoAlpha: 0 })
  k.lenis?.stop()
  const bar = gsap.timeline()
    .from(el.querySelector('.gate .gm'), { opacity: 0, y: 16, duration: 1, ease: 'power3.out' })
    .to(el.querySelector('.gate .gl b'), { scaleX: 0.85, duration: 2.4, ease: 'power1.out' }, 0.2)
  const loaded = document.readyState === 'complete' ? Promise.resolve() : new Promise<void>((r) => k.listen(window, 'load', () => r(), { once: true }))
  const ready = Promise.race([Promise.all([document.fonts ? document.fonts.ready : null, loaded]), new Promise((r) => setTimeout(r, 3500))])
  Promise.all([ready, new Promise((r) => setTimeout(r, 1600))]).then(() => {
    k.ctx?.add(() => {
      bar.kill()
      gsap.timeline({ onComplete: () => { root.classList.remove('gated'); k.lenis?.start(); ScrollTrigger.refresh() } })
        .to(el.querySelector('.gate .gl b'), { scaleX: 1, duration: 0.45, ease: 'power2.out' })
        .to(el.querySelector('.gate'), { opacity: 0, y: -24, duration: 0.6, ease: 'power2.in' }, '+=.1')
        .to(q(el, '.veil i'), { scaleY: 0, transformOrigin: (i: number) => (i < 10 ? 'top' : 'bottom'), duration: 1.1, ease: 'expo.inOut', stagger: { each: 0.045, from: 'center' } }, '-=.25')
        .to(lines, { yPercent: 0, stagger: 0.12, duration: 1.2, ease: 'expo.out' }, '-=.9')
        .to(row, { opacity: 1, y: 0, duration: 0.9, ease: 'power2.out' }, '-=.8')
        .to(nav, { autoAlpha: 1, duration: 0.6 }, '<')
    })
  })
  part(el)
}

/** Story: the year counts up in dots while the section takes each era's colour. */
export function homeStory(el: HTMLElement, k: Kit) {
  const eraLi = q<HTMLLIElement>(el, '.eras li')
  const ends = eraLi.map((li) => Number(li.dataset.to))
  const yrEl = el.querySelector('#yr')!, fill = el.querySelector('.fl')
  const theme = [
    { sb: '#E8DFCE', sf: '#0B1E3F', sm: '#56627A', sa: '#1B7FA3', ink: [11, 30, 63] },
    { sb: '#38B6D8', sf: '#071530', sm: 'rgba(7,21,48,.72)', sa: '#FFFFFF', ink: [7, 21, 48] },
    { sb: '#071530', sf: '#FFFFFF', sm: '#B8C3D8', sa: '#38B6D8', ink: [56, 182, 216] },
  ]
  const ink = { r: 11, g: 30, b: 63 }
  const year = makeYear(el.querySelector('#yrDots') as HTMLCanvasElement, ink, k.off)
  k.fields.push(year.tick)
  let cur = -1
  const setYear = (y: number) => {
    if (yrEl.textContent !== String(y)) { yrEl.textContent = String(y); year.set(String(y)) }
    const e = ends.findIndex((to) => y <= to)
    eraLi.forEach((li, i) => { li.classList.toggle('on', i <= e); li.classList.toggle('cur', i === e) })
    if (e === cur) return
    cur = e
    const th = theme[e], to: Record<string, string> = { '--sb': th.sb, '--sf': th.sf, '--sm': th.sm, '--sa': th.sa }
    if (k.reduce) {
      Object.entries(to).forEach(([p, v]) => el.style.setProperty(p, v))
      ink.r = th.ink[0]; ink.g = th.ink[1]; ink.b = th.ink[2]
    } else {
      gsap.to(el, { ...to, duration: 0.9, ease: 'power2.out' })
      gsap.to(ink, { r: th.ink[0], g: th.ink[1], b: th.ink[2], duration: 0.9 })
    }
  }
  if (k.reduce || !k.desk) { eraLi.forEach((li) => li.classList.add('on')); setYear(2026); return }
  setYear(2006)
  ScrollTrigger.create({
    trigger: el, start: 'top top', end: '+=200%', pin: el, scrub: true, anticipatePin: 1,
    onUpdate: (s) => { setYear(2006 + Math.round(s.progress * 20)); if (fill) gsap.set(fill, { scaleY: s.progress }) },
  })
}

/** AI Expert: one large verb per stage, on a staircase that climbs with the scroll. */
export function homeExpert(el: HTMLElement, k: Kit) {
  const reel = el.querySelector('.big-reel') as HTMLElement
  const words = Array.from(reel.children) as HTMLElement[]
  const n = el.querySelector('#exN')!, d = el.querySelector('#exD')!, line = el.querySelector('#exLine') as HTMLElement
  let cur = -1
  const set = (p: number) => {
    p = Math.min(1, Math.max(0, p))
    const tt = Math.min(0.9999, p) * 4, i = Math.floor(tt)
    const u = Math.min(1, Math.max(0, (tt - i - 0.2) / 0.6)), e = u * u * (3 - 2 * u), pos = i + e
    reel.style.transform = `translate(calc(${(-pos).toFixed(4)} * var(--step)),${(-pos).toFixed(4)}em)`
    line.style.transform = `scaleX(${p.toFixed(4)})`
    const s = Math.round(pos)
    if (s === cur) return
    cur = s
    words.forEach((w, j) => w.classList.toggle('on', j === s))
    n.textContent = `${s + 1}/5`
    d.textContent = words[s].dataset.d || ''
  }
  set(0)
  if (k.reduce || !k.desk) return
  ScrollTrigger.create({ trigger: el, start: 'top top', end: '+=260%', pin: el, scrub: 0.6, anticipatePin: 1, onUpdate: (s) => set(s.progress) })
}
