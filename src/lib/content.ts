import type { StaticImageData } from "next/image";
import { img } from "@/assets/images";

// All facts below come from the original balipilatesplus.com; copy is condensed.

/* ---------------------------------------------------------------- Studio */

export const proof = [
  { value: 2015, from: 2000, label: "Studio founded" },
  { value: 6, from: 0, label: "Clients per class, max" },
  { value: 4.9, from: 0, decimals: 1, label: "Google rating, 136 reviews" },
  { text: "EYT", label: "Master Teacher Trainer studio" },
] as const;

export const review = {
  quote:
    "Her meticulous attention to every movement and personalized approach make her one of the best trainers I’ve ever had.",
  author: "Inna Kontsymal",
  source: "Google review",
};

/* ---------------------------------------------------------------- Classes */

export type StudioClass = {
  name: string;
  summary: string;
  meta?: string;
  image: StaticImageData;
  /** Wix Bookings calendar slug — opens live availability. */
  calendarSlug?: string;
  /** Booked by WhatsApp instead of the online calendar. */
  whatsapp?: string;
};

export const groupClasses: StudioClass[] = [
  {
    name: "Beginner Foundation",
    summary: "Build your foundation. Move with confidence.",
    meta: "Mon & Wed",
    image: img.classBeginner,
    calendarSlug: "beginner-pilates-foundation-class-2",
  },
  {
    name: "Sculpt & Control",
    summary: "Functional and dynamic — every muscle, big and small.",
    meta: "Group Reformer",
    image: img.sculptControl,
    calendarSlug: "group-reformer-sculpt-control",
  },
  {
    name: "Core Flow",
    summary: "Adore your core.",
    meta: "Group Reformer",
    image: img.principlesClass,
    calendarSlug: "group-reformer-core-flow",
  },
  {
    name: "Align & Precision",
    summary: "A strong foundation, body awareness and strength.",
    meta: "Group Reformer",
    image: img.alignPrecision,
    calendarSlug: "group-reformer-align-precision",
  },
  {
    name: "Classical Intermediate",
    summary: "Classical flow. Precision. Refine your technique.",
    meta: "Intermediate",
    image: img.classClassical,
    calendarSlug: "classical-intermediate-level",
  },
  {
    name: "Apprentice Teacher Class",
    summary: "Beginner to intermediate, led by a teacher in training.",
    meta: "IDR 135,000",
    image: img.classApprentice,
    calendarSlug: "apprentice-teacher-class",
  },
];

export const privateSessions: StudioClass[] = [
  {
    name: "Private — Junior Teacher",
    summary: "One-to-one with a fully certified teacher.",
    image: img.privateCorrection,
    calendarSlug: "private-session-junior-teacher",
  },
  {
    name: "Private — Senior Teacher",
    summary: "Fundamentals and a personalised programme.",
    image: img.privateSession,
    whatsapp: "Hi Bali Pilates Plus, I'd like to book a Private Session with a Senior Teacher.",
  },
  {
    name: "Private — Apprentice Teacher",
    summary: "A supportive, accessible private option.",
    image: img.apprenticePrivate,
    whatsapp: "Hi Bali Pilates Plus, I'd like to book a Private Session with an Apprentice Teacher.",
  },
  {
    name: "Duo Private",
    summary: "A tailored session for two.",
    image: img.duoPrivate,
    whatsapp: "Hi Bali Pilates Plus, I'd like to book a Duo Private Session.",
  },
  {
    name: "Semi Private",
    summary: "Three people, personal attention. Per person.",
    image: img.viancaCorrectingClass,
    calendarSlug: "semi-private-class",
  },
  {
    name: "Villa Group Class",
    summary: "Your group or event, at your villa.",
    image: img.villaClass,
    whatsapp: "Hi Bali Pilates Plus, I'd like to enquire about a Private Group Villa Class.",
  },
];

/* ---------------------------------------------------------------- Pricing */

export type Plan = { name: string; price: number; note?: string; validity: string };

export type PricingGroup = { id: string; label: string; plans: Plan[] };

export const pricing: PricingGroup[] = [
  {
    id: "new-client",
    label: "New clients",
    plans: [
      { name: "First Class Offer", note: "Your first class with us", price: 275_000, validity: "1 week" },
      { name: "3 Group Classes", note: "20% off your first classes", price: 840_000, validity: "2 weeks" },
      { name: "6 Group Classes", note: "Consistency Pack · 30% off", price: 1_470_000, validity: "3 weeks" },
      { name: "2 Privates + 3 Reformer", note: "Foundations Pack · a guided start", price: 2_350_000, validity: "3 weeks" },
      { name: "3 Privates · Junior Teacher", note: "All apparatus · pre-book ahead", price: 1_500_000, validity: "1 month" },
    ],
  },
  {
    id: "single",
    label: "Single",
    plans: [
      { name: "Drop-in Group Reformer", price: 350_000, validity: "1 week" },
      { name: "Private · Apprentice Teacher", price: 375_000, validity: "1 week" },
      { name: "Private · Junior Teacher", price: 600_000, validity: "1 month" },
      { name: "Private · Master Teacher", note: "With founder Vianca", price: 950_000, validity: "1 week" },
      { name: "Duo Private", note: "Per person", price: 730_000, validity: "1 week" },
      { name: "Semi Private · 3 people", note: "Per person", price: 520_000, validity: "1 week" },
    ],
  },
  {
    id: "group-packages",
    label: "Group packages",
    plans: [
      { name: "4 classes", note: "Group Reformer", price: 1_330_000, validity: "1 month" },
      { name: "8 classes", note: "Group Reformer", price: 2_520_000, validity: "1 month" },
      { name: "12 classes", note: "Group Reformer", price: 3_695_000, validity: "1 month" },
      { name: "8 classes", note: "Group Reformer", price: 2_660_000, validity: "2 months" },
      { name: "12 classes", note: "Group Reformer", price: 3_865_000, validity: "2 months" },
      { name: "16 classes", note: "Group Reformer", price: 5_040_000, validity: "2 months" },
      { name: "20 classes", note: "Group Reformer", price: 5_950_000, validity: "6 months" },
      { name: "30 classes", note: "Group Reformer", price: 8_610_000, validity: "6 months" },
    ],
  },
  {
    id: "private-packages",
    label: "Private packages",
    plans: [
      { name: "4 sessions", note: "Private", price: 3_570_000, validity: "1 month" },
      { name: "8 sessions", note: "Private", price: 6_770_000, validity: "1 month" },
      { name: "12 sessions", note: "Private", price: 9_925_000, validity: "1 month" },
      { name: "8 sessions", note: "Private", price: 7_145_000, validity: "2 months" },
      { name: "12 sessions", note: "Private", price: 10_150_000, validity: "2 months" },
      { name: "20 sessions", note: "Private", price: 15_980_000, validity: "6 months" },
      { name: "30 sessions", note: "Private", price: 23_125_000, validity: "6 months" },
    ],
  },
];

export const bookingPolicy = [
  "Book up to 2 hours before class; the schedule opens 21 days ahead.",
  "Cancel or reschedule at least 18 hours before class.",
  "Late cancellations and no-shows use one class credit.",
  "Classes need 2 clients and may be moved 12 hours prior.",
  "All classes are prepaid, online or by bank transfer.",
  "New clients arrive 10 minutes early. Minimum age 16.",
];

/* ---------------------------------------------------------------- Offers */

export const offers: (Plan & { title: string; image: StaticImageData; alt: string })[] = [
  {
    title: "Beginner Foundation",
    name: "6 classes",
    note: "A structured start for complete beginners.",
    price: 1_200_000,
    validity: "1 month",
    image: img.beginnerFoundation,
    alt: "Clients lying on reformers during a beginner class",
  },
  {
    title: "Bali Flexi Pass",
    name: "5 group classes",
    note: "Keep your routine while you explore Bali.",
    price: 1_050_000,
    validity: "14 days",
    image: img.matCorrection,
    alt: "A teacher guiding a seated stretch on the mat",
  },
  {
    title: "The Hive Gym partner offer",
    name: "3 group classes",
    note: "Strength training meets Pilates.",
    price: 400_000,
    validity: "1 month",
    image: img.reformerPlank,
    alt: "Clients holding a plank on the reformer",
  },
];

export const giftCardAmounts = [840_000, 1_470_000, 3_570_000];

/* ---------------------------------------------------------------- Teacher training */

export const training = {
  fee: "USD 3,650",
  terms: ["10% early registration offer", "5 monthly instalments", "Flights & accommodation not included"],
  steps: [
    {
      title: "Intensive",
      text: "7 days in Seminyak — 40 hours of in-person seminars, taught directly by Vianca.",
      image: img.teacherTrainingSession,
      alt: "Trainee teachers practising on the reformer during an EYT intensive",
    },
    {
      title: "Apprenticeship",
      text: "6–12 months of mentored teaching and observation, with six months of free studio access.",
      image: img.teacherTrainingMentoring,
      alt: "A teacher giving hands-on correction to a student",
    },
    {
      title: "Certification",
      text: "Final exam and EYT certification, registered with the NPCP Pilates Association (USA).",
      image: img.teacherTrainingGroup,
      alt: "An EYT teacher training group celebrating at Bali Pilates Plus",
    },
  ],
  intakes: ["19–26 Nov 2026", "21–28 Jan 2027", "6–13 May 2027"],
};

/* ---------------------------------------------------------------- Teachers */

export type Teacher = { name: string; role: string; image: StaticImageData; bio: string };

export const teachers: Teacher[] = [
  {
    name: "Vianca",
    role: "Founder · EYT Master Teacher Trainer",
    image: img.teacherVianca,
    bio: "800-hour Comprehensive certified in 2015. From New Zealand, in Bali for over a decade — she teaches Pilates as a system: breath, precision, control.",
  },
  {
    name: "Rani",
    role: "EYT Mat & Reformer Teacher",
    image: img.teacherRani,
    bio: "A former Jakarta broadcaster whose classical teaching centres on strong form and seamless flow. Pilates was her own path back after surgery.",
  },
  {
    name: "Fran",
    role: "Personal Trainer · EYT Mat & Reformer",
    image: img.teacherFran,
    bio: "Layered, progressive flows that build strength, awareness and a genuine connection back into the body.",
  },
  {
    name: "Nabilla",
    role: "Comprehensive Classical Teacher",
    image: img.teacherNabilla,
    bio: "Certified by Smart Movement International, Singapore. Precise, alignment-focused and calm, across the full apparatus.",
  },
];

/* ---------------------------------------------------------------- FAQ */

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  { q: "What is Classical Pilates?", a: "The original exercises, apparatus and sequences of Joseph Pilates — a full-body method for core strength, mobility, control and posture." },
  { q: "Which class should I start with?", a: "Beginner Foundation (Mondays and Wednesdays). Your teacher will tell you when you’re ready to progress." },
  { q: "Do I need to be fit or experienced?", a: "No. Every exercise can be modified for your level, from first-timers to athletes." },
  { q: "Mat or reformer?", a: "Mat uses your bodyweight; the reformer adds spring resistance and support. Both teach the same principles." },
  { q: "I have an injury. Can I join?", a: "Yes — tell us before class and on your client form so we can modify. A private session first is often best." },
  { q: "How long are classes?", a: "All classes and private sessions are 55 minutes." },
  { q: "What should I wear?", a: "Comfortable, fitted clothing. Bare feet or grip socks." },
  { q: "How often should I come?", a: "Start with 1–2 classes a week; many clients build to 3 or more." },
  { q: "How do I book or cancel?", a: "Book online up to 2 hours before class. Cancel at least 18 hours ahead via your confirmation or WhatsApp." },
  { q: "Can visitors drop in?", a: "Yes — single classes and short passes are available alongside packages." },
  { q: "Do I need experience for teacher training?", a: "At least 6 months of consistent personal practice. No teaching experience required." },
  { q: "Is the certification recognised abroad?", a: "Yes. EYT is registered with the NPCP (USA); graduates teach across Australia, Europe, the Middle East, the USA and Asia." },
];
