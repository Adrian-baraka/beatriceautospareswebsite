"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Phone, MessageCircle, Wrench } from "lucide-react";
import {
  BUSINESS_CONFIG,
  buildGeneralEnquiryMessage,
  buildWhatsAppUrl,
} from "@/config/business";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products & Parts" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappUrl = buildWhatsAppUrl(buildGeneralEnquiryMessage());

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface/95 backdrop-blur-md">
      {/* Top utility bar — desktop */}
      <div className="hidden border-b border-line bg-obsidian text-xs text-neutral-300 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <div className="flex items-center gap-6">
            <span>{BUSINESS_CONFIG.location.addressLine}</span>
            <span className="text-neutral-500">|</span>
            <span>{BUSINESS_CONFIG.hours.summary}</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={BUSINESS_CONFIG.contact.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-white transition-colors hover:text-copper"
            >
              <Phone className="h-3.5 w-3.5 text-copper" />
              {BUSINESS_CONFIG.contact.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label={`${BUSINESS_CONFIG.name} Home`}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-obsidian text-white transition-colors group-hover:bg-copper">
            <Wrench className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-base font-bold tracking-tight text-ink sm:text-lg">
              {BUSINESS_CONFIG.name}
            </span>
            <span className="text-[11px] font-medium uppercase tracking-wider text-muted">
              Arusha · Azimo St
            </span>
          </div>
        </Link>

        {/* Desktop links */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? "text-copper"
                    : "text-ink/80 hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={BUSINESS_CONFIG.contact.phoneHref}
            className="inline-flex items-center gap-2 rounded-md border border-line px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:border-ink/30 hover:bg-canvas"
          >
            <Phone className="h-4 w-4 text-copper" />
            <span>Call</span>
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-whatsapp px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp Enquiry</span>
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md border border-line p-2 text-ink transition-colors hover:bg-canvas md:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-line bg-surface px-4 pb-6 pt-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-canvas text-copper"
                      : "text-ink hover:bg-canvas"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-line pt-4">
            <a
              href={BUSINESS_CONFIG.contact.phoneHref}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-line px-4 py-2.5 text-sm font-semibold text-ink"
            >
              <Phone className="h-4 w-4 text-copper" />
              Call {BUSINESS_CONFIG.contact.phoneDisplay}
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-whatsapp px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
