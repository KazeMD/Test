import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/shared/Navigation";
import { Footer } from "@/components/shared/Footer";
import { Toaster } from "@/components/ui/toaster";
import { AIAssistant } from "@/components/shared/AIAssistant";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Correy's Automotive Detailing | Premium Auto Detailing",
    template: "%s | Correy's Automotive Detailing",
  },
  description:
    "Premium automotive detailing, paint correction, ceramic coatings, and interior restoration services. Mobile & shop-based detailing for cars, trucks, SUVs, RVs, and boats.",
  keywords: [
    "auto detailing",
    "car detailing",
    "ceramic coating",
    "paint correction",
    "mobile detailing",
    "interior detailing",
    "car wash near me",
    "auto detailing near me",
    "ceramic coating near me",
    "paint correction near me",
  ],
  authors: [{ name: "Correy's Automotive Detailing" }],
  creator: "Correy's Automotive Detailing",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://correysdetailing.com",
    siteName: "Correy's Automotive Detailing",
    title: "Correy's Automotive Detailing | Premium Auto Detailing",
    description:
      "Premium automotive detailing, paint correction, ceramic coatings, and interior restoration services.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Correy's Automotive Detailing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Correy's Automotive Detailing",
    description: "Premium automotive detailing services",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "AutoRepair",
              name: "Correy's Automotive Detailing",
              description:
                "Premium automotive detailing, paint correction, ceramic coatings, and interior restoration services.",
              url: "https://correysdetailing.com",
              telephone: "+1-555-000-0000",
              email: "info@correysdetailing.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "123 Main St",
                addressLocality: "City",
                addressRegion: "State",
                postalCode: "12345",
                addressCountry: "US",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: "37.7749",
                longitude: "-122.4194",
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  opens: "08:00",
                  closes: "18:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Saturday"],
                  opens: "09:00",
                  closes: "16:00",
                },
              ],
              priceRange: "$$",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                reviewCount: "847",
              },
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Detailing Services",
                itemListElement: [
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Full Detail" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Ceramic Coating" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Paint Correction" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Interior Detail" } },
                ],
              },
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased bg-luxury-black`}>
        <div className="noise-overlay" />
        <Navigation />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <AIAssistant />
        <Toaster />
      </body>
    </html>
  );
}
