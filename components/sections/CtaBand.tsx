import Link from 'next/link'
import { Words } from '../ui/Text'
import { Button } from '../ui/Button'
import { contact, social } from '@/lib/data/site'

/** Closing band on every page: the invitation, the ways to reach us, and the footer. */
export function CtaBand({ showReach = true }: { showReach?: boolean }) {
  return (
    <section className="cta tone-gulf" data-m="words" aria-label="Contact" data-chapter="Contact">
      <canvas className="bg" data-flow="gulf" aria-hidden="true" />
      <div className="w">
        <Words as="h2" text={contact.title} />
        <div className="row">
          <p>{contact.text}</p>
          <Button href="/contact">Start a conversation</Button>
        </div>
        {showReach && (
          <div className="reach">
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
            <span>{contact.place}</span>
          </div>
        )}
      </div>
      <Footer />
    </section>
  )
}

export function Footer() {
  return (
    <footer className="site">
      <div className="w">
        <span className="fbrand"><img src="/logo-white.png" alt="Dolf Technologies" width={89} height={32} />© 2026</span>
        <div className="links">
          <Link href="/clients">Clients</Link>
          <Link href="/partners">Partners</Link>
          <Link href="/careers">Careers</Link>
          <Link href="/privacy">Privacy</Link>
          {social.map((s) => <a key={s.label} href={s.href} rel="noopener noreferrer">{s.label}</a>)}
        </div>
      </div>
    </footer>
  )
}
