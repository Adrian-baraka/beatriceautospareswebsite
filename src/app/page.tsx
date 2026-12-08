import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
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
import { CATALOG_CATEGORIES } from "@/data/catalog";

const FEATURED_CATEGORIES = [
  {
    id: "filters",
    title: "Air & Cabin Filters",
    subtitle: "Verified Service & Parts",
    description:
      "Engine air and cabin filter replacement and enquiries to keep your vehicle breathing clean.",
    image: "/images/cat-filters.jpg",
  },
  {
    id: "air-conditioning",
    title: "Air Conditioning",
    subtitle: "Verified Service & Parts",
    description:
      "Automotive AC inspection, servicing, and cooling system component enquiries.",
    image: "/images/cat-ac.jpg",
  },
  {
    id: "diagnostics",
    title: "Vehicle Engine Diagnostic",
    subtitle: "Verified Workshop Service",
    description:
      "Electronic engine diagnostic scanning to pinpoint fault codes and sensor issues.",
    image: "/images/cat-diagnostics.jpg",
  },
  {
    id: "brakes-suspension",
    title: "Brakes, Suspension & Engine Spares",
    subtitle: "Enquire for Stock & Fitment",
    description:
      "Brake pads, rotors, shocks, belts, and service parts — message us with your vehicle model.",
    image: "/images/cat-engine-parts.jpg",
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    icon: Star,
    title: "5.0-Star Google Rated",
    description:
      "Rated 5.0 out of 5 across 5 Google Business Profile reviews from motorists in Arusha.",
  },
  {
    icon: Wrench,
    title: "Parts & Key Workshop Services",
    description:
      "Beyond spare-parts enquiries, we handle air and cabin filter replacement, air conditioning, and vehicle engine diagnostics.",
  },
  {
    icon: MessageCircle,
    title: "Direct Fitment Confirmation",
    description:
      "Send your vehicle make, model, or part name via WhatsApp or phone to confirm availability before you visit.",
  },
  {
    icon: MapPin,
    title: "Central Arusha Location",
    description:
      "Easy to reach on Azimo Street near Alpha Veterinary, serving Mianzini, Kaloleni, and Soko Mapya.",
  },
];

export default function HomePage() {
  const whatsappUrl = buildWhatsAppUrl(buildGeneralEnquiryMessage());

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-obsidian text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-autospares.jpg"
            alt="Automotive spare parts and engine bay at Beatrice Autospares in Arusha"
            fill
            priority
            className="object-cover object-center brightness-110 contrast-105"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian/80 via-obsidian/45 to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-neutral-200 backdrop-blur-sm">
              <span className="inline-flex items-center gap-1 text-copper">
                <Star className="h-3.5 w-3.5 fill-copper" />
                {BUSINESS_CONFIG.rating.score.toFixed(1)}
              </span>
              <span>
                ({BUSINESS_CONFIG.rating.reviewCount} Reviews) · Azimo St,
                Arusha
              </span>
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              Reliable Automotive Spare Parts &amp; Diagnostics in Arusha
            </h1>

            <p className="mt-5 text-base leading-relaxed text-neutral-300 sm:text-lg">
              {BUSINESS_CONFIG.name} supplies quality spare parts enquiries
              alongside essential vehicle services—including air and cabin
              filter replacement, air conditioning, and engine diagnostics—on
              Azimo Street near Alpha Veterinary.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-copper px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-copper-hover"
              >
                Explore Products
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-whatsapp px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-whatsapp-hover"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Enquiry
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-neutral-300 transition-colors hover:text-white"
              >
                Contact &amp; Directions
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Quick Facts Bar */}
      <section
        aria-label="Business highlights"
        className="border-b border-line bg-surface"
      >
        <div className="mx-auto grid max-w-7xl divide-y divide-line px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3.5 py-5 sm:pr-6">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-copper" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                Location
              </p>
              <p className="mt-0.5 text-sm font-medium text-ink">
                {BUSINESS_CONFIG.location.addressLine}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 py-5 sm:px-6">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-copper" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                Opening Hours
              </p>
              <p className="mt-0.5 text-sm font-medium text-ink">
                {BUSINESS_CONFIG.hours.summary}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 py-5 sm:pl-6">
            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-copper" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                Phone &amp; WhatsApp
              </p>
              <a
                href={BUSINESS_CONFIG.contact.phoneHref}
                className="mt-0.5 inline-block text-sm font-semibold text-ink transition-colors hover:text-copper"
              >
                {BUSINESS_CONFIG.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-copper">
              Products &amp; Services
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
              Spare Parts &amp; Workshop Solutions
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
              Browse our core service areas and spare-parts categories. Select
              any item to enquire directly on WhatsApp for stock availability
              and pricing.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-copper transition-colors hover:text-copper-hover"
          >
            View full catalogue ({CATALOG_CATEGORIES.length - 1} categories)
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_CATEGORIES.map((category) => (
            <Link
              key={category.id}
              href={`/products?category=${category.id}`}
              className="group flex flex-col overflow-hidden rounded-lg border border-line bg-surface transition-all hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-md"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-dark">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-copper">
                  {category.subtitle}
                </span>
                <h3 className="mt-1.5 font-display text-lg font-bold text-ink group-hover:text-copper">
                  {category.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {category.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-ink">
                  Explore category
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Choose Beatrice Autospares */}
      <section className="border-y border-line bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-copper">
              Why Choose Us
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
              Built on Practical Service &amp; Honest Communication
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
              Whether you need a replacement filter, AC attention, an engine
              diagnostic scan, or a specific spare part for your vehicle, we
              make it straightforward to check and get sorted.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-lg border border-line bg-canvas p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-obsidian text-copper">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Business Introduction / About Preview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-line bg-slate-dark">
            <Image
              src="/images/about-workshop.jpg"
              alt="Beatrice Autospares spare parts counter and service bay"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-copper">
              About Beatrice Autospares
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
              Your Neighbourhood Auto Spares &amp; Diagnostic Point in Arusha
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              {BUSINESS_CONFIG.about.storyPlaceholder}
            </p>

            <ul className="mt-6 space-y-2.5 text-sm text-ink">
              {BUSINESS_CONFIG.verifiedServices.map((service) => (
                <li key={service.id} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-copper" />
                  <span>{service.title}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-md bg-obsidian px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-dark"
              >
                Learn More About Us
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-canvas"
              >
                Get Directions
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Enquiry CTA Banner */}
      <section className="bg-obsidian py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-copper">
              <ShieldCheck className="h-4 w-4" />
              Fast Availability Check
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Looking for a Specific Spare Part or Diagnostic Check?
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-neutral-300 sm:text-base">
              Send us your vehicle make, model, and the part you need on
              WhatsApp—or call us directly on{" "}
              <span className="font-semibold text-white">
                {BUSINESS_CONFIG.contact.phoneDisplay}
              </span>{" "}
              before 5:00 PM.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-whatsapp px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
            >
              <MessageCircle className="h-4 w-4" />
              Message on WhatsApp
            </a>
            <a
              href={BUSINESS_CONFIG.contact.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Phone className="h-4 w-4" />
              Call {BUSINESS_CONFIG.contact.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
