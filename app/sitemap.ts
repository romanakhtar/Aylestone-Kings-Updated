import { MetadataRoute } from 'next'
import { footerData } from '@/lib/data'
import { blogPosts } from '@/lib/blogPosts'
import { NOINDEX_AREA_SLUGS } from '@/lib/seo/indexing'

const baseUrl = 'https://aylestone-taxis.co.uk'

export default function sitemap(): MetadataRoute.Sitemap {
  // Helper function to create URL entry.
  //
  // `lastmod` is deliberately omitted unless a real modification date is
  // known (currently only blog posts carry one). Stamping every URL with the
  // build date tells Google the whole site changed on each deploy, which is
  // untrue, and Google discounts lastmod it judges unreliable. Omitting it is
  // valid per the sitemaps protocol and keeps the dates we do publish
  // trustworthy.
  const createUrl = (
    path: string,
    priority: number,
    changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never' = 'weekly',
    lastmod?: string
  ): MetadataRoute.Sitemap[0] => ({
    url: `${baseUrl}${path}`,
    ...(lastmod ? { lastModified: lastmod } : {}),
    changeFrequency: changefreq,
    priority,
  })

  const urls: MetadataRoute.Sitemap = []

  // Homepage - Highest priority
  urls.push(createUrl('/', 1.0, 'weekly'))

  // Main Navigation Pages
  urls.push(createUrl('/about', 0.8, 'monthly'))
  urls.push(createUrl('/services', 0.8, 'monthly'))
  urls.push(createUrl('/pricing', 0.8, 'monthly'))
  urls.push(createUrl('/contact', 0.8, 'monthly'))
  urls.push(createUrl('/drivers', 0.7, 'monthly'))
  urls.push(createUrl('/travel', 0.7, 'monthly'))
  urls.push(createUrl('/blog', 0.6, 'weekly'))
  urls.push(createUrl('/company', 0.7, 'monthly'))
  urls.push(createUrl('/fleet', 0.7, 'monthly'))

  // SEO Target Pages - High priority
  urls.push(createUrl('/taxi-leicester', 0.9, 'weekly'))
  urls.push(createUrl('/taxi-near-me-leicester', 0.9, 'weekly'))
  urls.push(createUrl('/leicester-to-east-midlands-airport-taxi', 0.9, 'weekly'))
  urls.push(createUrl('/leicester-taxi-company', 0.9, 'weekly'))
  urls.push(createUrl('/cheap-taxi-leicester', 0.9, 'weekly'))
  urls.push(createUrl('/24-hour-taxi-leicester', 0.9, 'weekly'))
  urls.push(createUrl('/airport-transfers-leicester', 0.9, 'weekly'))
  urls.push(createUrl('/airport-taxi-leicester', 0.9, 'weekly'))
  urls.push(createUrl('/local-taxi-leicester', 0.9, 'weekly'))
  urls.push(createUrl('/long-distance-taxi-leicester', 0.9, 'weekly'))
  urls.push(createUrl('/seaport-transfers-uk', 0.9, 'weekly'))
  urls.push(createUrl('/heathrow-terminal-2-taxi-transfers', 0.9, 'weekly'))
  urls.push(createUrl('/heathrow-terminal-3-taxi-transfers', 0.9, 'weekly'))
  urls.push(createUrl('/heathrow-terminal-4-taxi-transfers', 0.9, 'weekly'))
  urls.push(createUrl('/heathrow-terminal-5-taxi-transfers', 0.9, 'weekly'))
  urls.push(createUrl('/gatwick-north-terminal-taxi-transfers', 0.9, 'weekly'))
  urls.push(createUrl('/gatwick-south-terminal-taxi-transfers', 0.9, 'weekly'))
  urls.push(createUrl('/corporate-taxi-account-leicester', 0.85, 'monthly'))
  urls.push(createUrl('/meet-and-greet-taxi-leicester', 0.85, 'monthly'))
  urls.push(createUrl('/school-run-taxi-leicester', 0.85, 'monthly'))
  urls.push(createUrl('/prom-taxi-leicester', 0.85, 'monthly'))
  urls.push(createUrl('/student-taxi-leicester', 0.85, 'monthly'))
  urls.push(createUrl('/late-night-taxi-leicester', 0.85, 'monthly'))
  // The Halloween page is now the single Halloween URL (the old blog post 301s here).
  urls.push(createUrl('/halloween-taxi-leicester', 0.6, 'monthly'))
  urls.push(createUrl('/christmas-taxi-leicester', 0.8, 'weekly'))
  urls.push(createUrl('/match-day-taxi-leicester', 0.85, 'monthly'))
  urls.push(createUrl('/wheelchair-accessible-taxi-leicester', 0.85, 'monthly'))
  urls.push(createUrl('/taxi-to-birmingham-airport', 0.9, 'weekly'))

  // Leicester city centre nights out - hub + venue cluster pages
  urls.push(createUrl('/leicester-city-centre-nights-out-taxi', 0.85, 'monthly'))
  urls.push(createUrl('/taxi-leicester-nightclubs', 0.8, 'monthly'))
  urls.push(createUrl('/taxi-leicester-the-lanes-market-place', 0.8, 'monthly'))
  urls.push(createUrl('/taxi-leicester-king-street-granby-street', 0.8, 'monthly'))
  urls.push(createUrl('/taxi-leicester-high-street-pubs', 0.8, 'monthly'))

  // Airport Pricing Pages
  const airports = [
    // 'East-Midlands' is omitted: /pricing/airports/East-Midlands is the fare table and
    // canonicalises to /leicester-to-east-midlands-airport-taxi, which is listed above.
    // 'Birmingham' is omitted: /pricing/airports/Birmingham 308-redirects
    // to /taxi-to-birmingham-airport, which is listed above.
    'Heathrow',
    'Gatwick',
    'Luton',
    'Stansted',
    'Manchester',
    'London-City',
  ]
  airports.forEach(airport => {
    urls.push(createUrl(`/pricing/airports/${airport}`, 0.8, 'monthly'))
  })

  // Blog Posts - Dynamic
  blogPosts.forEach(blog => {
    urls.push(createUrl(`/blog/${blog.id}`, 0.6, 'monthly', blog.date))
  })

  // Area Pages - Dynamic from footer data
  // Get all areas from areaGroups
  if (footerData.areaGroups) {
    footerData.areaGroups.forEach(group => {
      if (group.items) {
        group.items.forEach(area => {
          // Extract slug from href (e.g., /taxis-in-aylestone -> aylestone)
          const slug = area.href.replace('/taxis-in-', '').replace('/taxis-in/', '')
          if (slug) {
            urls.push(createUrl(`/taxis-in/${slug}`, 0.7, 'monthly'))
          }
        })
      }
    })
  }

  // Destination Links (hospitals, universities, stations, etc.)
  if ((footerData as any).destinationLinks) {
    (footerData as any).destinationLinks.forEach((destination: { href: string }) => {
      const slug = destination.href.replace('/taxis-in-', '').replace('/taxis-in/', '')
      if (slug) {
        urls.push(createUrl(`/taxis-in/${slug}`, 0.7, 'monthly'))
      }
    })
  }

  // Priority Areas (attractions, landmarks)
  const priorityAreas = (footerData as any).priorityAreas || {}
  if (priorityAreas.opPriority) {
    priorityAreas.opPriority.forEach((area: { href: string }) => {
      const slug = area.href.replace('/taxis-in-', '').replace('/taxis-in/', '')
      if (slug) {
        urls.push(createUrl(`/taxis-in/${slug}`, 0.75, 'monthly'))
      }
    })
  }
  if (priorityAreas.mediumPriority) {
    priorityAreas.mediumPriority.forEach((area: { href: string }) => {
      const slug = area.href.replace('/taxis-in-', '').replace('/taxis-in/', '')
      if (slug) {
        urls.push(createUrl(`/taxis-in/${slug}`, 0.7, 'monthly'))
      }
    })
  }
  if (priorityAreas.optionalPriority) {
    priorityAreas.optionalPriority.forEach((area: { href: string }) => {
      const slug = area.href.replace('/taxis-in-', '').replace('/taxis-in/', '')
      if (slug) {
        urls.push(createUrl(`/taxis-in/${slug}`, 0.65, 'monthly'))
      }
    })
  }

  // Remove duplicates (in case same area appears in multiple groups), and drop noindexed area pages
  const noindexUrls = new Set([...NOINDEX_AREA_SLUGS].map((slug) => `${baseUrl}/taxis-in/${slug}`))
  const uniqueUrls = urls.filter((url, index, self) =>
    index === self.findIndex((u) => u.url === url.url) && !noindexUrls.has(url.url)
  )

  return uniqueUrls
}

