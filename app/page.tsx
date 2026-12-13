import Link from 'next/link'
import { HomeHero, HomeStory, HomeExpert } from '@/components/home/HomeSections'
import { Statement } from '@/components/sections/Statement'
import { LogoMarquee } from '@/components/sections/Logos'
import { HorizontalPanels } from '@/components/sections/HorizontalPanels'
import { StackCards } from '@/components/sections/StackCards'
import { CtaBand } from '@/components/sections/CtaBand'
import { home, domains, solutions } from '@/lib/data/site'
import { clients } from '@/lib/data/logos'

export default function Home() {
  return (
    <>
      <main id="main">
        <HomeHero />
        <HomeStory />
        <Statement text={home.proof} tone="sand" />
        <LogoMarquee logos={clients}>
          <p className="wall-intro">Trusted by {clients.length} institutions. <Link className="link" href="/clients">See all clients</Link></p>
        </LogoMarquee>
        <HorizontalPanels
          id="caps"
          chapter="Capabilities"
          intro={['Everything a capability', 'programme needs,', 'in four domains.']}
          panels={domains.map((d) => ({ title: d.title, summary: d.summary, items: d.items }))}
        />
        <HomeExpert />
        <StackCards
          title="Selected work."
          lead="Three national programmes, each handed over to the client's own team."
          cards={solutions.slice(0, 3).map((s, i) => ({ href: `/solutions/${s.slug}`, kicker: s.sector, meta: `Case ${i + 1} of 3`, title: s.title, action: 'Read the case' }))}
        />
      </main>
      <CtaBand />
    </>
  )
}
