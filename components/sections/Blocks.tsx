import type { ReactNode } from 'react'
import type { Tone } from './types'

/** Large numbers that count up when they scroll into view. Motion: data-count. */
export function Counters({ items, tone = 'white' }: { items: { value: number; suffix?: string; label: string }[]; tone?: Tone }) {
  return (
    <section className={`sec tone-${tone}`}>
      <div className="w">
        <ul className="counters">
          {items.map((s) => (
            <li key={s.label} data-rise>
              <strong data-count={s.value} data-suffix={s.suffix || ''}>{s.value.toLocaleString('en-US')}{s.suffix}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Sticky title on the left, content on the right. */
export function Split({ title, children, tone = 'white' }: { title: string; children: ReactNode; tone?: Tone }) {
  return (
    <section className={`sec tone-${tone}`} data-chapter={title}>
      <div className="w split">
        <div className="split-aside" data-rise><h2>{title}</h2></div>
        <div data-rise>{children}</div>
      </div>
    </section>
  )
}
