"use client"

import { OPEN_COOKIE_SETTINGS_EVENT } from "@/lib/consent"

/** Footer link that reopens the cookie consent banner so visitors can change their choice. */
export default function CookieSettingsLink({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT))}
      className={className}
    >
      Cookie settings
    </button>
  )
}
