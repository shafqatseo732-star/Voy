import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: "VOY BOUTIQUE | Women's Fashion Boutique in Muharraq, Bahrain",
  description: "Discover VOY BOUTIQUE, a refined women's fashion boutique in Muharraq, Bahrain. Explore elegant boutique styles and visit us for a personalized shopping experience.",
  keywords: [
    "VOY BOUTIQUE",
    "Women's Boutique in Muharraq",
    "Women's Fashion Boutique in Bahrain",
    "Boutique in Muharraq Bahrain",
    "Ladies Fashion Boutique Bahrain",
    "Women's Dresses in Muharraq",
    "Fashion Boutique Bahrain"
  ],
  authors: [{ name: "VOY BOUTIQUE" }],
  openGraph: {
    title: "VOY BOUTIQUE | Women's Fashion Boutique in Muharraq, Bahrain",
    description: "Discover VOY BOUTIQUE, a refined women's fashion boutique in Muharraq, Bahrain.",
    url: "https://maps.app.goo.gl/yp3HiFfMv2mihe7w8",
    siteName: "VOY BOUTIQUE",
    images: [
      {
        url: "/images/hero_banner.jpg",
        width: 1200,
        height: 630,
        alt: "VOY BOUTIQUE Muharraq Bahrain",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  "name": "VOY BOUTIQUE",
  "description": "Refined women's fashion boutique and bespoke sewing shop in Muharraq, Bahrain.",
  "image": "/images/boutique_interior.jpg",
  "telephone": "+973 3999 1193",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "425, Muharraq 495",
    "addressLocality": "Muharraq",
    "addressCountry": "BH"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 26.2572,
    "longitude": 50.6119
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "10:00",
      "closes": "13:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "16:00",
      "closes": "22:00"
    }
  ],
  "hasMap": "https://maps.app.goo.gl/yp3HiFfMv2mihe7w8",
  "priceRange": "$$"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="bg-[#FAF8F5] text-[#1C1B1A] antialiased selection:bg-[#E8E2D9] selection:text-[#1C1B1A]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

