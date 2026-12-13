import type { Metadata } from 'next'
import Link from 'next/link'
import { Hero } from '@/components/sections/Hero'
import { Statement } from '@/components/sections/Statement'
import { PinnedSteps } from '@/components/sections/PinnedSteps'
import { Counters } from '@/components/sections/Blocks'
import { LogoMarquee } from '@/components/sections/Logos'
import { CtaBand } from '@/components/sections/CtaBand'
import { about } from '@/lib/data/site'
import { clients } from '@/lib/data/logos'

export const metadata: Metadata = {
  title: 'About — Dolf Technologies',
  description: 'Twenty years of engineering capability, from Khobar to the GCC and MENA.',
}

export default function Page() {
  return (
    <>
      <main id="main">
        <Hero kicker="About us, since 2006" title={['Twenty years', 'of engineering', 'capability.']} lead="From Khobar to a capability partner for the GCC and MENA." />
        <Statement text={about.who} />
        <Counters items={about.stats} />
        <PinnedSteps kicker="How we work" title={['Five principles', 'behind every', 'engagement.']} steps={about.principles} />
        <LogoMarquee logos={clients}>
          <p className="wall-intro">Some of the institutions we work with. <Link className="link" href="/clients">See all clients</Link></p>
        </LogoMarquee>
        <Statement tone="navy" text={about.vision} chapter="Vision" />
      </main>
      <CtaBand />
    </>
  )
}
