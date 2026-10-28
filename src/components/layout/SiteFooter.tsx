import Link from "next/link";
import { EnquiryForm } from "@/components/EnquiryForm";
import { FooterYear } from "@/components/layout/FooterYear";
import { ButtonLink } from "@/components/ui/Button";
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { booking, site, whatsappLink } from "@/lib/site";

const socials = [
  { label: "Instagram", href: site.social.instagram, Icon: InstagramIcon },
  { label: "Facebook", href: site.social.facebook, Icon: FacebookIcon },
  { label: "TikTok", href: site.social.tiktok, Icon: TikTokIcon },
  { label: "WhatsApp", href: whatsappLink(), Icon: WhatsAppIcon },
];

const emails = [
  { email: site.emails.studio, note: "Bookings & studio" },
  { email: site.emails.training, note: "Teacher training" },
  { email: site.emails.marketing, note: "Marketing & partnerships" },
];

/** Contact and footer in one frame: details, hours, enquiry form, wordmark, legal. */
export function SiteFooter() {
  return (
    <footer id="contact" className="bg-ink text-paper">
      <div className="container-page flex min-h-[var(--frame)] flex-col pt-10 lg:pt-[var(--frame-y)]">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 data-fx="title" className="t-h2 lg:col-span-7">
            Let’s get moving
          </h2>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <ButtonLink href="/#classes" variant="light">
              Book a class
            </ButtonLink>
            <ButtonLink href={whatsappLink()} variant="outline-light">
              WhatsApp us
            </ButtonLink>
          </div>
        </div>

        <div className="mt-6 grid flex-1 gap-8 border-t border-line-light pt-6 lg:mt-10 lg:pt-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:[@media(max-height:50rem)]:mt-6 lg:[@media(max-height:50rem)]:pt-5">
          <div className="space-y-8 lg:col-span-3 lg:[@media(max-height:50rem)]:space-y-5">
            <div>
              <h3 className="t-label mb-3 text-sage">Visit</h3>
              <address className="not-italic leading-relaxed text-paper/85">
                {site.address.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-draw t-ui mt-3 inline-block"
              >
                Get directions<span className="sr-only"> (opens Google Maps)</span>
              </a>
            </div>
            <div>
              <h3 className="t-label mb-3 text-sage">Hours</h3>
              <dl className="space-y-1 text-paper/85">
                {site.hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-4">
                    <dt className="text-paper/60">{h.days.replace("Monday – Friday", "Mon – Fri")}</dt>
                    <dd>{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="lg:col-span-3 lg:border-l lg:border-line-light lg:pl-8">
            <h3 className="t-label mb-3 text-sage">Contact</h3>
            <ul className="space-y-3 text-paper/85">
              <li>
                <a href={site.phoneHref} className="hover:text-white">
                  {site.phoneDisplay}
                </a>
                <span className="block text-sm text-paper/55">Phone & WhatsApp</span>
              </li>
              {emails.map((e) => (
                <li key={e.email}>
                  <a href={`mailto:${e.email}`} className="break-all hover:text-white">
                    {e.email}
                  </a>
                  <span className="block text-sm text-paper/55">{e.note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-6 lg:border-l lg:border-line-light lg:pl-8">
            <h3 className="t-label mb-4 text-sage lg:[@media(max-height:42rem)]:mb-2">Send a message</h3>
            <EnquiryForm />
          </div>
        </div>

        <p
          data-fx="wordmark"
          aria-hidden
          className="mt-10 lg:[@media(max-height:50rem)]:mt-4 select-none whitespace-nowrap text-center font-normal uppercase leading-[0.8] tracking-[0.08em] text-paper/90 -mr-[0.08em] [font-size:min(calc((min(100vw,105rem)-2*var(--gutter))/10.05),15svh)]"
        >
          Bali Pilates Plus
        </p>

        <div className="mt-6 flex flex-col gap-4 border-t border-line-light py-5 lg:[@media(max-height:50rem)]:mt-3 lg:[@media(max-height:50rem)]:py-3 text-sm text-paper/60 md:flex-row md:items-center md:justify-between">
          <p>
            © <FooterYear /> {site.name} · P.T Vaughan Smith Investments ·{" "}
            <Link href="/privacypolicy" className="underline-offset-4 hover:text-white hover:underline">
              Privacy
            </Link>{" "}
            ·{" "}
            <a href={booking.account} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-white hover:underline">
              Log in
            </a>
          </p>
          <ul className="-ml-3 flex items-center md:ml-0">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${site.name} on ${label}`}
                  className="flex size-10 items-center justify-center text-paper/75 transition-colors hover:text-white"
                >
                  <Icon className="size-[1.1rem]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
