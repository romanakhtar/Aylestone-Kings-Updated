"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_DISPLAY, WHATSAPP_WA } from "@/lib/data"

/**
 * New Year's Eve promo for /late-night-taxi-leicester.
 *
 * Kept separate from SeasonalPromoSections (the Halloween/Christmas component is left untouched).
 * Same client-side date pattern, so the static page switches on and off by itself:
 * shows 1 December – 1 January inclusive. Preview: ?nye=1 forces on, ?nye=0 forces off.
 * Phone and WhatsApp links are picked up by the site-wide GA4 click tracking (AnalyticsTracker).
 */
export default function NewYearsEvePromo() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const now = new Date()
    const month = now.getMonth() + 1
    const day = now.getDate()
    const override = new URLSearchParams(window.location.search).get("nye")
    const on =
      override === "1" || override === "true"
        ? true
        : override === "0" || override === "false"
          ? false
          : month === 12 || (month === 1 && day <= 1)
    setShow(on)
  }, [])

  if (!show) return null

  const year = new Date().getMonth() === 0 ? new Date().getFullYear() - 1 : new Date().getFullYear()

  return (
    <section className="py-14 md:py-16 bg-white border-y border-gray-200" aria-labelledby="nye-promo-heading">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="nye-promo-heading" className="text-3xl md:text-4xl font-bold text-[#0F0D3E] mb-4">
          New Year&apos;s Eve {year}: book your ride home now
        </h2>
        <p className="text-lg text-[#2E3C44] leading-relaxed mb-6">
          New Year&apos;s Eve is the hardest night of the year to get a taxi in Leicester. Almost everyone leaves at
          once just after midnight, and app prices surge when demand peaks. We recommend booking at least two weeks
          ahead, and booking your ride home at the same time as your ride out. Your fare is fixed when you book, so it
          does not change on the night. Venue tips and booking advice are in our{" "}
          <Link
            href="/blog/new-years-eve-taxi-leicester-2026"
            className="font-semibold text-[#047C82] underline underline-offset-2 hover:text-[#0F0D3E]"
          >
            New Year&apos;s Eve taxi Leicester guide
          </Link>
          .
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={`https://wa.me/${WHATSAPP_WA}?text=${encodeURIComponent("Hi! I need a New Year's Eve taxi in Leicester")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#0A7D3E] px-6 font-semibold text-white hover:bg-[#086632]"
          >
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
          <a
            href={`tel:${PHONE_TEL}`}
            className="inline-flex min-h-11 items-center justify-center rounded-lg border-2 border-[#047C82] px-6 font-semibold text-[#047C82] hover:bg-[#047C82] hover:text-white"
          >
            Call {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  )
}
