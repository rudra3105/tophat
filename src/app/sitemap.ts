import { MetadataRoute } from 'next'

const cities = ['dallas','frisco','plano','mckinney','allen','flower-mound','southlake','coppell','irving','grapevine','lewisville','carrollton','highland-village','colleyville','keller']

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://tophatcleaners.com'
  const now = new Date()

  const staticPages = [
    { url: base, priority: 1.0 },
    { url: `${base}/pickup-delivery`, priority: 0.9 },
    { url: `${base}/pricing`, priority: 0.85 },
    { url: `${base}/locations`, priority: 0.85 },
    { url: `${base}/saree-cleaning`, priority: 0.85 },
    { url: `${base}/same-day`, priority: 0.8 },
    { url: `${base}/book`, priority: 0.9 },
    { url: `${base}/reviews`, priority: 0.7 },
    { url: `${base}/about`, priority: 0.6 },
    { url: `${base}/contact`, priority: 0.6 },
    { url: `${base}/subscription`, priority: 0.8 },
    { url: `${base}/services/dry-cleaning`, priority: 0.8 },
    { url: `${base}/services/laundry`, priority: 0.75 },
    { url: `${base}/services/household`, priority: 0.7 },
    { url: `${base}/services/wedding-gown`, priority: 0.75 },
    { url: `${base}/services/alterations`, priority: 0.7 },
    { url: `${base}/services/coats`, priority: 0.7 },
  ].map(p => ({ ...p, lastModified: now, changeFrequency: 'weekly' as const }))

  const cityPages = cities.map(slug => ({
    url: `${base}/dry-cleaning-${slug}-tx`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }))

  return [...staticPages, ...cityPages]
}
