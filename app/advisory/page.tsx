import type { Metadata } from 'next'
import { Hero } from '@/components/sections/Hero'
import { Statement } from '@/components/sections/Statement'
import { HorizontalPanels } from '@/components/sections/HorizontalPanels'
import { PinnedSteps } from '@/components/sections/PinnedSteps'
import { CtaBand } from '@/components/sections/CtaBand'
import { advisory } from '@/lib/data/site'

export const metadata: Metadata = {
  title: 'Advisory — Dolf Technologies',
  description: 'Strategic advisory for the decisions that come before implementation.',
}

export default function Page() {
  return (
    <>
      <main id="main">
        <Hero kicker="Advisory" title={['Decide well', 'before you build.']} lead="Confidential, independent advisory for governments and enterprises across the GCC." />
        <Statement text={advisory.premise} />
        <HorizontalPanels chapter="Lines of advice" intro={['Six lines', 'of advice.']} panels={advisory.lines.map((l) => ({ title: l.title, summary: l.text }))} />
        <PinnedSteps kicker="How we engage" title={['Three ways', 'to work together.']} steps={advisory.tiers} />
      </main>
      <CtaBand />
    </>
  )
}
