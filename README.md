# Bali Pilates Plus

A single-page redesign of [balipilatesplus.com](https://www.balipilatesplus.com) in Next.js (App Router, TypeScript, Tailwind CSS v4). It is built from the original site's content, photography and brand.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Copy `.env.example` to `.env.local` to configure the two integrations below.

## Deployment

- GitHub: `ajaymuthupandy/Bali-pilates-redesign` (private).
- Vercel: project `bali-pilates-redesign`, connected to the repo, so every push to `main` deploys to production and other branches get preview deployments.
- Set `NEXT_PUBLIC_BOOKING_BASE_URL` and, optionally, `ENQUIRY_WEBHOOK_URL` under Project → Settings → Environment Variables (see `.env.example`).

## Structure

The home page runs through these sections: Studio, Classes, Pricing, Offers, Teacher Training, Teachers, FAQ and Contact. Contact is the footer. The header nav jumps to each section and highlights the one you're in.

Every former page URL (`/pricelist`, `/pilates-teacher-training-bali`, `/faq`…) permanently redirects to its section; see `next.config.ts`. Only blog articles (`/post/[slug]`) and `/privacypolicy` remain separate pages.

| Path | Contents |
| --- | --- |
| `src/components/sections/*` | One file per home-page section |
| `src/components/layout/SiteFooter.tsx` | Contact and footer in one frame, including the enquiry form |
| `src/lib/site.ts` | Contact details, hours, social links, section list, booking URLs |
| `src/lib/content.ts` | Classes, pricing, offers, training, teachers, FAQs |
| `src/lib/blog.ts`, `src/lib/post-slugs.ts` | Blog articles. Add a new slug to `post-slugs.ts` first; `src/proxy.ts` uses that list to return real 404s. |

## Integrations

**Bookings and payments run on the studio's existing Wix system.** Class cards open their live Wix booking calendar, "Buy online" opens Wix Pricing Plans, and "Log in" opens the member area. All of these URLs are built from `NEXT_PUBLIC_BOOKING_BASE_URL`.

Once this site replaces Wix on `www.balipilatesplus.com`, host the Wix booking site on a subdomain and point the variable at it. Otherwise those links would resolve back to this site.

**The enquiry form** posts to `/api/enquiry`, which validates on the server. If `ENQUIRY_WEBHOOK_URL` is set, the enquiry is forwarded there. If not, the visitor gets a prefilled WhatsApp message and email to send instead. Teacher-training enquiries go to `discover@`; all other topics go to `studio@`.

**Gift cards** are sold through WhatsApp, as on the original site.

## Design

- **Type:** one family, Barlow, the closest openly licensed match to the DIN wordmark in the logo. Display type is uppercase and light, echoing the wordmark.
- **Colour:** cream `#f6f4ef`, ink green `#24382f`, teal `#3f7d73` and sage `#95af91`, all sampled from the original assets.
- **Motion:** `src/components/motion/ScrollFX.tsx` wires GSAP ScrollTrigger scenes from `data-fx` attributes:
  - the hero image opening to full bleed
  - heading line reveals
  - word-by-word statement lighting
  - counters
  - a pinned horizontal class rail
  - pinned training steps with crossfading photos
  - the footer wordmark rising letter by letter

  Content is fully visible without JavaScript. Pins run only on screens at least 1024px wide and 672px tall, and everything is skipped for `prefers-reduced-motion`.
