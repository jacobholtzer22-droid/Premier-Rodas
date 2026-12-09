import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

const SITE_URL = 'https://www.rodaspremierlandscaping.com'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: new URL('/sitemap.xml', SITE_URL).toString(),
    host: SITE_URL,
  }
}
