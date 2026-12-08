import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StructuredData } from "@/components/StructuredData";
import { BUSINESS_CONFIG } from "@/config/business";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS_CONFIG.siteUrl),
  title: {
    default: `${BUSINESS_CONFIG.name} | Automotive Spare Parts & Service in Arusha`,
    template: `%s | ${BUSINESS_CONFIG.name}`,
  },
  description: BUSINESS_CONFIG.description,
  keywords: [
    "Beatrice Autospares",
    "Arusha auto spares",
    "automotive spare parts Arusha",
    "Azimo Street Arusha",
    "air and cabin filter replacement Arusha",
    "car air conditioning Arusha",
    "vehicle engine diagnostic Arusha",
  ],
  openGraph: {
    type: "website",
    locale: "en_TZ",
    siteName: BUSINESS_CONFIG.name,
    title: `${BUSINESS_CONFIG.name} | Automotive Spare Parts & Service in Arusha`,
    description: BUSINESS_CONFIG.description,
    images: [
      {
        url: "/images/hero-autospares.jpg",
        width: 1600,
        height: 900,
        alt: `${BUSINESS_CONFIG.name} — Automotive Spare Parts & Diagnostics in Arusha`,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-canvas text-ink">
        <StructuredData />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
