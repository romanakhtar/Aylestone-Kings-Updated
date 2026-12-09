"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_WA } from "@/lib/data"

/**
 * Homepage Christmas booking strip (sits under the hero).
 *
 * Rendered in the server HTML so it causes no layout shift during the season and its links are
 * crawlable. Outside 1 November – 31 December it hides itself after load, so a forgotten strip
 * never shows in spring. Preview or hide on demand with ?xmasstrip=1 / ?xmasstrip=0.
 * Separate from the Christmas theme components, which are left untouched.
 * Phone and WhatsApp clicks are tracked by the site-wide AnalyticsTracker.
 */
export default function ChristmasBookingStrip() {
  const [show, setShow] = useState(true)

  useEffect(() => {
    const override = new URLSearchParams(window.location.search).get("xmasstrip")
    const month = new Date().getMonth() + 1
    const inSeason = month === 11 || month === 12
    setShow(override === "1" ? true : override === "0" ? false : inSeason)
  }, [])

  if (!show) return null

  const wa = `https://wa.me/${WHATSAPP_WA}?text=${encodeURIComponent("Hi! I'd like to book a Christmas taxi in Leicester")}`

  return (
    <section aria-labelledby="xmas-strip-heading" className="bg-[#B91C1C] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-7 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8">
        <div className="flex-1">
          <h2 id="xmas-strip-heading" className="text-xl md:text-2xl font-bold text-white">
            Christmas and New Year bookings are open
          </h2>
          <p className="mt-1 text-white/95 leading-relaxed">
            We run 24/7 through the holidays, including Christmas Day. Party nights, Christmas Eve, Christmas Day and
            New Year&apos;s Eve book up first. Fix your fare now.{" "}
            <Link href="/christmas-taxi-leicester" className="font-semibold underline underline-offset-2 hover:no-underline">
              Christmas taxi dates and tips
            </Link>
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <a
            href={`tel:${PHONE_TEL}`}
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-white px-5 font-bold text-[#B91C1C] hover:bg-[#f3f3f3]"
          >
            Call {PHONE_DISPLAY}
          </a>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-lg border-2 border-white px-5 font-bold text-white hover:bg-white/10"
          >
            WhatsApp us
          </a>
        </div>
      </div>
    </section>
  )
}
