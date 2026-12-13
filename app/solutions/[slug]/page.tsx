import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Hero } from '@/components/sections/Hero'
import { Statement } from '@/components/sections/Statement'
import { PinnedSteps } from '@/components/sections/PinnedSteps'
import { StackCards } from '@/components/sections/StackCards'
import { CtaBand } from '@/components/sections/CtaBand'
import { solutions, stages } from '@/lib/data/site'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const s = solutions.find((x) => x.slug === slug)
  return s ? { title: `${s.title} — Dolf Technologies`, description: s.challenge } : {}
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const s = solutions.find((x) => x.slug === slug)
  if (!s) notFound()
  const next = solutions.filter((x) => x.slug !== s.slug).slice(0, 2)
  return (
    <>
      <main id="main">
        <Hero kicker={s.sector} title={s.title} lead={s.challenge} max={18} />
        <Statement kicker="Our role" text={s.role}>
          <ul className="tags">{s.services.map((t) => <li key={t}>{t}</li>)}</ul>
        </Statement>
        <PinnedSteps kicker="How we deliver" title={['Five stages.', 'One accountable team.']} steps={stages} />
        <StackCards title="More work." cards={next.map((n) => ({ href: `/solutions/${n.slug}`, kicker: n.sector, title: n.title, action: 'Read the case' }))} />
      </main>
      <CtaBand />
    </>
  )
}
