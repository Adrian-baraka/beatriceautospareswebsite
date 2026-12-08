import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductsCatalogue } from "@/components/ProductsCatalogue";
import { BUSINESS_CONFIG } from "@/config/business";

export const metadata: Metadata = {
  title: "Products & Spare Parts",
  description: `Explore automotive spare parts and services at ${BUSINESS_CONFIG.name} in Arusha — air and cabin filters, air conditioning parts, engine diagnostics, and direct WhatsApp enquiries.`,
};

export default function ProductsPage() {
  return (
    <div className="bg-canvas py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl pb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-copper">
            Spare Parts &amp; Services
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
            Products &amp; Enquiry Catalogue
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Filter by category or search for the component or workshop service
            you need. Every item connects directly to our WhatsApp counter for
            fast stock and price confirmation.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="rounded-lg border border-line bg-surface p-8 text-sm text-muted">
              Loading spare parts catalogue...
            </div>
          }
        >
          <ProductsCatalogue />
        </Suspense>
      </div>
    </div>
  );
}
