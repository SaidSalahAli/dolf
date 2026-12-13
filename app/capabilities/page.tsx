import type { Metadata } from 'next'
import { Hero } from '@/components/sections/Hero'
import { HorizontalPanels } from '@/components/sections/HorizontalPanels'
import { Statement } from '@/components/sections/Statement'
import { CtaBand } from '@/components/sections/CtaBand'
import { Button } from '@/components/ui/Button'
import { domains } from '@/lib/data/site'

export const metadata: Metadata = {
  title: 'Capabilities — Dolf Technologies',
  description: 'Ten capabilities in four domains: intelligence and data, platforms and systems, human capability, transformation and assurance.',
}

export default function Page() {
  return (
    <>
      <main id="main">
        <Hero kicker="Capabilities" title={['Four domains.', 'One system.']} lead="Ten capabilities that can be delivered alone or as one national programme." />
        <HorizontalPanels
          intro={['What we', 'bring to', 'a programme.']}
          lead="Scroll to move through the four domains."
          panels={domains.map((d) => ({ title: d.title, summary: d.summary, items: d.items }))}
        />
        <Statement tone="navy" text="Strategic advisory runs across all four: the decisions that come before anything is built.">
          <Button href="/advisory">Explore advisory</Button>
        </Statement>
      </main>
      <CtaBand />
    </>
  )
}
