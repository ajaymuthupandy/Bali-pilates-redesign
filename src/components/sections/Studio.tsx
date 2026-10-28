import Image from "next/image";
import { img } from "@/assets/images";
import { Words } from "@/components/sections/SectionHead";
import { proof, review } from "@/lib/content";
import { site } from "@/lib/site";

export function Studio() {
  return (
    <section id="studio" aria-labelledby="studio-title" className="frame grid lg:grid-cols-12">
      <div data-fx="unveil" className="relative aspect-[4/3] overflow-hidden lg:col-span-4 lg:aspect-auto">
        <Image
          src={img.reception}
          alt="The Bali Pilates Plus reception with the B+ logo on the wall"
          fill
          sizes="(min-width: 1024px) 34vw, 100vw"
          placeholder="blur"
          className="object-cover object-[50%_35%]"
        />
      </div>

      <div className="frame-y pr-edge flex flex-col gap-5 pl-[var(--gutter)] lg:col-span-8 lg:min-h-0 lg:pl-10">
        <div>
          <h2 id="studio-title" data-fx="title" className="t-h2 lg:text-[min(3.6vw,4.25rem)]">
            Built around teaching
          </h2>
          <p
            data-fx="words"
            className="mt-3 max-w-4xl text-[clamp(1.15rem,min(0.8rem+1vw,3.4svh),1.75rem)] font-light leading-[1.25] tracking-[-0.01em]"
          >
            <Words text="Small groups, close correction and progressions built for your body — the same classical standard that trains every EYT teacher here." />
          </p>
        </div>

        {/* Inside the studio: fills the frame between the statement and the facts. */}
        <div className="grid grid-cols-2 gap-[var(--gap)] lg:min-h-[7rem] lg:flex-1">
          <div data-fx="unveil" className="relative aspect-[4/3] overflow-hidden lg:aspect-auto">
            <Image
              src={img.team}
              alt="The Bali Pilates Plus teachers together in the studio"
              fill
              sizes="(min-width: 1024px) 30vw, 50vw"
              placeholder="blur"
              className="object-cover object-[50%_30%]"
            />
          </div>
          <div data-fx="unveil" className="relative aspect-[4/3] overflow-hidden lg:aspect-auto">
            <Image
              src={img.studioArch}
              alt="The private room with an arched doorway and a Pilates chair"
              fill
              sizes="(min-width: 1024px) 30vw, 50vw"
              placeholder="blur"
              className="object-cover object-[50%_55%]"
            />
          </div>
        </div>

        <div className="grid gap-5 xl:grid-cols-[1.5fr_1fr] xl:items-end xl:gap-10">
          <dl className="grid grid-cols-2 border-t border-ink sm:grid-cols-4">
            {proof.map((item, i) => (
              <div
                key={item.label}
                className={`flex flex-col pt-3 ${i % 2 === 1 ? "pl-4" : "pr-4"} sm:px-4 ${i === 0 ? "sm:pl-0" : ""} ${i > 0 ? "sm:border-l sm:border-line" : ""} ${i > 1 ? "mt-3 border-t border-line sm:mt-0 sm:border-t-0" : ""}`}
              >
                <dt className="order-2 mt-2 text-sm leading-snug text-ink-soft">{item.label}</dt>
                <dd className="t-figure order-1 text-[clamp(2.1rem,min(1.4rem+1.6vw,6svh),3.25rem)] text-teal-deep">
                  {"text" in item ? (
                    item.text
                  ) : (
                    <span
                      data-fx="count"
                      data-to={item.value}
                      data-from={item.from}
                      data-decimals={"decimals" in item ? item.decimals : 0}
                    >
                      {"decimals" in item ? item.value.toFixed(item.decimals) : item.value}
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <figure className="border-t border-line pt-3">
            <blockquote className="leading-snug text-ink">“{review.quote}”</blockquote>
            <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm text-ink-soft">
              <span>
                {review.author}, {review.source} ★★★★★
              </span>
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-draw t-ui text-sm text-ink">
                Read reviews<span className="sr-only"> on Google (opens in a new tab)</span>
              </a>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
