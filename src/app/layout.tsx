import type { Metadata, Viewport } from "next";
import { Barlow } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { JsonLd } from "@/lib/metadata";
import { site } from "@/lib/site";
import "./globals.css";

// One typeface throughout: Barlow, the closest openly licensed match to the DIN
// wordmark in the Bali Pilates Plus logo.
const barlow = Barlow({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Reformer Pilates Studio in Seminyak, Bali | Bali Pilates Plus",
    template: "%s | Bali Pilates Plus",
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_GB",
    title: "Bali Pilates Plus Seminyak | Premier Pilates Studio in Seminyak",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Bali Pilates Plus Seminyak | Premier Pilates Studio in Seminyak",
    description: site.description,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#f6f4ef",
};

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "ExerciseGym",
  "@id": `${site.url}/#studio`,
  name: site.name,
  url: site.url,
  image: `${site.url}/opengraph-image.jpg`,
  telephone: "+6281246365125",
  email: site.emails.studio,
  priceRange: "$$",
  foundingDate: String(site.founded),
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  geo: { "@type": "GeoCoordinates", latitude: site.address.geo.lat, longitude: site.address.geo.lng },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "18:30" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday", "Sunday"], opens: "08:00", closes: "12:00" },
  ],
  sameAs: Object.values(site.social),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={barlow.variable}>
      <body className="flex min-h-svh flex-col">
        <a
          href="#main"
          className="t-label fixed left-4 top-3 z-[60] -translate-y-24 bg-ink px-4 py-3 text-paper transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <MotionProvider>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
        <JsonLd data={localBusiness} />
      </body>
    </html>
  );
}
