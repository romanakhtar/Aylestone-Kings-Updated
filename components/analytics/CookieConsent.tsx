"use client"

import { useEffect, useState } from "react"
import { CONSENT_STORAGE_KEY, OPEN_COOKIE_SETTINGS_EVENT } from "@/lib/consent"

type Choice = "granted" | "denied"

/**
 * Cookie consent banner (UK GDPR / PECR).
 *
 * Google Consent Mode v2: the inline script in app/layout.tsx sets every
 * non-essential storage type to "denied" before GTM, GA4 or Google Ads load,
 * and re-applies a saved "granted" choice on later visits. This banner asks
 * first-time visitors and sends the update. Google tags read the consent state,
 * so no analytics or advertising cookies are set until the visitor accepts.
 *
 * "Accept all" and "Reject all" have equal weight, as the ICO expects. The
 * footer "Cookie settings" link reopens the banner so a choice can be changed.
 */
function applyChoice(choice: Choice) {
  const value = choice === "granted" ? "granted" : "denied"
  try {
    window.gtag?.("consent", "update", {
      ad_storage: value,
      ad_user_data: value,
      ad_personalization: value,
      analytics_storage: value,
    })
    window.dataLayer?.push({ event: "cookie_consent_update", cookie_consent: value })
  } catch {
    // tags not available — the stored choice is still applied on the next page load
  }
}

export default function CookieConsent() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let stored: string | null = null
    try {
      stored = window.localStorage.getItem(CONSENT_STORAGE_KEY)
    } catch {
      stored = null
    }
    if (stored !== "granted" && stored !== "denied") setOpen(true)

    const reopen = () => setOpen(true)
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, reopen)
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, reopen)
  }, [])

  const choose = (choice: Choice) => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice)
    } catch {
      // storage blocked (private mode) — the choice still applies to this page view
    }
    applyChoice(choice)
    setOpen(false)
  }

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-text"
      className="fixed inset-x-0 bottom-0 z-[70] p-3 sm:p-4"
    >
      <div className="mx-auto max-w-3xl rounded-xl border border-gray-200 bg-white p-4 shadow-2xl sm:flex sm:items-center sm:gap-6 sm:p-5">
        <div className="text-sm text-[#2E3C44]">
          <p id="cookie-consent-title" className="font-semibold text-[#0F0D3E]">
            Cookies on this website
          </p>
          <p id="cookie-consent-text" className="mt-1 leading-relaxed">
            We use cookies to understand how our website is used and to measure our adverts. They are only set if you
            accept. You can change your choice at any time with &ldquo;Cookie settings&rdquo; at the bottom of the page.{" "}
            <a href="/Privacy-policy.pdf" className="font-medium text-[#047C82] underline underline-offset-2">
              Privacy policy
            </a>
          </p>
        </div>
        <div className="mt-3 flex shrink-0 gap-2 sm:mt-0 sm:flex-col">
          <button
            type="button"
            onClick={() => choose("granted")}
            className="min-h-11 flex-1 rounded-lg bg-[#047C82] px-5 text-sm font-semibold text-white hover:bg-[#03666B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0D3E] focus-visible:ring-offset-2"
          >
            Accept all
          </button>
          <button
            type="button"
            onClick={() => choose("denied")}
            className="min-h-11 flex-1 rounded-lg border-2 border-[#0F0D3E] bg-white px-5 text-sm font-semibold text-[#0F0D3E] hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#047C82] focus-visible:ring-offset-2"
          >
            Reject all
          </button>
        </div>
      </div>
    </div>
  )
}
