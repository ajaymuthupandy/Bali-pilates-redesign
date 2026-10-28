import Image from "next/image";
import { img } from "@/assets/images";
import { PricingTabs } from "@/components/PricingTabs";
import { ButtonLink } from "@/components/ui/Button";
import { bookingPolicy, pricing } from "@/lib/content";
import { booking, whatsappLink } from "@/lib/site";

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="frame frame-y flex flex-col border-t border-line">
      <div className="container-page grid w-full gap-8 lg:min-h-0 lg:flex-1 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col lg:col-span-4 lg:min-h-0">
          <h2 id="pricing-title" data-fx="title" className="t-h2">
            Pricing
          </h2>
          <p className="mt-3 max-w-sm text-ink-soft">Prices in IDR. Buy online, or pay by bank transfer through WhatsApp.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <ButtonLink href={booking.plans}>Buy online</ButtonLink>
            <ButtonLink href={whatsappLink("Hi Bali Pilates Plus, I'd like to buy a class package.")} variant="outline">
              WhatsApp
            </ButtonLink>
          </div>
          <div data-fx="unveil" className="relative mt-6 hidden overflow-hidden lg:block lg:min-h-[8rem] lg:flex-1">
            <Image
              src={img.studioChair}
              alt="The private room at Bali Pilates Plus with a Pilates chair beneath an arched doorway"
              fill
              sizes="30vw"
              placeholder="blur"
              className="object-cover object-[50%_60%]"
            />
          </div>
        </div>

        <div className="flex flex-col lg:col-span-8 lg:min-h-0">
          <PricingTabs groups={pricing} />

          <div className="mt-5 border-t border-ink pt-4">
            <h3 className="t-h3">Booking & cancellation policy</h3>
            <ul className="mt-3 grid gap-x-8 gap-y-1.5 text-sm text-ink-soft sm:grid-cols-2">
              {bookingPolicy.map((rule) => (
                <li key={rule} className="flex gap-2.5">
                  <span aria-hidden className="mt-[0.6em] h-px w-2.5 shrink-0 bg-teal" />
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
