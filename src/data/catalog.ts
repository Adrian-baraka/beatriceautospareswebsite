export type CatalogCategoryId =
  | "all"
  | "filters"
  | "air-conditioning"
  | "diagnostics"
  | "engine-maintenance"
  | "brakes-suspension";

export interface CatalogCategory {
  id: CatalogCategoryId;
  label: string;
  description: string;
  isVerifiedFocus: boolean;
}

export interface CatalogItem {
  id: string;
  name: string;
  category: Exclude<CatalogCategoryId, "all">;
  categoryLabel: string;
  description: string;
  compatibility: string;
  image: string;
  isVerifiedService: boolean;
  enquiryType: "Part Enquiry" | "Service & Part Enquiry" | "Diagnostic Service";
}

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  {
    id: "all",
    label: "All Products & Services",
    description: "Browse all automotive spare parts and workshop services.",
    isVerifiedFocus: true,
  },
  {
    id: "filters",
    label: "Air & Cabin Filters",
    description: "Engine air filters, cabin filters, and replacement service.",
    isVerifiedFocus: true,
  },
  {
    id: "air-conditioning",
    label: "Air Conditioning",
    description: "Automotive AC servicing, compressors, condensers, and cooling parts.",
    isVerifiedFocus: true,
  },
  {
    id: "diagnostics",
    label: "Engine Diagnostics",
    description: "Vehicle engine diagnostic scanning and fault-finding.",
    isVerifiedFocus: true,
  },
  {
    id: "engine-maintenance",
    label: "Engine & Service Spares",
    description:
      "General engine maintenance spares — enquire with your vehicle details to confirm stock.",
    isVerifiedFocus: false,
  },
  {
    id: "brakes-suspension",
    label: "Brakes & Suspension",
    description:
      "Brake pads, rotors, and suspension components — enquire to confirm availability.",
    isVerifiedFocus: false,
  },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: "engine-air-filter",
    name: "Engine Air Filter & Replacement",
    category: "filters",
    categoryLabel: "Air & Cabin Filters",
    description:
      "Engine air filtration elements designed to keep dust and debris out of your intake system, with replacement available on-site.",
    compatibility: "Confirm fitment by vehicle make, model, year, or part number",
    image: "/images/cat-filters.jpg",
    isVerifiedService: true,
    enquiryType: "Service & Part Enquiry",
  },
  {
    id: "cabin-air-filter",
    name: "Cabin Air Filter & Replacement",
    category: "filters",
    categoryLabel: "Air & Cabin Filters",
    description:
      "Interior cabin filtration to improve airflow and reduce dust inside the passenger cabin, paired with professional replacement.",
    compatibility: "Confirm fitment by vehicle make, model & year",
    image: "/images/cat-filters.jpg",
    isVerifiedService: true,
    enquiryType: "Service & Part Enquiry",
  },
  {
    id: "ac-service-system",
    name: "Automotive Air Conditioning Service",
    category: "air-conditioning",
    categoryLabel: "Air Conditioning",
    description:
      "Inspection and servicing for vehicle air conditioning systems to restore reliable cabin cooling in Arusha driving conditions.",
    compatibility: "Passenger cars, 4x4s, SUVs & light commercial vehicles",
    image: "/images/cat-ac.jpg",
    isVerifiedService: true,
    enquiryType: "Service & Part Enquiry",
  },
  {
    id: "ac-compressor-condenser",
    name: "AC Compressors, Condensers & Cooling Parts",
    category: "air-conditioning",
    categoryLabel: "Air Conditioning",
    description:
      "Enquire about availability of automotive AC compressors, condensers, expansion valves, and related cooling components.",
    compatibility: "Confirm fitment with chassis / VIN or sample part",
    image: "/images/cat-ac.jpg",
    isVerifiedService: true,
    enquiryType: "Part Enquiry",
  },
  {
    id: "vehicle-engine-diagnostic",
    name: "Vehicle Engine Diagnostic Check",
    category: "diagnostics",
    categoryLabel: "Engine Diagnostics",
    description:
      "Electronic engine diagnostic scanning to read fault codes, check sensor readings, and pinpoint check-engine warning causes.",
    compatibility: "Compatible with OBD-II equipped petrol & diesel vehicles",
    image: "/images/cat-diagnostics.jpg",
    isVerifiedService: true,
    enquiryType: "Diagnostic Service",
  },
  {
    id: "oil-fuel-filters",
    name: "Oil & Fuel Service Filters",
    category: "engine-maintenance",
    categoryLabel: "Engine & Service Spares",
    description:
      "Routine service filtration enquiries for scheduled vehicle maintenance. Message us with your vehicle model to verify stock.",
    compatibility: "Confirm fitment by engine code, model & year",
    image: "/images/cat-filters.jpg",
    isVerifiedService: false,
    enquiryType: "Part Enquiry",
  },
  {
    id: "belts-ignition-spares",
    name: "Drive Belts, Spark Plugs & Engine Spares",
    category: "engine-maintenance",
    categoryLabel: "Engine & Service Spares",
    description:
      "Enquire for availability on serpentine belts, ignition components, sensors, and general engine bay replacement parts.",
    compatibility: "Confirm fitment by vehicle make, model & engine size",
    image: "/images/cat-diagnostics.jpg",
    isVerifiedService: false,
    enquiryType: "Part Enquiry",
  },
  {
    id: "brake-pads-rotors",
    name: "Brake Pads & Disc Rotors",
    category: "brakes-suspension",
    categoryLabel: "Brakes & Suspension",
    description:
      "Front and rear brake pad sets and disc rotors. Send your vehicle details via WhatsApp to confirm stock and pricing.",
    compatibility: "Confirm fitment by vehicle make, model & year",
    image: "/images/cat-engine-parts.jpg",
    isVerifiedService: false,
    enquiryType: "Part Enquiry",
  },
  {
    id: "suspension-bushings-shocks",
    name: "Shock Absorbers, Bushings & Steering Parts",
    category: "brakes-suspension",
    categoryLabel: "Brakes & Suspension",
    description:
      "Suspension and steering wear components for rough and urban roads. Enquire directly for current stock availability.",
    compatibility: "Confirm fitment by vehicle model or sample part",
    image: "/images/cat-engine-parts.jpg",
    isVerifiedService: false,
    enquiryType: "Part Enquiry",
  },
];
