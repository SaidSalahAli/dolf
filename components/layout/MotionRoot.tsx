'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Mounted once in the root layout. On every page it loads the motion engine after the page is
 * interactive (so it never delays first paint), wires the patterns found on the page, and tears
 * everything down when the visitor navigates away.
 */
export default function MotionRoot() {
  const path = usePathname()
  useEffect(() => {
    let dispose: (() => void) | undefined
    let cancelled = false
    import('@/lib/motion/engine').then(({ initMotion }) => {
      if (!cancelled) dispose = initMotion({ home: path === '/' })
    })
    return () => {
      cancelled = true
      dispose?.()
    }
  }, [path])
  return null
}
