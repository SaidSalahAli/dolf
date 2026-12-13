import { Chars } from '../ui/Text'
import type { Tone } from './types'

export type Panel = { title: string; summary?: string; items?: string[] }

const cycle: Tone[] = ['white', 'sand', 'navy', 'gulf']

/**
 * A set of related items that travel sideways while the page scrolls down. Panel titles flip in
 * letter by letter and fill from outline to solid. Motion: data-m="hpanels".
 */
export function HorizontalPanels({ intro, lead, panels, id, chapter }: { intro: string[]; lead?: string; panels: Panel[]; id?: string; chapter?: string }) {
  return (
    <section className="hp tone-white" data-m="hpanels" id={id} data-chapter={chapter}>
      <div className="hz">
        <div className="track">
          <div className="panel intro">
            <h2>{intro.map((r, i) => <span key={i}><span className="row">{r}</span>{' '}</span>)}</h2>
            {lead && <p>{lead}</p>}
          </div>
          {panels.map((p, i) => (
            <article className={`panel tone-${cycle[i % cycle.length]}`} key={p.title}>
              <div>
                <Chars text={p.title} />
                {p.summary && <p className="sum">{p.summary}</p>}
              </div>
              {p.items && <ul>{p.items.map((it) => <li key={it}>{it}</li>)}</ul>}
            </article>
          ))}
        </div>
        <div className="bar" aria-hidden="true" />
      </div>
    </section>
  )
}
