import type { Metadata } from 'next'
import { Hero } from '@/components/sections/Hero'
import { Split } from '@/components/sections/Blocks'
import { Footer } from '@/components/sections/CtaBand'
import { Prose } from '@/components/ui/Text'
import { privacy } from '@/lib/data/site'

export const metadata: Metadata = { title: 'Privacy notice — Dolf Technologies', description: 'What this website collects, why, and how long it is kept.' }

export default function Page() {
  return (
    <>
      <main id="main">
        <Hero kicker="Privacy" title="Privacy notice" />
        <Split title="What this site does with your data"><Prose text={privacy} /></Split>
      </main>
      <div className="tone-gulf"><Footer /></div>
    </>
  )
}
