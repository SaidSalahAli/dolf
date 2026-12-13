import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Hero } from '@/components/sections/Hero'
import { Split } from '@/components/sections/Blocks'
import { StackCards } from '@/components/sections/StackCards'
import { CtaBand } from '@/components/sections/CtaBand'
import { Prose } from '@/components/ui/Text'
import { posts } from '@/lib/data/posts'
import { fmtDate } from '@/lib/format'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const p = posts.find((x) => x.slug === slug)
  return p ? { title: `${p.title} — Dolf Technologies`, description: p.excerpt, openGraph: { type: 'article', title: p.title, description: p.excerpt } } : {}
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const p = posts.find((x) => x.slug === slug)
  if (!p) notFound()
  const next = posts[(posts.indexOf(p) + 1) % posts.length]
  return (
    <>
      <main id="main">
        <Hero kicker={`${p.category}, ${fmtDate(p.date)}`} title={p.title} lead={p.excerpt} max={20} />
        <Split title={p.category}><Prose text={p.body} /></Split>
        <StackCards title="Next." cards={[{ href: `/blog/${next.slug}`, kicker: next.category, meta: fmtDate(next.date), title: next.title, action: 'Read' }]} />
      </main>
      <CtaBand />
    </>
  )
}
