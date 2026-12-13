import type { ReactNode } from 'react'
import { Logo } from '../ui/Logo'
import type { LogoItem } from '@/lib/data/logos'
import type { Tone } from './types'

/** Two rows of logos drifting in opposite directions; pauses on hover. Pure CSS motion. */
export function LogoMarquee({ logos, tone = 'sand', children }: { logos: LogoItem[]; tone?: Tone; children?: ReactNode }) {
  const half = Math.ceil(logos.length / 2)
  const rows = [logos.slice(0, half), logos.slice(half)]
  return (
    <section className={`sec tone-${tone}`} aria-label="Clients" data-chapter="Clients">
      {children && <div className="w">{children}</div>}
      {rows.map((row, r) => (
        <div className={`marquee${r ? ' rev' : ''}`} key={r}>
          <ul className="mq-track">
            {[...row, ...row].map((l, i) => (
              <li className="logo-cell" key={i} aria-hidden={i >= row.length ? true : undefined}>
                <Logo item={l} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}

/** Logos in a hairline grid, grouped under a sticky label; the name appears on hover. */
export function LogoWall({ groups, tone = 'white' }: { groups: { name: string; logos: LogoItem[] }[]; tone?: Tone }) {
  return (
    <section className={`sec tone-${tone}`}>
      <div className="w">
        {groups.map((g) => (
          <div className="wall-group" key={g.name} data-chapter={g.name}>
            <div className="wall-label" data-rise>
              <h3>{g.name}</h3>
              <span>{g.logos.length} {g.logos.length === 1 ? 'organisation' : 'organisations'}</span>
            </div>
            <ul className="wall">
              {g.logos.map((l, i) => (
                <li key={l.slug + i} data-rise>
                  <figure className="logo-cell">
                    <Logo item={l} />
                    <figcaption>{l.name}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
