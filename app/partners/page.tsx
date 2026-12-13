import type { Metadata } from 'next'
import { Hero } from '@/components/sections/Hero'
import { LogoWall } from '@/components/sections/Logos'
import { CtaBand } from '@/components/sections/CtaBand'
import { partners } from '@/lib/data/logos'

export const metadata: Metadata = {
  title: 'Partners — Dolf Technologies',
  description: 'The technology partners we build and deliver with.',
}

export default function Page() {
  return (
    <>
      <main id="main">
        <Hero kicker="Partners" title={['The technology', 'we build with.']} lead="Global platforms, engineered for the Kingdom." />
        <LogoWall groups={[{ name: 'Technology partners', logos: partners }]} />
      </main>
      <CtaBand />
    </>
  )
}
