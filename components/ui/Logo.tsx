import type { LogoItem } from '@/lib/data/logos'

/** Bump when logo files change, so browsers that cached the old files fetch the new ones. */
export const LOGO_VERSION = 2

/** A client or partner logo at its optical size: one ink colour at rest, brand colour on hover. */
export function Logo({ item, eager = false }: { item: LogoItem; eager?: boolean }) {
  return (
    <img
      className="logo"
      src={`/logos/${item.slug}.webp?v=${LOGO_VERSION}`}
      alt={item.name}
      width={item.w}
      height={item.h}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}
