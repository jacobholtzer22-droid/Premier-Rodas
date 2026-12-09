import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

const SITE_URL = 'https://www.rodaspremierlandscaping.com'
const ROUTES = ['/', '/services', '/gallery', '/reviews', '/service-area', '/about', '/contact', '/privacy']

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return ROUTES.map((route) => ({
    url: new URL(route, SITE_URL).toString(),
    lastModified: now,
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : route === '/services' ? 0.8 : 0.6,
  }))
}
