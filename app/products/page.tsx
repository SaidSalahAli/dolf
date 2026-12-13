import type { Metadata } from 'next'
import { Hero } from '@/components/sections/Hero'
import { StackCards } from '@/components/sections/StackCards'
import { CtaBand } from '@/components/sections/CtaBand'
import { products } from '@/lib/data/site'

export const metadata: Metadata = {
  title: 'Products — Dolf Technologies',
  description: 'AI Expert, Naahel LMS and MateenX: Arabic-first products built in Saudi Arabia.',
}

export default function Page() {
  return (
    <>
      <main id="main">
        <Hero kicker="Products" title={['Built in the Kingdom,', 'Arabic-first.']} lead="Three products, engineered and supported in Saudi Arabia." />
        <StackCards cards={products.map((p) => ({ href: `/products/${p.slug}`, kicker: p.subtitle, title: p.title, action: `Explore ${p.title}` }))} />
      </main>
      <CtaBand />
    </>
  )
}
