// Kept dependency-free so proxy.ts can import it. Every post in blog.ts must use one of these.
export const postSlugs = [
  "best-pilates-studio-in-bali-what-to-look-for",
  "travel-pilates-workout",
  "choosing-pilates-teacher-training-bali",
] as const;

export type PostSlug = (typeof postSlugs)[number];
