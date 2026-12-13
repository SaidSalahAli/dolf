import type { ReactNode } from 'react'
import { Lines } from '../ui/Text'

/**
 * Page opening. Moving shader background, title lines that rise in on load and part on scroll.
 * Motion: data-m="hero" (lib/motion/engine.ts). Background: data-flow="hero".
 */
export function Hero({ kicker, title, lead, actions, max = 14 }: { kicker?: string; title: string | string[]; lead?: string; actions?: ReactNode; max?: number }) {
  return (
    <header className="hero tone-deep" data-m="hero" data-chapter={kicker}>
      <canvas className="bg" data-flow="hero" aria-hidden="true" />
      <div className="shade" />
      <div className="w in">
        {kicker && <span className="kicker">{kicker}</span>}
        <Lines text={title} max={max} />
        {(lead || actions) && (
          <div className="hero-row">
            {lead ? <p className="lead">{lead}</p> : <span />}
            {actions && <div className="hero-cta">{actions}</div>}
          </div>
        )}
      </div>
    </header>
  )
}
