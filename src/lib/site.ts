// Business facts below are taken from the original balipilatesplus.com site.

export const site = {
  name: "Bali Pilates Plus",
  url: "https://www.balipilatesplus.com",
  description:
    "Group reformer, mat and private Pilates in Seminyak, Bali, plus EYT teacher training. Real instruction, real results — book a class today.",
  legalEntity: "PT Vaughan Smith Investments",
  founded: 2015,
  phoneDisplay: "+62 812 4636 5125",
  phoneHref: "tel:+6281246365125",
  whatsappNumber: "6281246365125",
  emails: {
    studio: "studio@balipilatesplus.com",
    training: "discover@balipilatesplus.com",
    marketing: "marketing@balipilatesplus.com",
    privacy: "hello@balipilatesplus.com",
  },
  address: {
    lines: [
      "Level 1, Batu Belig Square",
      "Jl. Batu Belig No.38, Kerobokan Kelod",
      "Kuta Utara, Badung, Bali 80361",
    ],
    street: "Level 1, Batu Belig Square, Jl. Batu Belig No.38, Kerobokan Kelod",
    locality: "Seminyak",
    region: "Bali",
    postalCode: "80361",
    country: "ID",
    geo: { lat: -8.6725, lng: 115.1542 },
  },
  mapsUrl: "https://goo.gl/maps/Tj27ttMfD7fzKXLm9",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Bali%20Pilates%20Plus%2C%20Batu%20Belig%20Square%2C%20Kerobokan%20Kelod&z=16&output=embed",
  reviewUrl: "https://g.page/r/CWb9TKssjPIWEAE/review",
  social: {
    instagram: "https://www.instagram.com/balipilatesplus",
    facebook: "https://www.facebook.com/balipilatesplus",
    tiktok: "https://www.tiktok.com/@balipilatesplus",
  },
  // From the original Contact page.
  hours: [
    { days: "Monday – Friday", time: "8:00 am – 6:30 pm" },
    { days: "Saturday", time: "8:00 am – 12:00 pm" },
    { days: "Sunday", time: "8:00 am – 12:00 pm" },
  ],
  proof: {
    rating: "4.9",
    reviewCount: 136,
    maxClassSize: 6,
  },
} as const;

/**
 * Class bookings, plan purchases and member accounts run on the studio's existing
 * Wix Bookings / Pricing Plans system. Point NEXT_PUBLIC_BOOKING_BASE_URL at wherever
 * that system is hosted (e.g. a booking subdomain) once this site takes over the domain.
 */
const bookingBase = (
  process.env.NEXT_PUBLIC_BOOKING_BASE_URL ?? "https://www.balipilatesplus.com"
).replace(/\/$/, "");

export const booking = {
  plans: `${bookingBase}/pricing-plans/list`,
  account: `${bookingBase}/account/my-bookings`,
  calendar: (slug: string) => `${bookingBase}/booking-calendar/${slug}`,
};

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function mailtoLink(email: string, subject?: string, body?: string) {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString().replace(/\+/g, "%20");
  return `mailto:${email}${query ? `?${query}` : ""}`;
}

export function formatIdr(amount: number) {
  return `IDR ${amount.toLocaleString("en-US")}`;
}

/** Compact rupiah, as the studio writes it: 275k, 1.2m, 1.05m. */
export function shortIdr(amount: number) {
  return amount >= 1_000_000 ? `${+(amount / 1_000_000).toFixed(2)}m` : `${+(amount / 1000).toFixed(1)}k`;
}

export type Section = { id: string; label: string };

// Single-page sections, in order. Links use "/#id" so they also work from articles.
export const sections: Section[] = [
  { id: "studio", label: "Studio" },
  { id: "classes", label: "Classes" },
  { id: "pricing", label: "Pricing" },
  { id: "offers", label: "Offers" },
  { id: "training", label: "Training" },
  { id: "teachers", label: "Teachers" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];
