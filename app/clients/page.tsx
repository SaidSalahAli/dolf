import type { Metadata } from 'next'
import { Hero } from '@/components/sections/Hero'
import { LogoWall } from '@/components/sections/Logos'
import { CtaBand } from '@/components/sections/CtaBand'
import { clients, clientSectors } from '@/lib/data/logos'

export const metadata: Metadata = {
  title: 'Clients — Dolf Technologies',
  description: 'Ministries, authorities, banks, energy companies and universities we have delivered for since 2006.',
}

export default function Page() {
  return (
    <>
      <main id="main">
        <Hero kicker="Clients" title={["Trusted by the", "Kingdom's", 'institutions.']} lead={`${clients.length} organisations across six sectors.`} />
        <LogoWall groups={clientSectors.map((s) => ({ name: s, logos: clients.filter((c) => c.sector === s) }))} />
      </main>
      <CtaBand />
    </>
  )
}
