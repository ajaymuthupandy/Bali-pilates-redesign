import type { Metadata } from "next";
import { ScrollFX } from "@/components/motion/ScrollFX";
import { Classes } from "@/components/sections/Classes";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Offers } from "@/components/sections/Offers";
import { Pricing } from "@/components/sections/Pricing";
import { Studio } from "@/components/sections/Studio";
import { Teachers } from "@/components/sections/Teachers";
import { Training } from "@/components/sections/Training";
import { faqs } from "@/lib/content";
import { JsonLd, pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Bali Pilates Plus Seminyak",
    description: site.description,
    path: "/",
    socialTitle: "Bali Pilates Plus Seminyak | Premier Pilates Studio in Seminyak",
  }),
  title: { absolute: "Reformer Pilates Studio in Seminyak, Bali | Bali Pilates Plus" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const courseSchema = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "EYT Mat & Reformer Pilates Teacher Training Bali",
  description:
    "300-hour EYT Classical Pilates Mat & Reformer certification in Seminyak, Bali: a 7-day intensive and mentored apprenticeship, registered with the NPCP Pilates Association (USA).",
  url: `${site.url}/#training`,
  courseWorkload: "PT300H",
  offers: { "@type": "Offer", price: "3650", priceCurrency: "USD", category: "Paid" },
  provider: { "@type": "Organization", name: site.name, url: site.url },
  instructor: { "@type": "Person", name: "Vianca Rechtman" },
  hasCourseInstance: [
    ["2026-11-19", "2026-11-26"],
    ["2027-01-21", "2027-01-28"],
    ["2027-05-06", "2027-05-13"],
  ].map(([startDate, endDate]) => ({
    "@type": "CourseInstance",
    courseMode: "Onsite",
    startDate,
    endDate,
    location: { "@type": "Place", name: site.name, address: site.address.street },
  })),
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <JsonLd data={courseSchema} />
      <Hero />
      <Studio />
      <Classes />
      <Pricing />
      <Offers />
      <Training />
      <Teachers />
      <Faq />
      <ScrollFX />
    </>
  );
}
