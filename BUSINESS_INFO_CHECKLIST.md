# Beatrice Autospares — Business Information Checklist

All verified details from the provided Google Business Profile have been integrated into `src/config/business.ts`. The items below are placeholders or unverified details that should be confirmed with the business owner before publishing to production.

## 1. Contact & Hours (Verify in `src/config/business.ts`)
- [ ] **WhatsApp Line:** Confirm that `0767 310 310` (`+255 767 310 310`) is active on WhatsApp for customer enquiries.
- [ ] **Opening Time:** Confirm daily opening time (currently only `Closes 5:00 PM` is verified).
- [ ] **Weekend Hours:** Confirm Saturday and Sunday opening/closing hours.
- [ ] **Email Address:** Add an official business email address if available.
- [ ] **Production Domain:** Update `siteUrl` in `src/config/business.ts` once the domain is registered.

## 2. Inventory & Brands (Verify in `src/data/catalog.ts`)
- [ ] **Stocked Product List:** Confirm specific spare parts, stocked OEM/aftermarket brands, and vehicle makes (e.g., Toyota, Nissan, Subaru, Mitsubishi, etc.) most commonly stocked.
- [ ] **Additional Services:** Confirm any other workshop services beyond the three listed (`Air and cabin filter replacement`, `Air conditioning`, `Vehicle engine diagnostic`).

## 3. Location & Photography
- [ ] **Exact Google Maps Pin:** Replace `mapsEmbedUrl` with the exact Google Maps Embed URL / Place ID for Beatrice Autospares on Azimo St, Arusha.
- [ ] **Real Photography:** Replace the studio/editorial images in `public/images/` with authentic photos of the Beatrice Autospares storefront, counter, and stocked parts.

## 4. Brand & About Story
- [ ] **Official Logo & Brand Colors:** Replace the typographic/emblem logo if an official logo file exists, and adjust CSS variables in `src/app/globals.css` if official brand colors differ.
- [ ] **Business History:** Add founding year, story, or team details in `BUSINESS_CONFIG.about` if desired.
