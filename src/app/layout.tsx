import type { Metadata } from "next";
import { Playfair_Display, Playfair_Display_SC, Outfit, Inter, Karla } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import ErrorBoundary from "@/components/ErrorBoundary";
import { Suspense } from 'react';

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const playfairSC = Playfair_Display_SC({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-playfair-sc" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const karla = Karla({ subsets: ["latin"], variable: "--font-karla" });

const SITE_URL = "https://www.sangeet.hk";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sangeet Restaurant | South Asian & Nepali Fine Dining in Wan Chai, Hong Kong",
    template: "%s",
  },
  description:
    "Authentic South Asian & Nepali fine dining at 17 Fenwick Street, Wan Chai, Hong Kong. Tandoori grills, slow-cooked regional curries, Himalayan specialties, and craft cocktails.",
  openGraph: {
    type: "website",
    locale: "en_HK",
    siteName: "Sangeet Restaurant",
    images: [
      {
        url: "/images/hero-interior.jpg",
        width: 1200,
        height: 630,
        alt: "Sangeet Restaurant Interior in Wan Chai, Hong Kong",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
};

const LoadingFallback = () => (
  <div className="min-h-screen bg-sangeet-neutral-950 flex items-center justify-center">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sangeet-400"></div>
  </div>
);

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": `${SITE_URL}/#restaurant`,
  "name": "Sangeet Restaurant",
  "url": SITE_URL,
  "image": `${SITE_URL}/images/hero-interior.jpg`,
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "17 Fenwick Street",
    "addressLocality": "Wan Chai",
    "addressRegion": "Hong Kong Island",
    "addressCountry": "HK"
  },
  "telephone": "+852 26568820",
  "email": "info@sangeet.hk",
  "menu": `${SITE_URL}/menu`,
  "servesCuisine": ["South Asian", "Indian", "Nepali", "Tandoori"],
  "priceRange": "HK$$",
  "acceptsReservations": `${SITE_URL}/reservations`,
  "currenciesAccepted": "HKD",
  "sameAs": [
    "https://www.facebook.com/sangeetrestaurant",
    "https://www.instagram.com/sangeet_wanchai/"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
        />
      </head>
      <body className={`${playfair.variable} ${playfairSC.variable} ${outfit.variable} ${inter.variable} ${karla.variable} font-sans`}>
        <ErrorBoundary>
          <Providers>
            <Suspense fallback={<LoadingFallback />}>
              {children}
            </Suspense>
          </Providers>
        </ErrorBoundary>
      </body>
    </html>
  );
}
