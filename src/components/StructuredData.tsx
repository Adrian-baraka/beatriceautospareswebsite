import { BUSINESS_CONFIG } from "@/config/business";

export function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AutoPartsStore",
    name: BUSINESS_CONFIG.name,
    description: BUSINESS_CONFIG.description,
    telephone: "+255767310310",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Near alpha veterinary, Azimo St",
      addressLocality: "Arusha",
      postalCode: "23000",
      addressCountry: "TZ",
    },
    areaServed: {
      "@type": "City",
      name: "Arusha",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: BUSINESS_CONFIG.rating.score.toString(),
      reviewCount: BUSINESS_CONFIG.rating.reviewCount.toString(),
    },
    url: BUSINESS_CONFIG.siteUrl,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
