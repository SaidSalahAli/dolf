import type { MetadataRoute } from 'next'
import { products, solutions } from '@/lib/data/site'
import { posts } from '@/lib/data/posts'

const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://dolftech.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/capabilities', '/solutions', '/products', '/advisory', '/blog', '/about', '/clients', '/partners', '/careers', '/contact', '/privacy']
  return [
    ...pages.map((p) => ({ url: base + p, changeFrequency: 'monthly' as const, priority: p ? 0.7 : 1 })),
    ...products.map((p) => ({ url: `${base}/products/${p.slug}`, priority: 0.6 })),
    ...solutions.map((s) => ({ url: `${base}/solutions/${s.slug}`, priority: 0.6 })),
    ...posts.map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: p.date, priority: 0.5 })),
  ]
}
