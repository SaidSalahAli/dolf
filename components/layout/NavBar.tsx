'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { nav, contact, social } from '@/lib/data/site'

/**
 * Header: the logo, the name of the chapter being read, and two words on the right.
 * Once you scroll on a wide screen it moves to a thin rail on the right edge.
 * Chapters come from [data-chapter] on sections; the thin line under the bar is how far down the page you are.
 * The menu is a full-screen list of pages, one line of explanation each.
 */
export default function NavBar() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const [chapter, setChapter] = useState('')
  const bar = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = document.getElementById('nav')
    if (!el) return
    let raf = 0
    const wide = window.matchMedia('(min-width: 901px)')
    const read = () => {
      raf = 0
      const y = window.scrollY
      // On wide screens the header leaves the top and becomes a rail on the right once you scroll
      const side = y > 60 && wide.matches
      el.classList.toggle('side', side)
      el.classList.toggle('solid', y > 60 && !side)
      // The rail takes dark ink over light tones (white, sand, gulf) and white ink over navy
      if (side) {
        const under = document.elementsFromPoint(window.innerWidth - 38, window.innerHeight / 2).find((n) => !el.contains(n))
        const tone = (under?.closest('[class*="tone-"]')?.className.match(/tone-(\w+)/) || [])[1]
        el.classList.toggle('ink-dark', tone === 'white' || tone === 'sand' || tone === 'gulf')
      }
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (bar.current) bar.current.style.setProperty('--p', String(max > 0 ? Math.min(1, y / max) : 0))
      // The chapter is the last marked section whose top has passed a line a third of the way down the screen
      const line = window.innerHeight * 0.34
      let name = ''
      document.querySelectorAll<HTMLElement>('[data-chapter]').forEach((s) => {
        if (s.getBoundingClientRect().top <= line) name = s.dataset.chapter || ''
      })
      setChapter(name)
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(read) }
    read()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf) }
  }, [path])

  useEffect(() => { setOpen(false) }, [path])
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open)
    window.dispatchEvent(new CustomEvent('dolf:menu', { detail: open }))
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open])

  const isOn = (href: string) => path === href || path.startsWith(href + '/')

  return (
    <nav id="nav" aria-label="Main">
      <div className="w bar">
        <div className="nl">
          <Link className="brand" href="/" aria-label="Dolf Technologies, home">
            <img src="/logo-white.png" alt="Dolf Technologies" width={111} height={40} />
          </Link>
          <span className="chapter" aria-hidden="true">
            {chapter && <span key={chapter}>{chapter}</span>}
          </span>
        </div>
        <div className="nr">
          <Link className="talk" href="/contact">Talk to us</Link>
          <button className="menu-b" type="button" aria-expanded={open} aria-controls="menu-panel" onClick={() => setOpen((o) => !o)}>
            <span className="mb-i" aria-hidden="true"><i /><i /></span>
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
      <span className="progress" ref={bar} aria-hidden="true" />

      <div className="menu-panel" id="menu-panel" hidden={!open}>
        <div className="w">
          <ul className="menu-list">
            {[{ href: '/', label: 'Home', note: 'Where it starts.' }, ...nav].map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={(l.href === '/' ? path === '/' : isOn(l.href)) ? 'page' : undefined}>
                  <span className="ml"><span>{l.label}</span></span>
                  <span className="mn">{l.note}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="menu-foot">
            <Link href="/contact">Talk to us</Link>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
            {social.slice(0, 1).map((s) => <a key={s.href} href={s.href} rel="noopener noreferrer" target="_blank">{s.label}</a>)}
            <a href="#" lang="ar">العربية</a>
          </div>
        </div>
      </div>
    </nav>
  )
}
