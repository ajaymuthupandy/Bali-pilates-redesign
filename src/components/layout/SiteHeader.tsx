"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { LogoInline } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";
import { booking, sections, site, whatsappLink } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const reduceMotion = usePrefersReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const href = (id: string) => (onHome ? `#${id}` : `/#${id}`);

  // Scrollspy: highlight the section occupying the upper third of the viewport.
  useEffect(() => {
    if (!onHome) return;
    const targets = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );
    targets.forEach((t) => observer.observe(t));
    const onTop = () => window.scrollY < 200 && setActive(null);
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, [onHome]);

  useEffect(() => {
    if (!menuOpen) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 80rem)");
    const onResize = () => mq.matches && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onResize);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onResize);
    };
  }, [menuOpen]);

  // Routes stay mounted (hidden) across navigations, so close the menu when leaving.
  useEffect(() => () => setMenuOpen(false), []);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper">
      <div className="container-page flex h-[var(--header-h)] items-center justify-between gap-6">
        <Link
          href={onHome ? "#top" : "/"}
          onClick={closeMenu}
          aria-label={`${site.name} — home`}
          className="shrink-0 text-ink transition-opacity hover:opacity-70"
        >
          <LogoInline />
        </Link>

        <nav aria-label="Sections" className="hidden xl:block">
          <ul className="flex items-center gap-6 2xl:gap-8">
            {sections.map((s) => (
              <li key={s.id}>
                <Link
                  href={href(s.id)}
                  aria-current={active === s.id ? "true" : undefined}
                  className={cn(
                    "t-ui relative flex h-[var(--header-h)] items-center font-normal transition-colors hover:text-teal-deep",
                    active === s.id ? "text-teal-deep" : "text-ink",
                  )}
                >
                  {s.label}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-x-0 bottom-[1.25rem] h-px origin-left bg-teal-deep transition-transform duration-500",
                      active === s.id ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp the studio (opens in a new tab)"
            className="hidden size-10 items-center justify-center text-ink transition-colors hover:text-teal-deep sm:flex"
          >
            <WhatsAppIcon className="size-[1.15rem]" />
          </a>
          <Link
            href={href("classes")}
            onClick={closeMenu}
            className="t-ui inline-flex h-10 items-center bg-ink px-4 text-paper transition-colors hover:bg-teal-deep sm:px-5"
          >
            Book<span className="hidden sm:inline">&nbsp;a class</span>
          </Link>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="-mr-2 flex size-11 items-center justify-center xl:hidden"
          >
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
            <span aria-hidden className="relative block h-2.5 w-6">
              <span
                className={cn(
                  "absolute left-0 top-0 h-px w-full bg-ink transition-transform duration-300",
                  menuOpen && "translate-y-[5px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "absolute bottom-0 left-0 h-px w-full bg-ink transition-transform duration-300",
                  menuOpen && "-translate-y-[4px] -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Scroll progress (driven by ScrollFX) */}
      <span
        aria-hidden
        data-fx="progress"
        className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-teal motion-reduce:hidden"
      />

      <AnimatePresence>
        {menuOpen && (
          <m.div
            id="mobile-menu"
            ref={menuRef}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 overflow-y-auto overscroll-contain bg-paper xl:hidden"
          >
            <nav aria-label="Mobile" className="container-page flex min-h-full flex-col py-6">
              <ol className="border-t border-line">
                {sections.map((s) => (
                  <li key={s.id} className="border-b border-line">
                    <Link
                      href={href(s.id)}
                      onClick={closeMenu}
                      className="flex items-baseline py-3.5 text-[1.9rem] font-light uppercase leading-none tracking-tight text-ink transition-colors hover:text-teal-deep"
                    >
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ol>
              <div className="mt-auto grid grid-cols-2 gap-3 pt-8">
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="t-ui flex h-12 items-center justify-center gap-2 border border-ink/50"
                >
                  <WhatsAppIcon className="size-4" /> WhatsApp
                </a>
                <a
                  href={booking.account}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="t-ui flex h-12 items-center justify-center border border-ink/50"
                >
                  Log in
                </a>
              </div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
