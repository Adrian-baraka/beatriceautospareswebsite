import Link from "next/link";
import { MapPin, Phone, Clock, Star, Wrench, ArrowUpRight } from "lucide-react";
import {
  BUSINESS_CONFIG,
  buildGeneralEnquiryMessage,
  buildWhatsAppUrl,
} from "@/config/business";

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(buildGeneralEnquiryMessage());

  return (
    <footer className="border-t border-neutral-800 bg-obsidian text-neutral-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand summary */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-copper text-white">
                <Wrench className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display text-base font-bold text-white">
                  {BUSINESS_CONFIG.name}
                </p>
                <p className="text-xs text-neutral-400">
                  Arusha, Tanzania
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-neutral-400">
              {BUSINESS_CONFIG.description}
            </p>
            <div className="inline-flex items-center gap-2 rounded-md border border-neutral-800 bg-slate-dark px-3 py-1.5 text-xs text-neutral-200">
              <Star className="h-3.5 w-3.5 fill-copper text-copper" />
              <span className="font-semibold text-white">
                {BUSINESS_CONFIG.rating.score.toFixed(1)}
              </span>
              <span className="text-neutral-400">
                ({BUSINESS_CONFIG.rating.reviewCount} Google Reviews)
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-white"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="transition-colors hover:text-white"
                >
                  Products & Spare Parts
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-white"
                >
                  About Beatrice Autospares
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-white"
                >
                  Contact & Directions
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified Services */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Key Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-400">
              {BUSINESS_CONFIG.verifiedServices.map((service) => (
                <li key={service.id}>
                  <Link
                    href="/products"
                    className="transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-copper transition-colors hover:text-white"
                >
                  Enquire on WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Location */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Visit or Call
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                <span className="text-neutral-300">
                  {BUSINESS_CONFIG.location.addressLine}
                  <span className="mt-0.5 block text-xs text-neutral-500">
                    {BUSINESS_CONFIG.location.area}
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-copper" />
                <a
                  href={BUSINESS_CONFIG.contact.phoneHref}
                  className="font-medium text-white transition-colors hover:text-copper"
                >
                  {BUSINESS_CONFIG.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                <span className="text-neutral-300">
                  {BUSINESS_CONFIG.hours.summary}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-neutral-800 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center">
          <p>
            © 2026 {BUSINESS_CONFIG.name}. All rights
            reserved.
          </p>
          <p>
            Azimo St, Arusha 23000, Tanzania · Enquiries via Phone &amp; WhatsApp
          </p>
        </div>
      </div>
    </footer>
  );
}
