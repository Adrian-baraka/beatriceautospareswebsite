export interface BusinessHoursItem {
  days: string;
  hours: string;
  verified: boolean;
}

export interface BusinessService {
  id: string;
  title: string;
  shortDescription: string;
  verified: boolean;
}

/**
 * Central Business Configuration for Beatrice Autospares.
 *
 * Verified details come directly from the provided Google Business Profile.
 * Items marked with `TODO` / `verified: false` are editable placeholders
 * that should be confirmed with the business owner before final launch.
 */
export const BUSINESS_CONFIG = {
  name: "Beatrice Autospares",
  shortName: "Beatrice Autospares",
  tagline: "Automotive Spare Parts & Diagnostic Services in Arusha",
  description:
    "Your trusted automotive spare parts and vehicle service point on Azimo Street, Arusha — offering air and cabin filter replacement, air conditioning service, vehicle engine diagnostics, and spare parts enquiries.",
  siteUrl: "https://beatriceautospares.co.tz", // TODO: Confirm production domain

  contact: {
    phoneDisplay: "0767 310 310",
    phoneHref: "tel:+255767310310",
    // Derived from verified phone 0767 310 310 (+255). TODO: Confirm WhatsApp is active on this number.
    whatsappNumber: "255767310310",
    email: "", // TODO: Add business email if available
  },

  location: {
    addressLine: "Near alpha veterinary, Azimo St, Arusha 23000",
    street: "Azimo St",
    landmark: "Near Alpha Veterinary",
    area: "Mianzini / Kaloleni / Soko Mapya area",
    city: "Arusha",
    postalCode: "23000",
    country: "Tanzania",
    countryCode: "TZ",
    // TODO: Replace with exact verified Google Maps Place ID or coordinates if available
    mapsSearchUrl:
      "https://www.google.com/maps/search/?api=1&query=Near+alpha+veterinary+Azimo+St+Arusha+23000+Tanzania",
    mapsEmbedUrl:
      "https://www.google.com/maps?q=Azimo+St,+Arusha+23000,+Tanzania&output=embed",
    directionsNote:
      "Located on Azimo Street near Alpha Veterinary, serving drivers across the Mianzini, Kaloleni, and Soko Mapya areas in Arusha.",
  },

  rating: {
    score: 5.0,
    reviewCount: 5,
    source: "Google Business Profile",
  },

  hours: {
    summary: "Open · Closes 5:00 PM",
    closingTimeVerified: "5:00 PM",
    schedule: [
      {
        days: "Monday – Friday",
        hours: "Closes 5:00 PM (Opening time to be confirmed)",
        verified: false,
      },
      {
        days: "Saturday",
        hours: "Confirm Saturday hours",
        verified: false,
      },
      {
        days: "Sunday",
        hours: "Confirm Sunday hours",
        verified: false,
      },
    ] satisfies BusinessHoursItem[],
  },

  verifiedServices: [
    {
      id: "air-cabin-filters",
      title: "Air & Cabin Filter Replacement",
      shortDescription:
        "Clean engine air intake and cabin filtration replacement to protect engine performance and interior air quality.",
      verified: true,
    },
    {
      id: "air-conditioning",
      title: "Air Conditioning",
      shortDescription:
        "Automotive air conditioning inspection, servicing, and cooling system component enquiries.",
      verified: true,
    },
    {
      id: "engine-diagnostic",
      title: "Vehicle Engine Diagnostic",
      shortDescription:
        "Electronic engine diagnostic checks to identify fault codes, sensor issues, and performance concerns accurately.",
      verified: true,
    },
  ] satisfies BusinessService[],

  about: {
    // Editable placeholder — no founding year or unverified history is fabricated
    storyPlaceholder:
      "Beatrice Autospares serves motorists, mechanics, and vehicle owners in Arusha from our location on Azimo Street near Alpha Veterinary. Contact us directly by phone or WhatsApp to confirm part availability, vehicle fitment, or workshop service times.",
    storyNeedsConfirmation: true,
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BUSINESS_CONFIG.contact.whatsappNumber}?text=${encoded}`;
}

export function buildProductEnquiryMessage(productName: string): string {
  return `Hello Beatrice Autospares, I would like to enquire about ${productName}. Is it available, and what is its price?`;
}

export function buildGeneralEnquiryMessage(
  name?: string,
  phone?: string,
  enquiry?: string
): string {
  if (!name && !enquiry) {
    return "Hello Beatrice Autospares, I would like to make an enquiry about spare parts or vehicle service.";
  }
  const parts = [
    "Hello Beatrice Autospares,",
    name ? `Name: ${name}` : null,
    phone ? `Phone: ${phone}` : null,
    enquiry ? `Enquiry: ${enquiry}` : null,
  ].filter(Boolean);
  return parts.join("\n");
}
