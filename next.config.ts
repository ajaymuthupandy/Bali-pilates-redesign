import type { NextConfig } from "next";

// The site is now one page; every former page URL lands on its section.
const sectionRedirects: [string, string][] = [
  ["/book-a-class", "classes"],
  ["/pricelist", "pricing"],
  ["/studiopromotions", "offers"],
  ["/partner-promotions", "offers"],
  ["/refer-friends", "offers"],
  ["/gift-card", "offers"],
  ["/pilates-teacher-training-bali", "training"],
  ["/about-us", "teachers"],
  ["/faq", "faq"],
  ["/contact-us", "contact"],
  ["/blog", "journal"],
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
  },
  async redirects() {
    return sectionRedirects.map(([source, section]) => ({
      source,
      destination: `/#${section}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
