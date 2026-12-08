import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
  Wrench,
} from "lucide-react";
import {
  BUSINESS_CONFIG,
  buildGeneralEnquiryMessage,
  buildWhatsAppUrl,
} from "@/config/business";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${BUSINESS_CONFIG.name} on Azimo Street, Arusha — our spare parts enquiries, air & cabin filter replacement, air conditioning, and vehicle engine diagnostic services.`,
};

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Honest Availability & Fitment",
    description:
      "We confirm part compatibility with your vehicle make, model, and year before you make the trip, avoiding guesswork and wasted time.",
  },
  {
    icon: Wrench,
    title: "Diagnostic-Backed Approach",
    description:
      "With on-site vehicle engine diagnostics alongside air conditioning and filter services, we help identify what your vehicle actually needs.",
  },
  {
    icon: Phone,
    title: "Direct, Accessible Support",
    description:
      "Reach our counter directly by phone or WhatsApp for straightforward answers on stock, service readiness, and directions.",
  },
];

export default function AboutPage() {
  const whatsappUrl = buildWhatsAppUrl(buildGeneralEnquiryMessage());

  return (
    <div className="bg-canvas">
      {/* Page Header */}
      <section className="border-b border-line bg-obsidian py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-copper">
              About {BUSINESS_CONFIG.name}
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Dependable Auto Spares &amp; Vehicle Care on Azimo Street, Arusha
            </h1>
            <p className="mt-4 text-base leading-relaxed text-neutral-300">
              {BUSINESS_CONFIG.about.storyPlaceholder}
            </p>
          </div>
        </div>
      </section>

      {/* Main Intro & Workshop Image */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-line bg-slate-dark">
            <Image
              src="/images/about-workshop.jpg"
              alt="Beatrice Autospares counter and service area"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                Serving Arusha Motorists &amp; Workshops
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                Located at{" "}
                <strong className="font-medium text-ink">
                  {BUSINESS_CONFIG.location.addressLine}
                </strong>{" "}
                ({BUSINESS_CONFIG.location.area}), we provide convenient access
                for daily drivers, commercial vehicles, and local mechanics
                looking for reliable spare parts enquiries and key maintenance
                services.
              </p>
            </div>

            <div className="rounded-lg border border-line bg-surface p-5">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-ink">
                Verified Services
              </h3>
              <ul className="mt-3 space-y-3">
                {BUSINESS_CONFIG.verifiedServices.map((service) => (
                  <li key={service.id} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                    <div>
                      <p className="text-sm font-semibold text-ink">
                        {service.title}
                      </p>
                      <p className="text-xs leading-relaxed text-muted">
                        {service.shortDescription}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-3 rounded-lg border border-line bg-surface px-4 py-3 text-sm">
              <Star className="h-5 w-5 fill-copper text-copper" />
              <span className="font-semibold text-ink">
                {BUSINESS_CONFIG.rating.score.toFixed(1)} out of 5.0
              </span>
              <span className="text-muted">
                based on {BUSINESS_CONFIG.rating.reviewCount} Google Business
                Profile reviews
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-line bg-surface py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-copper">
              Our Commitment
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
              How We Work With Our Customers
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {VALUES.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="rounded-lg border border-line bg-canvas p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-obsidian text-copper">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-ink">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-lg border border-line bg-surface p-6 sm:p-10 lg:flex-row lg:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-copper">
              <MapPin className="h-4 w-4" />
              Azimo St, Arusha
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-ink">
              Ready to Check a Part or Book a Diagnostic?
            </h2>
            <p className="mt-1.5 text-sm text-muted">
              Browse our product categories or reach us directly on WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-md bg-obsidian px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-dark"
            >
              Explore Products
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-whatsapp px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
