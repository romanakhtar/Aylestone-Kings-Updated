import type { Metadata } from "next"
import Link from "next/link"
import FAQSchema from "@/components/seo/FAQSchema"
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd"
import { buildCanonical } from "@/lib/seo/canonical"
import { OG_IMAGE } from "@/lib/seo/openGraph"
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_DISPLAY, WHATSAPP_WA, BOOKING_URL } from "@/lib/data"
import { finalizeMetadata } from "@/lib/seo/pageMetadata"

/**
 * Christmas landing page (December 2026).
 *
 * No Christmas Day price is quoted or promised here: the copy only says the fare is fixed and
 * confirmed at booking, which holds whatever the holiday rate is. Keep it that way unless the
 * client confirms Christmas Day pricing in writing.
 * Dates are written for 2026 (Christmas Day is a Friday; the Boxing Day bank holiday moves to
 * Monday 28 December). Update the dates before reusing the page next year.
 */

const CANONICAL = buildCanonical("/christmas-taxi-leicester")
const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_WA}?text=${encodeURIComponent("Hi! I'd like to book a Christmas taxi in Leicester")}`

const TITLE = "Christmas Taxi Leicester | Christmas Day & Party Bookings"
const DESCRIPTION =
  "Christmas taxis in Leicester: party nights, Christmas Eve, Christmas Day visits and airport runs. Fixed fare when you book, 24/7. Book early for December."

export const metadata: Metadata = finalizeMetadata({
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  openGraph: { images: [OG_IMAGE], type: "website" },
})

const faqs = [
  {
    question: "Do you run taxis on Christmas Day in Leicester?",
    answer:
      "Yes. We operate 24 hours a day, every day of the year, including Christmas Eve, Christmas Day and Boxing Day. Christmas Day is the one day trains do not run and most local buses stop, so cars get booked up around lunchtime and in the evening. Book your journey there and your journey home in advance.",
  },
  {
    question: "How far ahead should I book a Christmas taxi?",
    answer:
      "As early as you can. For Christmas Day, Christmas Eve and the last Friday before Christmas (18 December 2026) a week or more ahead is sensible. 6- and 8-seaters for family groups and office parties go first, so book those earliest. Short-notice bookings are still worth trying by phone or WhatsApp.",
  },
  {
    question: "Will my fare change because it is Christmas?",
    answer:
      "Your fare is confirmed when you book, before you travel. Ask for your Christmas Day quote when you book and the price we confirm is the price you pay. It does not rise on the night because demand is high, and there is no meter running in traffic.",
  },
  {
    question: "Can you take a group to a Christmas party and bring everyone home?",
    answer:
      "Yes. We have saloons, estates, MPVs and 6- and 8-seaters. Tell us the number of people, the venue and the finish time, and book the ride home at the same time as the ride out. If the group is splitting up at the end of the night, we can send more than one car to different home addresses.",
  },
  {
    question: "I don't know what time I'll leave the party. Can I still book?",
    answer: `Yes. Book your outward journey, then message us on WhatsApp at ${WHATSAPP_DISPLAY} about 30 minutes before you want to leave, with the venue and your destination. On the busiest nights it is still safer to give us a rough finish time in advance.`,
  },
  {
    question: "Can I book an airport taxi for Christmas travel now?",
    answer:
      "Yes. Book flights home for Christmas, and the return, now. We cover East Midlands, Birmingham, Heathrow, Gatwick, Stansted, Luton and Manchester airports with fixed fares, and we track your flight on the way back so a delay does not leave you stranded.",
  },
]

const KEY_DATES = [
  {
    date: "Fri 11 – Sat 12 Dec",
    what: "Office party weekend. Busy from early evening, then everyone heads home between 11pm and 1am.",
  },
  {
    date: "Fri 18 Dec",
    what: "The last Friday before Christmas, usually the busiest party night of the year in Leicester. Book well ahead.",
  },
  {
    date: "Sat 19 – Wed 23 Dec",
    what: "Christmas travel: flights home, station runs and family arriving from further afield.",
  },
  {
    date: "Thu 24 Dec",
    what: "Christmas Eve. Last-minute shopping, the drive to family, and late nights in town.",
  },
  {
    date: "Fri 25 Dec",
    what: "Christmas Day. No trains and very few buses, so taxis are the only way to get to family and back for many people. Book in advance.",
  },
  {
    date: "Sat 26 – Mon 28 Dec",
    what: "Boxing Day sales at Fosse Park and Highcross, football and family visits. The bank holiday falls on Monday 28th.",
  },
]

const PLACES = [
  { name: "Leicester Railway Station", href: "/taxis-in/leicester-railway-station" },
  { name: "Leicester Royal Infirmary", href: "/taxis-in/leicester-royal-infirmary" },
  { name: "Glenfield Hospital", href: "/taxis-in/glenfield-hospital" },
  { name: "Leicester General Hospital", href: "/taxis-in/leicester-general-hospital" },
  { name: "Curve Theatre", href: "/taxis-in/curve-theatre" },
  { name: "De Montfort Hall", href: "/taxis-in/de-montfort-hall" },
  { name: "Athena", href: "/taxis-in/athena-city-rooms" },
  { name: "Fosse Park", href: "/taxis-in/fosse-park" },
  { name: "Highcross", href: "/taxis-in/highcross-leicester" },
]

const AREAS = [
  { name: "Oadby", href: "/taxis-in/oadby" },
  { name: "Wigston", href: "/taxis-in/wigston" },
  { name: "Aylestone", href: "/taxis-in/aylestone" },
  { name: "Blaby", href: "/taxis-in/blaby" },
  { name: "Narborough", href: "/taxis-in/narborough" },
  { name: "Enderby", href: "/taxis-in/enderby" },
  { name: "Braunstone Town", href: "/taxis-in/braunstone-town" },
  { name: "Glenfield", href: "/taxis-in/glenfield" },
  { name: "Beaumont Leys", href: "/taxis-in/beaumont-leys" },
  { name: "Birstall", href: "/taxis-in/birstall" },
  { name: "Evington", href: "/taxis-in/evington" },
  { name: "Countesthorpe", href: "/taxis-in/countesthorpe" },
]

const AIRPORTS = [
  { name: "East Midlands Airport", href: "/leicester-to-east-midlands-airport-taxi" },
  { name: "Birmingham Airport", href: "/taxi-to-birmingham-airport" },
  { name: "Heathrow", href: "/pricing/airports/Heathrow" },
  { name: "Gatwick", href: "/pricing/airports/Gatwick" },
  { name: "Stansted", href: "/pricing/airports/Stansted" },
  { name: "Luton", href: "/pricing/airports/Luton" },
  { name: "Manchester", href: "/pricing/airports/Manchester" },
]

const linkClass = "font-semibold text-[#047C82] underline underline-offset-2 hover:text-[#0F0D3E]"

function BookingButtons({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <a
        href={BOOKING_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex min-h-12 items-center justify-center rounded-lg px-7 font-bold ${
          dark ? "bg-white text-[#0F0D3E] hover:bg-[#E4E4E4]" : "bg-[#047C82] text-white hover:bg-[#03666B]"
        }`}
      >
        Book online
      </a>
      <a
        href={`tel:${PHONE_TEL}`}
        className={`inline-flex min-h-12 items-center justify-center rounded-lg border-2 px-7 font-bold ${
          dark
            ? "border-white text-white hover:bg-white/10"
            : "border-[#047C82] text-[#047C82] hover:bg-[#047C82] hover:text-white"
        }`}
      >
        Call {PHONE_DISPLAY}
      </a>
      <a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#0A7D3E] px-7 font-bold text-white hover:bg-[#086632]"
      >
        WhatsApp us
      </a>
    </div>
  )
}

export default function ChristmasTaxiLeicesterPage() {
  return (
    <div className="bg-white">
      <FAQSchema faqs={faqs} />
      <BreadcrumbJsonLd
        items={[{ name: "Home", href: "/" }, { name: "Christmas Taxi Leicester" }]}
        pageUrl={CANONICAL}
      />

      {/* Hero */}
      <section className="pt-28 pb-14 md:pt-32 md:pb-20 bg-[#0F0D3E] text-white" aria-labelledby="xmas-hero">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="inline-block rounded-full bg-[#B91C1C] text-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em]">
            Christmas 2026 bookings open
          </p>
          <h1 id="xmas-hero" className="mt-6 text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.08] text-white">
            Christmas Taxi Leicester
            <span className="block mt-2 text-2xl md:text-3xl font-bold text-[#E4E4E4]">
              Party nights, Christmas Day visits and airport runs
            </span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg md:text-xl text-[#E4E4E4] leading-relaxed">
            December is our busiest month. Office parties, family visits, flights home and Christmas Day itself all fall
            in the same few weeks, and on Christmas Day the trains stop and most buses do too. We run 24 hours a day
            right through the holidays. The fare is fixed when you book, so book your Christmas taxi early and you know
            the price before you go.
          </p>
          <div className="mt-8">
            <BookingButtons dark />
          </div>
        </div>
      </section>

      {/* Key dates */}
      <section className="py-14 md:py-20 bg-[#f7f7f8]" aria-labelledby="xmas-dates">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="xmas-dates" className="text-3xl md:text-4xl font-bold text-[#0F0D3E] mb-4">
            The dates that book up first
          </h2>
          <p className="text-lg text-[#2E3C44] leading-relaxed mb-8">
            These are the dates when cars run out first. If your plans fall on one of them, book now rather than on the
            day.
          </p>
          <dl className="divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white">
            {KEY_DATES.map((d) => (
              <div key={d.date} className="grid gap-1 px-5 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <dt className="font-bold text-[#B91C1C]">{d.date}</dt>
                <dd className="text-[#2E3C44] leading-relaxed">{d.what}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Parties */}
      <section className="py-14 md:py-20" aria-labelledby="xmas-parties">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="xmas-parties" className="text-3xl md:text-4xl font-bold text-[#0F0D3E] mb-4">
            Christmas party taxis
          </h2>
          <p className="text-lg text-[#2E3C44] leading-relaxed mb-5">
            The hard part of a Christmas party is getting home. Everyone leaves the city centre at the same time, the
            queue at the rank gets longer, and app prices go up as demand rises. Book the ride home when you book the
            ride out. Tell us the venue and a rough finish time, and your fare is fixed when you book.
          </p>
          <p className="text-lg text-[#2E3C44] leading-relaxed mb-5">
            For a team or a family group we can send a 6- or 8-seater, or several cars to different home addresses at
            the end of the night. Businesses can put staff travel on a{" "}
            <Link href="/corporate-taxi-account-leicester" className={linkClass}>
              corporate taxi account
            </Link>{" "}
            so nobody has to claim it back, and our{" "}
            <Link href="/blog/corporate-christmas-party-taxi-leicester" className={linkClass}>
              office Christmas party taxi guide
            </Link>{" "}
            covers how to arrange transport for a whole team.
          </p>
          <p className="text-lg text-[#2E3C44] leading-relaxed">
            Heading out on a weekend night in December? Our{" "}
            <Link href="/late-night-taxi-leicester" className={linkClass}>
              late night taxi Leicester
            </Link>{" "}
            page has pickup points around the city centre.
          </p>
        </div>
      </section>

      {/* Christmas Day */}
      <section className="py-14 md:py-20 bg-[#f7f7f8]" aria-labelledby="xmas-day">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="xmas-day" className="text-3xl md:text-4xl font-bold text-[#0F0D3E] mb-4">
            Taxis on Christmas Eve and Christmas Day
          </h2>
          <p className="text-lg text-[#2E3C44] leading-relaxed mb-5">
            We work on Christmas Day. It is the most common question we get in December. Trains do not run on 25
            December and most local bus services stop, so for many people a taxi is the only way to get to family
            for lunch, or home again after a drink with dinner.
          </p>
          <p className="text-lg text-[#2E3C44] leading-relaxed mb-5">
            Most Christmas Day journeys happen at two times: late morning, when everyone heads to lunch, and early
            evening, when they head home. Book both journeys now. Ask for your Christmas Day fare when you book. We
            confirm it before you travel and it does not change on the day.
          </p>
          <p className="text-lg text-[#2E3C44] leading-relaxed mb-6">
            We also run on Christmas Day for hospital visits and for shift workers who need to get to work, the same as
            every other day of the year.
          </p>
          <h3 className="text-xl font-bold text-[#0F0D3E] mb-3">Popular Christmas pickups and drop-offs</h3>
          <ul className="flex flex-wrap gap-2">
            {PLACES.map((p) => (
              <li key={p.href}>
                <Link
                  href={p.href}
                  className="inline-flex min-h-10 items-center rounded-lg border border-[#047C82]/40 bg-white px-3 text-sm font-semibold text-[#03666B] hover:border-[#047C82]"
                >
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Airports */}
      <section className="py-14 md:py-20" aria-labelledby="xmas-airports">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="xmas-airports" className="text-3xl md:text-4xl font-bold text-[#0F0D3E] mb-4">
            Flying home for Christmas
          </h2>
          <p className="text-lg text-[#2E3C44] leading-relaxed mb-5">
            The week before Christmas and the days just after it are some of the busiest at UK airports. Book the
            airport run and the return together and both fares are fixed. On the way back we track your flight, so if
            it lands late your driver waits for you.
          </p>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-2 mb-5">
            {AIRPORTS.map((a) => (
              <li key={a.href}>
                <Link href={a.href} className={linkClass}>
                  {a.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-[#2E3C44]">
            Fixed airport fares are listed on our{" "}
            <Link href="/pricing" className={linkClass}>
              airport taxi prices
            </Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* After Christmas */}
      <section className="py-14 md:py-20 bg-[#f7f7f8]" aria-labelledby="xmas-after">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="xmas-after" className="text-3xl md:text-4xl font-bold text-[#0F0D3E] mb-4">
            Boxing Day sales and New Year&apos;s Eve
          </h2>
          <p className="text-lg text-[#2E3C44] leading-relaxed mb-4">
            Parking at Fosse Park and Highcross fills up early on Boxing Day. A drop-off at the door and a pickup when
            your arms are full is easier. Our{" "}
            <Link href="/blog/boxing-day-january-sales-taxi-leicester-fosse-park-highcross" className={linkClass}>
              Boxing Day and January sales taxi guide
            </Link>{" "}
            has the details.
          </p>
          <p className="text-lg text-[#2E3C44] leading-relaxed">
            New Year&apos;s Eve is the hardest night of the year to get a taxi home. Book your ride home now. Our{" "}
            <Link href="/blog/new-years-eve-taxi-leicester-2026" className={linkClass}>
              New Year&apos;s Eve taxi Leicester guide
            </Link>{" "}
            explains how.
          </p>
        </div>
      </section>

      {/* How to book */}
      <section className="py-14 md:py-20" aria-labelledby="xmas-book">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="xmas-book" className="text-3xl md:text-4xl font-bold text-[#0F0D3E] mb-4">
            How to book your Christmas taxi
          </h2>
          <ol className="space-y-3 text-lg text-[#2E3C44] mb-8 list-decimal pl-6">
            <li>Choose how to book: online, by phone or on WhatsApp.</li>
            <li>Give us the date, pickup address, destination, number of passengers and any luggage.</li>
            <li>Book the return at the same time. On the busiest dates that is the trip people miss out on.</li>
            <li>We confirm your fixed fare and booking before you travel.</li>
          </ol>
          <BookingButtons />
          <h3 className="mt-10 text-xl font-bold text-[#0F0D3E] mb-3">Covering all of Leicester and Leicestershire</h3>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-2">
            {AREAS.map((a) => (
              <li key={a.href}>
                <Link href={a.href} className="text-[#2E3C44] hover:text-[#047C82] hover:underline underline-offset-2">
                  Taxis in {a.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-14 md:py-20 bg-[#f7f7f8]" aria-labelledby="xmas-faq">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="xmas-faq" className="text-3xl md:text-4xl font-bold text-[#0F0D3E] mb-8">
            Christmas taxi questions
          </h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <div key={f.question} className="rounded-xl border border-gray-200 bg-white p-6">
                <h3 className="text-xl font-bold text-[#0F0D3E] mb-2">{f.question}</h3>
                <p className="text-[#2E3C44] leading-relaxed">{f.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-14 md:py-20 bg-[#0F0D3E] text-white" aria-labelledby="xmas-cta">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="xmas-cta" className="text-3xl md:text-4xl font-extrabold mb-4 text-white">
            Book your Christmas taxi before the dates fill up
          </h2>
          <p className="text-lg text-[#E4E4E4] mb-8 max-w-3xl">
            Your fare is fixed when you book. Every driver is licensed and DBS-checked. We cover Leicester and
            Leicestershire 24 hours a day, including Christmas Day.
          </p>
          <BookingButtons dark />
        </div>
      </section>
    </div>
  )
}
