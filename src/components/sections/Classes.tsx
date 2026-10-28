import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { img } from "@/assets/images";
import { groupClasses, privateSessions } from "@/lib/content";
import { booking, whatsappLink } from "@/lib/site";

export function Classes() {
  return (
    <>
      <section id="classes" aria-labelledby="classes-title" className="frame frame-y flex flex-col border-t border-line">
        <div className="container-page flex flex-col lg:min-h-0 lg:flex-1">
          <div className="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-8">
            <h2 id="classes-title" data-fx="title" className="t-h2 lg:col-span-5">
              Group classes
            </h2>
            <p className="max-w-md text-ink-soft lg:col-span-4">
              55 minutes. Six people, maximum. Book up to 2 hours ahead; the schedule opens 21 days out.
            </p>
            <a
              href={booking.account}
              target="_blank"
              rel="noopener noreferrer"
              className="link-draw t-ui justify-self-start lg:col-span-3 lg:justify-self-end"
            >
              Manage my bookings<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          <ul className="mt-6 grid gap-[var(--gap)] sm:grid-cols-2 lg:mt-[clamp(1rem,2.6svh,2rem)] lg:min-h-0 lg:flex-1 lg:grid-cols-3 lg:grid-rows-2">
            {groupClasses.map((cls) => (
              <li key={cls.name} data-fx="reveal" className="min-h-0">
                <a
                  href={booking.calendar(cls.calendarSlug!)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${cls.name}: check times and book (opens in a new tab)`}
                  className="group grid h-full grid-rows-[auto_1fr] bg-paper-deep transition-colors hover:bg-[#e4dfd3] lg:grid-cols-[1.1fr_1fr] lg:grid-rows-1"
                >
                  <span className="relative block aspect-[4/3] overflow-hidden lg:aspect-auto">
                    <Image
                      src={cls.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 18vw, (min-width: 640px) 50vw, 100vw"
                      placeholder="blur"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </span>
                  <span className="flex flex-col p-4 lg:p-[clamp(0.85rem,2svh,1.25rem)]">
                    <span className="t-h3">{cls.name}</span>
                    <span className="mt-2 text-sm text-ink-soft">{cls.summary}</span>
                    <span className="mt-auto flex items-center justify-between gap-3 pt-3 text-sm">
                      <span className="text-ink-soft">{cls.meta}</span>
                      <span className="t-ui inline-flex items-center gap-1 text-teal-deep">
                        Book
                        <ArrowUpRight
                          aria-hidden
                          strokeWidth={1.5}
                          className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </span>
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="private-title" className="frame grid border-t border-line lg:grid-cols-12">
        <div className="frame-y pl-edge flex flex-col pr-[var(--gutter)] lg:col-span-7 lg:pr-12">
          <div className="grid gap-4 sm:grid-cols-2 sm:items-end">
            <h2 id="private-title" data-fx="title" className="t-h2">
              Private sessions
            </h2>
            <p className="max-w-sm text-ink-soft sm:justify-self-end sm:text-right">
              Built around your body, goals or injury history, on the full studio apparatus.
            </p>
          </div>
          <ul className="mt-6 flex flex-col border-t border-ink lg:mt-[clamp(1rem,2.6svh,2rem)] lg:flex-1">
            {privateSessions.map((s) => {
              const online = Boolean(s.calendarSlug);
              return (
                <li key={s.name} data-fx="reveal" className="flex border-b border-line lg:flex-1">
                  <a
                    href={online ? booking.calendar(s.calendarSlug!) : whatsappLink(s.whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid w-full grid-cols-[3.5rem_1fr_auto] content-center items-center gap-x-4 py-2.5 transition-colors hover:bg-paper-deep/60"
                  >
                    <span className="relative size-14 overflow-hidden">
                      <Image src={s.image} alt="" fill sizes="56px" className="object-cover" />
                    </span>
                    <span className="min-w-0">
                      <span className="t-h3 block">{s.name}</span>
                      <span className="block text-sm text-ink-soft">{s.summary}</span>
                    </span>
                    <span className="t-ui inline-flex items-center gap-1 text-teal-deep transition-colors group-hover:text-ink">
                      {online ? "Book" : "WhatsApp"}
                      <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-4" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
        <div data-fx="unveil" className="relative hidden overflow-hidden lg:col-span-5 lg:block">
          <Image
            src={img.reformerReach}
            alt="Clients reaching forward on reformers during a class"
            fill
            sizes="42vw"
            placeholder="blur"
            className="object-cover object-[50%_35%]"
          />
        </div>
      </section>
    </>
  );
}
