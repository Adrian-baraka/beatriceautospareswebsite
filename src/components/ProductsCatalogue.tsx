"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Info,
  MessageCircle,
  Search,
  X,
} from "lucide-react";
import {
  buildGeneralEnquiryMessage,
  buildProductEnquiryMessage,
  buildWhatsAppUrl,
} from "@/config/business";
import {
  CATALOG_CATEGORIES,
  CATALOG_ITEMS,
  type CatalogCategoryId,
} from "@/data/catalog";

const VALID_CATEGORY_IDS = new Set<string>(
  CATALOG_CATEGORIES.map((c) => c.id)
);

export function ProductsCatalogue() {
  const searchParams = useSearchParams();
  const initialCategoryParam = searchParams.get("category");

  const [selectedCategory, setSelectedCategory] = useState<CatalogCategoryId>(
    initialCategoryParam && VALID_CATEGORY_IDS.has(initialCategoryParam)
      ? (initialCategoryParam as CatalogCategoryId)
      : "all"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [customPartQuery, setCustomPartQuery] = useState("");

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATALOG_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === "all" || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.compatibility.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const activeCategoryObj = CATALOG_CATEGORIES.find(
    (c) => c.id === selectedCategory
  );

  const customWhatsAppHref = buildWhatsAppUrl(
    customPartQuery.trim()
      ? buildProductEnquiryMessage(customPartQuery.trim())
      : buildGeneralEnquiryMessage()
  );

  return (
    <div className="space-y-8">
      {/* Notice Banner */}
      <div className="flex items-start gap-3 rounded-lg border border-line bg-surface p-4 text-sm text-muted">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
        <p>
          <strong className="font-semibold text-ink">
            Enquiry-based catalogue:
          </strong>{" "}
          Stock availability and pricing vary by vehicle make, model, and year.
          Click{" "}
          <span className="font-medium text-ink">
            Enquire About This Product
          </span>{" "}
          on any item to open WhatsApp with a pre-filled availability request.
        </p>
      </div>

      {/* Search and Category Filters */}
      <div className="space-y-4">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search spare parts, filters, AC, or diagnostics..."
            aria-label="Search spare parts and services"
            className="w-full rounded-md border border-line bg-surface py-3 pl-10 pr-10 text-sm text-ink placeholder:text-muted focus:border-copper focus:outline-none focus:ring-1 focus:ring-copper"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-muted hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div
          role="tablist"
          aria-label="Product categories"
          className="flex flex-wrap gap-2"
        >
          {CATALOG_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category.id)}
                className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  isActive
                    ? "bg-obsidian text-white"
                    : "border border-line bg-surface text-ink hover:border-ink/30 hover:bg-canvas"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {activeCategoryObj && (
          <p className="text-sm text-muted">{activeCategoryObj.description}</p>
        )}
      </div>

      {/* Results grid */}
      {filteredItems.length === 0 ? (
        <div className="rounded-lg border border-line bg-surface p-10 text-center">
          <p className="font-display text-lg font-bold text-ink">
            No matching items in the listed categories
          </p>
          <p className="mt-2 text-sm text-muted">
            We can still check stock for your specific vehicle part directly on
            WhatsApp.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className="rounded-md border border-line px-4 py-2 text-sm font-medium text-ink hover:bg-canvas"
            >
              Reset filters
            </button>
            <a
              href={buildWhatsAppUrl(
                buildProductEnquiryMessage(
                  searchQuery.trim() || "a specific spare part"
                )
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-whatsapp px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
            >
              <MessageCircle className="h-4 w-4" />
              Ask on WhatsApp
            </a>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const whatsappHref = buildWhatsAppUrl(
              buildProductEnquiryMessage(item.name)
            );
            return (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-lg border border-line bg-surface transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-dark">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute left-3 top-3 flex items-center gap-1.5">
                    <span className="rounded bg-obsidian/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                      {item.categoryLabel}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-copper">
                      {item.enquiryType}
                    </span>
                    {item.isVerifiedService && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Core Offering
                      </span>
                    )}
                  </div>

                  <h2 className="mt-2 font-display text-lg font-bold text-ink">
                    {item.name}
                  </h2>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>

                  <div className="mt-4 rounded-md border border-line bg-canvas px-3 py-2 text-xs text-muted">
                    <span className="font-semibold text-ink">
                      Compatibility:
                    </span>{" "}
                    {item.compatibility}
                  </div>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-whatsapp px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Enquire About This Product
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Custom Part Enquiry Box */}
      <div className="rounded-lg border border-neutral-800 bg-obsidian p-6 text-white sm:p-8">
        <div className="grid items-center gap-6 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-copper">
              Custom Part Request
            </p>
            <h2 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
              Need a Specific Part Not Shown Above?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-300">
              Enter your vehicle make, model, year, or part name below to send a
              direct WhatsApp enquiry to our counter.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={customPartQuery}
              onChange={(e) => setCustomPartQuery(e.target.value)}
              placeholder="e.g. 2015 Toyota Prado Cabin Air Filter"
              aria-label="Enter part name and vehicle model"
              className="flex-1 rounded-md border border-neutral-700 bg-slate-dark px-4 py-3 text-sm text-white placeholder:text-neutral-400 focus:border-copper focus:outline-none"
            />
            <a
              href={customWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-whatsapp px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
            >
              <MessageCircle className="h-4 w-4" />
              Send Enquiry
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
