import { Lines } from '../ui/Text'
import type { Step, Tone } from './types'

/**
 * A short sequence told one step at a time: the section holds still while each step lights up
 * and a large counter follows along. Motion: data-m="steps".
 */
export function PinnedSteps({ title, lead, steps, tone = 'navy', kicker }: { title: string | string[]; lead?: string; steps: Step[]; tone?: Tone; kicker?: string }) {
  return (
    <section className={`steps-sec tone-${tone}`} data-m="steps" data-chapter={kicker}>
      <div className="w pin">
        <div>
          {kicker && <span className="kicker">{kicker}</span>}
          <Lines as="h2" text={title} max={14} />
          {lead && <p className="lead">{lead}</p>}
          <span className="steps-n" aria-hidden="true" data-steps-n>01</span>
        </div>
        <ol className="steps">
          <span className="fl" aria-hidden="true" />
          {steps.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
