import { Hero } from '@/components/sections/Hero'
import { Footer } from '@/components/sections/CtaBand'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <>
      <main id="main">
        <Hero kicker="404" title={['This page', 'does not exist.']} lead="It may have moved when the site was rebuilt." actions={<Button href="/">Go to the homepage</Button>} />
      </main>
      <div className="tone-gulf"><Footer /></div>
    </>
  )
}
