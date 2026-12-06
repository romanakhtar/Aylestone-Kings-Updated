import JsonLd from "@/components/seo/JsonLd"
import { siteData } from "@/lib/data"

const SITE = "https://aylestone-taxis.co.uk"
const LOGO = `${SITE}/Aylestone-Taxi-Logo.png`

type Props = {
  headline: string
  description: string
  url: string
  datePublished: string
  imageUrl?: string
  authorName: string
  publisherName?: string
}

/**
 * Article + breadcrumb structured data for blog posts (Search rich result eligibility).
 */
/**
 * UK offset at midday on a YYYY-MM-DD date: "+01:00" during British Summer Time
 * (last Sunday of March to last Sunday of October), otherwise "+00:00" (GMT).
 * Previously every post used +01:00, which was wrong for winter dates.
 */
function ukOffset(ymd: string): string {
  const [y, m, d] = ymd.split("-").map(Number)
  const lastSunday = (month: number) => {
    const last = new Date(Date.UTC(y, month, 0)) // last day of `month` (1-based)
    return last.getUTCDate() - last.getUTCDay()
  }
  const afterStart = m > 3 || (m === 3 && d >= lastSunday(3))
  const beforeEnd = m < 10 || (m === 10 && d < lastSunday(10))
  return afterStart && beforeEnd ? "+01:00" : "+00:00"
}

export default function BlogPostingJsonLd({
  headline,
  description,
  url,
  datePublished,
  imageUrl,
  authorName,
  publisherName = "Aylestone Taxis",
}: Props) {
  const published =
    datePublished.length === 10 ? `${datePublished}T12:00:00${ukOffset(datePublished)}` : datePublished

  const blogPosting: Record<string, unknown> = {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline,
    url,
    inLanguage: "en-GB",
    description: description.replace(/\s+/g, " ").trim(),
    datePublished: published,
    dateModified: published,
    isPartOf: {
      "@type": "Blog",
      "@id": `${SITE}/blog#blog`,
      name: "Aylestone Taxis Blog",
      url: `${SITE}/blog`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    author: {
      "@type": "Person",
      name: authorName,
    },
    publisher: {
      "@type": "Organization",
      name: publisherName,
      ...(publisherName === siteData.company.name ? { legalName: siteData.company.legalName } : {}),
      logo: {
        "@type": "ImageObject",
        url: LOGO,
      },
    },
  }

  if (imageUrl) {
    blogPosting.image = [imageUrl]
  }

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      blogPosting,
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: `${SITE}/blog`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: headline,
            item: url,
          },
        ],
      },
    ],
  }

  return <JsonLd data={graph} />
}
