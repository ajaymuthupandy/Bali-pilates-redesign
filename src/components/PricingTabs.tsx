"use client";

import { m } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { useEffect, useRef, useState } from "react";
import type { Plan, PricingGroup } from "@/lib/content";
import { cn } from "@/lib/cn";

export function PricingTabs({ groups }: { groups: PricingGroup[] }) {
  const [active, setActive] = useState(groups[0].id);
  const [interacted, setInteracted] = useState(false);
  const reduceMotion = usePrefersReducedMotion();
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const select = (id: string, focus = false) => {
    setInteracted(true);
    setActive(id);
    if (focus) tabRefs.current[id]?.focus();
  };

  // Deep links such as /#pricing-6-months open the matching tab.
  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.replace("#pricing-", "");
      if (groups.some((g) => g.id === id)) setActive(id);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [groups]);

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const last = groups.length - 1;
    const next =
      e.key === "ArrowRight" ? (index === last ? 0 : index + 1)
      : e.key === "ArrowLeft" ? (index === 0 ? last : index - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    select(groups[next].id, true);
  };

  return (
    <div className="flex flex-col lg:flex-1">
      <div
        role="tablist"
        aria-label="Pricing categories"
        className="grid grid-cols-2 border-l border-t border-line sm:grid-cols-4"
      >
        {groups.map((group, i) => {
          const selected = group.id === active;
          return (
            <button
              key={group.id}
              ref={(el) => {
                tabRefs.current[group.id] = el;
              }}
              role="tab"
              id={`tab-${group.id}`}
              aria-selected={selected}
              aria-controls={`panel-${group.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(group.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                "t-ui relative h-12 border-b border-r border-line px-3 transition-colors",
                selected ? "text-paper" : "text-ink hover:bg-paper-deep",
              )}
            >
              {selected && (
                <m.span
                  layoutId="pricing-tab"
                  transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 40 }}
                  className="absolute inset-0 bg-ink"
                />
              )}
              <span className="relative">{group.label}</span>
            </button>
          );
        })}
      </div>

      {groups.map((group) => {
        const selected = group.id === active;
        const content = <Panel group={group} />;
        return (
          <div
            key={group.id}
            role="tabpanel"
            id={`panel-${group.id}`}
            aria-labelledby={`tab-${group.id}`}
            hidden={!selected}
            tabIndex={0}
            className="lg:flex-1"
          >
            {selected ? (
              <m.div
                key={group.id}
                className="lg:h-full"
                initial={interacted && !reduceMotion ? { opacity: 0, y: 8 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                {content}
              </m.div>
            ) : (
              // Every price stays in the HTML for search engines and no-JS visitors.
              content
            )}
          </div>
        );
      })}
    </div>
  );
}

function Rows({ plans }: { plans: Plan[] }) {
  return (
    <table className="w-full border-collapse text-left lg:h-full">
      <thead className="sr-only">
        <tr>
          <th scope="col">Option</th>
          <th scope="col">Valid for</th>
          <th scope="col">Price (IDR)</th>
        </tr>
      </thead>
      <tbody>
        {plans.map((plan) => (
          <tr key={`${plan.name}-${plan.validity}`} className="border-b border-line align-middle">
            <th scope="row" className="py-2.5 pr-4 font-normal lg:py-[clamp(0.35rem,1svh,0.85rem)]">
              <span className="t-h3 block">{plan.name}</span>
              {plan.note && <span className="block text-sm text-ink-soft">{plan.note}</span>}
            </th>
            <td className="whitespace-nowrap py-2.5 pr-4 text-sm text-ink-soft">{plan.validity}</td>
            <td className="t-figure whitespace-nowrap py-2.5 text-right text-[clamp(1.4rem,min(1rem+0.9vw,4.2svh),1.85rem)] text-teal-deep">
              {plan.price.toLocaleString("en-US")}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Panel({ group }: { group: PricingGroup }) {
  return <Rows plans={group.plans} />;
}
