import type { ReactNode } from 'react'
import { Words } from '../ui/Text'
import type { Tone } from './types'

/** One sentence that comes into focus word by word as it is read. Motion: data-m="words". */
export function Statement({ text, tone = 'sand', kicker, children, id, chapter = kicker }: { text: string; tone?: Tone; kicker?: string; children?: ReactNode; id?: string; chapter?: string }) {
  return (
    <section className={`sec tone-${tone}`} data-m="words" id={id} data-chapter={chapter}>
      <div className="w">
        {kicker && <span className="kicker">{kicker}</span>}
        <Words className="say" text={text} />
        {children && <div className="after">{children}</div>}
      </div>
    </section>
  )
}
