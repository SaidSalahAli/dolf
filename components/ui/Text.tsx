import type { ElementType, ReactNode } from 'react'

/**
 * Text that motion can address. Screen readers get the plain sentence through aria-label;
 * the split pieces are hidden from them.
 */

/** Greedy split of a title into display lines of roughly `max` characters. */
export function toLines(text: string | string[], max = 16): string[] {
  if (Array.isArray(text)) return text
  const out: string[] = []
  let cur = ''
  for (const w of text.split(' ')) {
    if (cur && (cur + ' ' + w).length > max) { out.push(cur); cur = w } else cur = cur ? cur + ' ' + w : w
  }
  if (cur) out.push(cur)
  return out
}

/** Each line in its own mask, so it can rise into view. */
export function Lines({ text, as: Tag = 'h1', max, className }: { text: string | string[]; as?: ElementType; max?: number; className?: string }) {
  const lines = toLines(text, max)
  return (
    <Tag className={className} aria-label={lines.join(' ')}>
      {lines.map((l, i) => (
        <span className="ln" key={i} aria-hidden="true"><span>{l}</span></span>
      ))}
    </Tag>
  )
}

/** Each word in its own span, for read-along sentences. */
export function Words({ text, as: Tag = 'p', className, id }: { text: string; as?: ElementType; className?: string; id?: string }) {
  return (
    <Tag className={className} id={id} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} aria-hidden="true"><span className="wd">{w}</span>{' '}</span>
      ))}
    </Tag>
  )
}

/** Each letter in its own span, words kept together, for titles that flip in letter by letter. */
export function Chars({ text, as: Tag = 'h3', className, letterClass = 'ch', wordClass = 'wo' }: { text: string; as?: ElementType; className?: string; letterClass?: string; wordClass?: string }) {
  return (
    <Tag className={className} aria-label={text}>
      <span aria-hidden="true">
        {text.split(' ').map((w, i) => (
          <span key={i}>
            <span className={wordClass}>{[...w].map((c, j) => <span className={letterClass} key={j}>{c}</span>)}</span>{' '}
          </span>
        ))}
      </span>
    </Tag>
  )
}

/** Small markup for long text: "## " heading, "- " list item, plain lines are paragraphs. */
export function Prose({ text }: { text: string }) {
  const blocks: ReactNode[] = []
  let list: string[] = []
  const flush = () => {
    if (list.length) blocks.push(<ul key={blocks.length}>{list.map((li, i) => <li key={i}>{li}</li>)}</ul>)
    list = []
  }
  for (const raw of text.split('\n')) {
    const line = raw.trim()
    if (line.startsWith('- ')) { list.push(line.slice(2)); continue }
    flush()
    if (!line) continue
    blocks.push(line.startsWith('## ') ? <h2 key={blocks.length}>{line.slice(3)}</h2> : <p key={blocks.length}>{line}</p>)
  }
  flush()
  return <div className="prose">{blocks}</div>
}
