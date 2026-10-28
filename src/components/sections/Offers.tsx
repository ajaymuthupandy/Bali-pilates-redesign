import Image from "next/image";
import { img } from "@/assets/images";
import { GiftCardPicker } from "@/components/GiftCardPicker";
import { SectionHead } from "@/components/sections/SectionHead";
import { ButtonLink } from "@/components/ui/Button";
import { giftCardAmounts, offers } from "@/lib/content";
import { booking, formatIdr, shortIdr } from "@/lib/site";

const figure = "t-figure text-[clamp(2rem,min(1.4rem+1.5vw,5.5svh),3rem)] text-teal-deep";

export function Offers() {
  return (
    <section id="offers" aria-labelledby="offers-title" className="frame frame-y flex flex-col border-t border-line">
      <div className="container-page flex w-full flex-col lg:min-h-0 lg:flex-1">
        <SectionHead id="offers-title" title="Offers">
          <p className="max-w-sm">Promotions, partner offers, referrals and gift cards.</p>
        </SectionHead>

        <div className="mt-6 grid gap-[var(--gap)] lg:mt-[clamp(1rem,2.6svh,2rem)] lg:min-h-0 lg:flex-1 lg:grid-cols-3">
          {offers.map((offer) => (
            <article
              key={offer.title}
              data-fx="reveal"
              className="grid min-h-0 grid-rows-[auto_1fr] bg-paper-deep sm:grid-cols-[1fr_1.1fr] sm:grid-rows-1"
            >
              <div className="relative aspect-[4/3] overflow-hidden sm:aspect-auto">
                <Image src={offer.image} alt={offer.alt} fill sizes="(min-width: 1024px) 15vw, 45vw" placeholder="blur" className="object-cover" />
              </div>
              <div className="flex flex-col p-4 lg:p-[clamp(0.85rem,2svh,1.25rem)]">
                <h3 className="t-h3">{offer.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">
                  {offer.name}, valid {offer.validity}
                </p>
                <p className={`${figure} mt-3`}>
                  <span aria-hidden>{shortIdr(offer.price)}</span>
                  <span className="sr-only">{formatIdr(offer.price)}</span>
                </p>
                <p className="mt-2 text-sm text-ink-soft">{offer.note}</p>
                <div className="mt-auto pt-3">
                  <ButtonLink href={booking.plans} variant="text">
                    Buy online
                  </ButtonLink>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-[var(--gap)] grid gap-[var(--gap)] lg:grid-cols-12">
          <article data-fx="reveal" className="flex flex-col justify-between gap-4 bg-ink p-5 text-paper lg:col-span-5 lg:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="t-h3">Refer a friend</h3>
              <p className="t-figure text-[clamp(2rem,min(1.4rem+1.5vw,5.5svh),3rem)] text-paper">300k off</p>
            </div>
            <p className="text-sm text-paper/75">
              For every friend who buys a plan. Applies to the lowest priced item in your cart.
            </p>
            <ButtonLink href={booking.account} variant="text" className="self-start">
              Log in to refer
            </ButtonLink>
          </article>

          <article
            data-fx="reveal"
            aria-labelledby="gift-title"
            className="grid gap-5 bg-paper-deep p-5 sm:grid-cols-[auto_1fr] sm:items-center lg:col-span-7 lg:p-6"
          >
            <div className="relative aspect-[1748/1240] w-full sm:w-[clamp(9rem,14vw,13rem)]">
              <Image
                src={img.giftCard}
                alt="The sage-green Bali Pilates Plus gift card"
                fill
                sizes="13rem"
                className="object-contain"
              />
            </div>
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 id="gift-title" className="t-h3">
                  Gift card
                </h3>
                <p className="text-sm text-ink-soft">For private or group sessions</p>
              </div>
              <div className="mt-3">
                <GiftCardPicker amounts={giftCardAmounts} />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
