import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Hero } from '@/components/sections/Hero'
import { Statement } from '@/components/sections/Statement'
import { PinnedSteps } from '@/components/sections/PinnedSteps'
import { StackCards } from '@/components/sections/StackCards'
import { CtaBand } from '@/components/sections/CtaBand'
import { Button } from '@/components/ui/Button'
import { products } from '@/lib/data/site'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const p = products.find((x) => x.slug === slug)
  return p ? { title: `${p.title} — ${p.subtitle} | Dolf Technologies`, description: p.lead } : {}
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const p = products.find((x) => x.slug === slug)
  if (!p) notFound()
  const others = products.filter((x) => x.slug !== p.slug)
  return (
    <>
      <main id="main">
        <Hero kicker={p.subtitle} title={p.title} lead={p.lead} actions={<Button href="/contact">Request a briefing</Button>} />
        <Statement text={p.idea} />
        <PinnedSteps kicker="What it does" title={['Four things,', 'done properly.']} steps={p.features} />
        <StackCards title="Other products." cards={others.map((o) => ({ href: `/products/${o.slug}`, kicker: o.subtitle, title: o.title, action: `Explore ${o.title}` }))} />
      </main>
      <CtaBand />
    </>
  )
}
