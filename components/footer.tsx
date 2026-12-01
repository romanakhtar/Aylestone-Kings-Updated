import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Facebook, Twitter, Instagram, MapPin, Phone, Mail, MessageCircle } from "lucide-react"
import Logo from "@/components/logo"
import FooterSeasonalBanners from "@/components/footer-seasonal-banners"
import HalloweenFooterLink from "@/components/HalloweenFooterLink"
import CookieSettingsLink from "@/components/analytics/CookieSettingsLink"
import { companyInfo, contactInfo, socialLinks, footerData, copyrightInfo, WHATSAPP_WA } from "@/lib/data"

/** Footer "Popular pickups and drop-offs": grouped by what people go there for, with the street or landmark a driver would use. */
const FEATURED_PLACE_GROUPS: { title: string; places: { name: string; href: string; where: string }[] }[] = [
  {
    title: "Days out",
    places: [
      { name: "National Space Centre", href: "/taxis-in/national-space-centre", where: "Exploration Drive" },
      { name: "King Richard III Visitor Centre", href: "/taxis-in/king-richard-iii-visitor-centre", where: "Opposite the Cathedral" },
      { name: "Leicester Cathedral", href: "/taxis-in/leicester-cathedral", where: "City centre" },
      { name: "Jewry Wall Museum", href: "/taxis-in/jewry-wall-museum", where: "St Nicholas Circle" },
      { name: "New Walk Museum", href: "/taxis-in/new-walk-museum", where: "New Walk" },
    ],
  },
  {
    title: "Shows and venues",
    places: [
      { name: "Curve", href: "/taxis-in/curve-theatre", where: "Rutland Street" },
      { name: "De Montfort Hall", href: "/taxis-in/de-montfort-hall", where: "Granville Road" },
      { name: "Athena", href: "/taxis-in/athena-city-rooms", where: "Queen Street" },
    ],
  },
  {
    title: "Shopping",
    places: [
      { name: "Highcross", href: "/taxis-in/highcross-leicester", where: "Off High Street" },
      { name: "Haymarket Shopping Centre", href: "/taxis-in/haymarket-shopping-centre", where: "By the Clock Tower" },
    ],
  },
]

// Area section component - compact and professional
function AreaSection({ 
  title, 
  items, 
  gridCols = "grid-cols-1"
}: { 
  title: string
  items: { name: string; href: string }[]
  gridCols?: string
}) {
  return (
    <div className="flex flex-col">
      <h4 className="font-semibold text-[#0F0D3E] text-base mb-3 tracking-tight border-b border-gray-200 pb-2">{title}</h4>
      <ul className={`grid ${gridCols} gap-y-1.5`}>
        {items.map((item: { name: string; href: string }) => (
          <li key={item.name} className="min-w-0">
            <Link 
              href={item.href} 
              className="text-[#2E3C44] hover:text-[#047C82] text-xs sm:text-sm leading-relaxed block py-1"
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  
  return (
    <footer className="bg-gray-100 text-gray-800">
      <FooterSeasonalBanners />
      {/* Areas We Cover (Top Band) */}
      <div className="border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 lg:gap-8 items-start">
            {/* Popular Destinations */}
            <AreaSection
              title="Popular Destinations"
              items={(footerData as any).destinationLinks?.slice()?.sort((a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name)) || []}
            />

            {/* Leicester Areas */}
            {footerData.areaGroups?.slice(0,1).map((group) => {
              const sortedItems = [...group.items]
                .sort((a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name))
              return (
                <AreaSection
                  key={group.title}
                  title={group.title}
                  items={sortedItems}
                />
              )
            })}

            {/* Airport Transfers and Popular Services - Combined in one column */}
            <div className="flex flex-col gap-6">
              <AreaSection
                title="Airport Transfers"
                items={footerData.airportLinks || []}
              />
              <AreaSection
                title="Popular Services"
                items={[
                  { name: "Airport Transfers", href: "/airport-transfers-leicester" },
                  { name: "Airport Taxi Leicester", href: "/airport-taxi-leicester" },
                  { name: "Local Taxi Service", href: "/local-taxi-leicester" },
                  { name: "Long-Distance & Corporate", href: "/long-distance-taxi-leicester" },
                  { name: "Corporate Taxi Account Leicester", href: "/corporate-taxi-account-leicester" },
                  { name: "Taxi Number & Booking", href: "/taxi-leicester" },
                  { name: "Taxi Near Me Leicester", href: "/taxi-near-me-leicester" },
                  { name: "Leicester to EMA Taxi", href: "/leicester-to-east-midlands-airport-taxi" },
                  { name: "Cheap Taxi Leicester", href: "/cheap-taxi-leicester" },
                  { name: "24 Hour Taxi Leicester", href: "/24-hour-taxi-leicester" },
                  { name: "Club & Night Out Taxis", href: "/leicester-city-centre-nights-out-taxi" },
                  { name: "Leicester Taxi Company", href: "/leicester-taxi-company" }
                ]}
              />
            </div>

            {/* Surrounding Towns */}
            {footerData.areaGroups?.slice(2,3).map((group) => {
              const sortedItems = [...group.items]
                .sort((a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name))
              return (
                <AreaSection
                  key={group.title}
                  title={group.title}
                  items={sortedItems}
                />
              )
            })}

            {/* Supermarkets */}
            <AreaSection
              title="Supermarkets"
              items={(footerData as any).destinationLinks?.filter((link: { name: string; href: string }) => 
                (link.name.includes("Taxi to") && (
                  link.name.includes("Asda") || 
                  link.name.includes("Sainsburys") || 
                  link.name.includes("Tesco") || 
                  link.name.includes("Aldi") || 
                  link.name.includes("Lidl") || 
                  link.name.includes("Morrisons") || 
                  link.name.includes("Iceland") || 
                  link.name.includes("Farmfoods") || 
                  link.name.includes("M&S") || 
                  link.name.includes("Waitrose")
                )) || link.name.includes("Supermarket Taxi Leicester")
              ) || []}
            />

            {/* Wider Leicester Districts */}
            {footerData.areaGroups?.slice(1,2).map((group) => {
              const sortedItems = [...group.items]
                .sort((a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name))
              return (
                <AreaSection
                  key={group.title}
                  title={group.title}
                  items={sortedItems}
                />
              )
            })}
          </div>
        </div>
      </div>

      {/* Featured places: plain grouped list (replaced the icon-card tiers, Nov 2026) */}
      <div className="border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col gap-1 border-b border-gray-200 pb-4 mb-6 md:flex-row md:items-end md:justify-between">
            <h3 className="text-xl md:text-2xl font-bold text-[#0F0D3E]">Popular pickups and drop-offs</h3>
            <p className="text-sm text-gray-600">
              Going somewhere else? Call{" "}
              <a href={`tel:${contactInfo.phoneTel}`} className="font-medium text-[#047C82] hover:underline">
                {contactInfo.phone}
              </a>
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {FEATURED_PLACE_GROUPS.map((group) => (
              <div key={group.title}>
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-500 mb-2">{group.title}</h4>
                <ul className="divide-y divide-gray-100">
                  {group.places.map((place) => (
                    <li key={place.href}>
                      <Link
                        href={place.href}
                        className="group flex items-baseline justify-between gap-4 py-2.5"
                      >
                        <span className="font-medium text-[#0F0D3E] group-hover:text-[#047C82] group-hover:underline underline-offset-2">
                          {place.name}
                        </span>
                        <span className="text-xs text-gray-500 text-right">{place.where}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Main Footer Content */}
      <div className="border-t border-gray-200 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.15fr] lg:gap-16">
            {/* Brand */}
            <div>
              <Logo showText={true} className="mb-5" />
              <p className="text-gray-600 text-sm leading-relaxed max-w-sm">
                {companyInfo.description}
              </p>
              <p className="mt-5 text-xs text-gray-500 leading-relaxed">
                Licensed by Leicester City Council &middot; DBS-checked drivers &middot; Established {companyInfo.founded}
              </p>
              <div className="mt-6 flex gap-3">
                <a
                  href={socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Aylestone Taxis on Facebook"
                  className="w-9 h-9 rounded-full border border-gray-300 text-gray-500 flex items-center justify-center hover:border-[#047C82] hover:bg-[#047C82] hover:text-white transition-colors"
                >
                  <Facebook className="h-4 w-4" />
                </a>
                <a
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Aylestone Taxis on Instagram"
                  className="w-9 h-9 rounded-full border border-gray-300 text-gray-500 flex items-center justify-center hover:border-[#047C82] hover:bg-[#047C82] hover:text-white transition-colors"
                >
                  <Instagram className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <nav aria-label="Quick links">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-500 mb-5">Quick Links</h3>
              <ul className="space-y-2.5">
                {footerData.quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm inline-block py-1 text-gray-600 hover:text-[#047C82] transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Contact Info */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-500 mb-5">Get in Touch</h3>
              <ul className="space-y-3.5 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#047C82] mt-0.5 flex-shrink-0" aria-hidden />
                  <address className="not-italic text-gray-600 leading-relaxed">
                    {contactInfo.address.street}
                    <br />
                    {contactInfo.address.city}, {contactInfo.address.postcode}
                  </address>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[#047C82] flex-shrink-0" aria-hidden />
                  <a
                    href={`tel:${contactInfo.phone.replace(/\s+/g, "")}`}
                    className="inline-block py-1 text-gray-600 hover:text-[#047C82] transition-colors"
                  >
                    {contactInfo.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <MessageCircle className="h-4 w-4 text-[#047C82] flex-shrink-0" aria-hidden />
                  <a
                    href={`https://wa.me/${WHATSAPP_WA}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-1 text-gray-600 hover:text-[#047C82] transition-colors"
                  >
                    {contactInfo.whatsappDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#047C82] flex-shrink-0" aria-hidden />
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="inline-block py-1 text-gray-600 hover:text-[#047C82] transition-colors break-all"
                  >
                    {contactInfo.email}
                  </a>
                </li>
              </ul>
              <p className="mt-5 text-xs text-gray-500">Booking line open 24 hours, 7 days a week.</p>
              <Link href="/contact" className="inline-block mt-5">
                <Button className="bg-[#0F0D3E] hover:bg-[#047C82] text-white rounded-lg font-semibold px-6 transition-smooth focus-ring">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>

          {/* Services */}
          <nav aria-label="Services" className="mt-12 border-t border-gray-200 pt-10">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-500 mb-5">Services</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-2.5">
              <HalloweenFooterLink />
              {footerData.services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-sm inline-block py-1 text-gray-600 hover:text-[#047C82] transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      {/* Bottom Footer */}
      <div className="border-t border-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-start gap-4">
            <div className="text-gray-600 text-xs sm:text-sm space-y-1 max-w-xl">
              <p>
                Aylestone Taxis acts as a booking and dispatch service introducing passengers to licensed independent drivers who provide the transport service.
              </p>
              <p>Aylestone Taxis is a trading name of {companyInfo.legalName}.</p>
              <p>
                <span className="font-semibold">Operator:</span> Aylestone Taxis<br />
                753A Aylestone Road, Leicester LE2 8TG
              </p>
              <p className="pt-2">
                {copyrightInfo.text}
              </p>
            </div>
            <div className="flex space-x-6 text-sm">
              {footerData.legal.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="inline-block py-1 text-gray-600 hover:text-gray-800"
                >
                  {link.name}
                </Link>
              ))}
              <CookieSettingsLink className="inline-block py-1 text-gray-600 hover:text-gray-800" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}