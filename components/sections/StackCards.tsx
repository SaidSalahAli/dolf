import Link from 'next/link'
import type { ReactNode } from 'react'
import { Chars } from '../ui/Text'
import type { Tone } from './types'

export type Card = { href: string; kicker: string; meta?: string; title: string; action: string }

const cycle: Tone[] = ['navy', 'sand', 'gulf']

/**
 * Full-width cards that stack over each other while scrolling. Each card carries a halftone field,
 * and its title letters ride the same wave and step aside from the cursor. Motion: data-m="stack".
 */
export function StackCards({ title, lead, cards, tone = 'white', head }: { title?: string; lead?: string; cards: Card[]; tone?: Tone; head?: ReactNode }) {
  return (
    <section className={`sec tone-${tone}`} data-m="stack" data-chapter={title?.replace(/\.$/, '')}>
      <div className="w">
        {(title || head) && (
          <div className="sec-head">
            {title && <h2 data-rise>{title}</h2>}
            {lead && <p data-rise>{lead}</p>}
            {head}
          </div>
        )}
        <div>
          {cards.map((c, i) => (
            <Link className={`wc tone-${cycle[i % cycle.length]}`} href={c.href} key={c.href}>
              <div className="art" aria-hidden="true"><canvas /></div>
              <div className="tx">
                <span className="sec-k mv"><b>{c.kicker}</b>{c.meta && <><i /><span>{c.meta}</span></>}</span>
                <Chars text={c.title} letterClass="lt" wordClass="wo" />
                <span className="go mv"><span>{c.action}</span></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
