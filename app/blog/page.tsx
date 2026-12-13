import type { Metadata } from 'next'
import { Hero } from '@/components/sections/Hero'
import { StackCards } from '@/components/sections/StackCards'
import { CtaBand } from '@/components/sections/CtaBand'
import { posts } from '@/lib/data/posts'
import { fmtDate } from '@/lib/format'

export const metadata: Metadata = {
  title: 'Insights — Dolf Technologies',
  description: 'How we think about AI, national-scale learning, compliance and simulation.',
}

export default function Page() {
  return (
    <>
      <main id="main">
        <Hero kicker="Insights" title={['How we think', 'about the work.']} />
        <StackCards cards={posts.map((p) => ({ href: `/blog/${p.slug}`, kicker: p.category, meta: fmtDate(p.date), title: p.title, action: 'Read' }))} />
      </main>
      <CtaBand />
    </>
  )
}
