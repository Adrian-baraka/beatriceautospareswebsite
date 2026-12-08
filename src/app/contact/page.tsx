import type { Metadata } from "next";
import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { ContactEnquiryForm } from "@/components/ContactEnquiryForm";
import {
  BUSINESS_CONFIG,
  buildGeneralEnquiryMessage,
  buildWhatsAppUrl,
} from "@/config/business";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${BUSINESS_CONFIG.name} at ${BUSINESS_CONFIG.location.addressLine}. Call ${BUSINESS_CONFIG.contact.phoneDisplay} or send a WhatsApp enquiry.`,
};

export default function ContactPage() {
  const whatsappUrl = buildWhatsAppUrl(buildGeneralEnquiryMessage());

  return (
    <div className="bg-canvas py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl pb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-copper">
            Contact &amp; Directions
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
            Visit or Message {BUSINESS_CONFIG.name}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Reach out by phone or WhatsApp to confirm part availability, or
            visit us on Azimo Street near Alpha Veterinary in Arusha.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left column: Contact Info & Directions */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-lg border border-line bg-surface p-6">
              <h2 className="font-display text-lg font-bold text-ink">
                Direct Contact
              </h2>

              <div className="mt-5 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-copper" />
                  <div>
                    <p className="font-semibold text-ink">Phone</p>
                    <a
                      href={BUSINESS_CONFIG.contact.phoneHref}
                      className="mt-0.5 inline-block text-base font-bold text-ink transition-colors hover:text-copper"
                    >
                      {BUSINESS_CONFIG.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-copper" />
                  <div>
                    <p className="font-semibold text-ink">WhatsApp</p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1.5 font-medium text-copper hover:text-copper-hover"
                    >
                      Chat on WhatsApp ({BUSINESS_CONFIG.contact.phoneDisplay})
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-copper" />
                  <div>
                    <p className="font-semibold text-ink">Physical Address</p>
                    <p className="mt-0.5 text-muted">
                      {BUSINESS_CONFIG.location.addressLine}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">
                      {BUSINESS_CONFIG.location.area}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-copper" />
                  <div className="w-full">
                    <p className="font-semibold text-ink">Opening Hours</p>
                    <p className="mt-0.5 font-medium text-emerald-700">
                      {BUSINESS_CONFIG.hours.summary}
                    </p>
                    <dl className="mt-3 space-y-1.5 border-t border-line pt-3 text-xs">
                      {BUSINESS_CONFIG.hours.schedule.map((row) => (
                        <div
                          key={row.days}
                          className="flex justify-between gap-2"
                        >
                          <dt className="font-medium text-ink">{row.days}</dt>
                          <dd className="text-right text-muted">{row.hours}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-line bg-surface p-6">
              <div className="flex items-center gap-2 text-ink">
                <Navigation className="h-5 w-5 text-copper" />
                <h2 className="font-display text-lg font-bold">
                  Directions Landmark
                </h2>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {BUSINESS_CONFIG.location.directionsNote}
              </p>
              <a
                href={BUSINESS_CONFIG.location.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-md border border-line px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-canvas"
              >
                Open in Google Maps
                <ExternalLink className="h-4 w-4 text-copper" />
              </a>
            </div>
          </div>

          {/* Right column: Enquiry Form & Map */}
          <div className="space-y-6 lg:col-span-7">
            <ContactEnquiryForm />

            <div className="overflow-hidden rounded-lg border border-line bg-surface">
              <div className="border-b border-line px-5 py-3.5">
                <h2 className="font-display text-sm font-bold uppercase tracking-wider text-ink">
                  Azimo St, Arusha — Map Location
                </h2>
              </div>
              <div className="aspect-[16/10] w-full bg-canvas">
                <iframe
                  title={`${BUSINESS_CONFIG.name} Location Map`}
                  src={BUSINESS_CONFIG.location.mapsEmbedUrl}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
