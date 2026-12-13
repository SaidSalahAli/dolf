import Link from 'next/link'
import type { ReactNode } from 'react'

/** Primary action. Internal paths use client-side navigation; mailto, tel and external links do not. */
export function Button({ href, children, variant = 'solid' }: { href: string; children: ReactNode; variant?: 'solid' | 'line' }) {
  const cls = variant === 'line' ? 'btn-line' : 'btn'
  if (href.startsWith('/')) return <Link className={cls} href={href}>{children}</Link>
  const external = href.startsWith('http')
  return <a className={cls} href={href} rel={external ? 'noopener noreferrer' : undefined}>{children}</a>
}
