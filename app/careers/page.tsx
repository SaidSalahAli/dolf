import type { Metadata } from 'next'
import { Hero } from '@/components/sections/Hero'
import { Statement } from '@/components/sections/Statement'
import { CtaBand } from '@/components/sections/CtaBand'
import { about } from '@/lib/data/site'

export const metadata: Metadata = { title: 'Careers — Dolf Technologies', description: 'Open roles at Dolf Technologies.' }

export default function Page() {
  return (
    <>
      <main id="main">
        <Hero kicker="Careers" title={['No open roles', 'right now.']} lead="New roles are posted here when they open." />
        <Statement text={about.vision} />
      </main>
      <CtaBand />
    </>
  )
}
