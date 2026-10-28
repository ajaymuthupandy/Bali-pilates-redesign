"use client";

import { m } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";
import { formatIdr, shortIdr, whatsappLink } from "@/lib/site";

export function GiftCardPicker({ amounts }: { amounts: number[] }) {
  const [amount, setAmount] = useState(amounts[0]);
  const [quantity, setQuantity] = useState(1);
  const reduceMotion = usePrefersReducedMotion();
  const message = `Hi Bali Pilates Plus, I'd like to buy ${quantity} × Bali Pilates Plus E-Gift Card (${formatIdr(amount)}).`;

  return (
    <div>
      <fieldset>
        <legend className="sr-only">Gift card amount</legend>
        <div className="grid grid-cols-3 border-l border-t border-line">
          {amounts.map((value) => {
            const selected = value === amount;
            return (
              <label
                key={value}
                className={cn(
                  "relative flex h-12 cursor-pointer items-center justify-center border-b border-r border-line transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:-outline-offset-2 has-[:focus-visible]:outline-teal",
                  selected ? "text-paper" : "hover:bg-paper-deep",
                )}
              >
                <input
                  type="radio"
                  name="gift-amount"
                  value={value}
                  checked={selected}
                  onChange={() => setAmount(value)}
                  className="sr-only"
                />
                {selected && (
                  <m.span
                    layoutId="gift-amount"
                    transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 450, damping: 40 }}
                    className="absolute inset-0 bg-ink"
                  />
                )}
                <span className="relative text-sm tabular-nums">
                  <span aria-hidden>{shortIdr(value)}</span>
                  <span className="sr-only">{formatIdr(value)}</span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <div role="group" aria-label="Quantity" className="inline-flex h-11 items-center border border-line">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            disabled={quantity === 1}
            aria-label="Decrease quantity"
            className="flex size-11 items-center justify-center hover:bg-paper-deep disabled:opacity-30"
          >
            <Minus aria-hidden strokeWidth={1.5} className="size-4" />
          </button>
          <output aria-live="polite" className="w-8 text-center tabular-nums">
            {quantity}
          </output>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(10, q + 1))}
            disabled={quantity === 10}
            aria-label="Increase quantity"
            className="flex size-11 items-center justify-center hover:bg-paper-deep disabled:opacity-30"
          >
            <Plus aria-hidden strokeWidth={1.5} className="size-4" />
          </button>
        </div>
        <a
          href={whatsappLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="t-ui inline-flex h-11 basis-full items-center justify-center gap-2.5 whitespace-nowrap bg-teal px-5 text-white transition-colors hover:bg-teal-deep sm:basis-auto sm:flex-1"
        >
          <WhatsAppIcon className="size-4" /> Buy · {formatIdr(amount * quantity)}
        </a>
      </div>
    </div>
  );
}
