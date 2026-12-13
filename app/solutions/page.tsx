import type { Metadata } from 'next'
import { Hero } from '@/components/sections/Hero'
import { StackCards } from '@/components/sections/StackCards'
import { CtaBand } from '@/components/sections/CtaBand'
import { solutions } from '@/lib/data/site'

export const metadata: Metadata = {
  title: 'Solutions — Dolf Technologies',
  description: 'Programmes we have delivered for government, finance, energy, higher education and healthcare.',
}

export default function Page() {
  return (
    <>
      <main id="main">
        <Hero kicker="Solutions" title={['Work that runs', 'at national scale.']} lead="Six programmes. Client identities are withheld under confidentiality." />
        <StackCards
          cards={solutions.map((s, i) => ({ href: `/solutions/${s.slug}`, kicker: s.sector, meta: `${i + 1} of ${solutions.length}`, title: s.title, action: 'Read the case' }))}
        />
      </main>
      <CtaBand />
    </>
  )
}
