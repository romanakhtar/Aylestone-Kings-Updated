import type { Metadata } from "next"
import { buildCanonical } from "@/lib/seo/canonical"
import HomePageClient from "./HomePageClient"
import { PHONE_DISPLAY } from "@/lib/data"
import { finalizeMetadata } from "@/lib/seo/pageMetadata"

const canonical = buildCanonical("/")

export const metadata: Metadata = finalizeMetadata({
  title: "Taxi Leicester | Aylestone Taxis, Local & Airport 24/7",
  description:
    `Taxi Leicester from Aylestone Taxis, on Aylestone Road since 1995: local journeys, fixed-fare airport transfers and 24/7 booking. Call ${PHONE_DISPLAY}.`,
  alternates: {
    canonical,
  },
  openGraph: {
    title: "Taxi Leicester | Aylestone Taxis, Local & Airport 24/7",
    description:
      "Taxi Leicester from Aylestone Taxis, on Aylestone Road since 1995: local journeys, fixed-fare airport transfers and 24/7 booking.",
    url: canonical,
    images: [
      {
        url: "https://aylestone-taxis.co.uk/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Aylestone Taxis — Leicester taxis and airport transfers, fixed fares, 24/7",
      },
    ],
  },
})

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "speakable": {
              "@type": "SpeakableSpecification",
              "cssSelector": ["#hero-heading", "#trust-bar"],
            },
          }),
        }}
      />
      <HomePageClient />
    </>
  )
}
