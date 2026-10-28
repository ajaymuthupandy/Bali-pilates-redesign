"use client";

import { useEffect } from "react";

/**
 * Wires the scroll-driven scenes from `data-fx` attributes, so sections stay
 * server-rendered and fully visible without JavaScript. GSAP loads after hydration.
 * Every effect stays inside its own section (no pinning) and is skipped for reduced motion.
 *
 *  data-fx="progress"  page progress bar (header)
 *  data-fx="hero"      hero photographs drift, bottom content lifts away
 *  data-fx="title"     heading lines rise from a mask
 *  data-fx="words"     statement words light up with scroll
 *  data-fx="count"     numbers count up once in view
 *  data-fx="reveal"    blocks fade up in batches
 *  data-fx="unveil"    images wipe in from below
 *  data-fx="wordmark"  footer wordmark letters rise with scroll
 */
export function ScrollFX() {
  useEffect(() => {
    let cancelled = false;
    let revert: (() => void) | undefined;

    (async () => {
      try {
        const [{ gsap }, { ScrollTrigger }, { SplitText }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
          import("gsap/SplitText"),
        ]);
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger, SplitText);
        await document.fonts?.ready;
        if (cancelled) return;

        const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
          Array.from(root.querySelectorAll<T & Element>(sel)) as T[];

        const mm = gsap.matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", () => {
          const cleanups: (() => void)[] = [];

          // Progress bar
          $("[data-fx=progress]").forEach((bar) => {
            gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
          });

          // Hero: the photographs drift and settle while the bottom content lifts away (clipped by the hero)
          $("[data-fx=hero]").forEach((hero) => {
            const media = hero.querySelector("[data-fx-media]");
            const content = hero.querySelector("[data-fx-hero-title]");
            const tl = gsap.timeline({
              scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.5 },
            });
            if (media) tl.fromTo(media, { yPercent: 0, scale: 1 }, { yPercent: 14, scale: 1.08, ease: "none" }, 0);
            if (content) tl.to(content, { yPercent: -30, opacity: 0, ease: "none" }, 0);
          });

          // Headings: lines rise from a mask
          $("[data-fx=title]").forEach((el) => {
            SplitText.create(el, {
              type: "lines",
              mask: "lines",
              autoSplit: true,
              onSplit: (self) =>
                gsap.from(self.lines, {
                  yPercent: 105,
                  duration: 0.6,
                  stagger: 0.06,
                  ease: "expo.out",
                  scrollTrigger: { trigger: el, start: "top 88%", once: true },
                }),
            });
          });

          // Statement words light up as you read
          $("[data-fx=words]").forEach((el) => {
            gsap.fromTo(
              $("[data-word]", el),
              { opacity: 0.18 },
              {
                opacity: 1,
                ease: "none",
                stagger: 0.1,
                scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 55%", scrub: 0.4 },
              },
            );
          });

          // Counters
          $("[data-fx=count]").forEach((el) => {
            const to = Number(el.dataset.to);
            const from = Number(el.dataset.from ?? 0);
            const decimals = Number(el.dataset.decimals ?? 0);
            const state = { v: from };
            el.textContent = from.toFixed(decimals);
            cleanups.push(() => {
              el.textContent = to.toFixed(decimals);
            });
            gsap.to(state, {
              v: to,
              duration: 0.6,
              ease: "power2.out",
              scrollTrigger: { trigger: el, start: "top 92%", once: true },
              onUpdate: () => {
                el.textContent = state.v.toFixed(decimals);
              },
            });
          });

          // Fade-up batches
          const reveals = $("[data-fx=reveal]");
          if (reveals.length) {
            gsap.set(reveals, { opacity: 0, y: 16 });
            ScrollTrigger.batch(reveals, {
              start: "top 94%",
              once: true,
              onEnter: (batch) =>
                gsap.to(batch, { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: "power2.out", overwrite: true }),
            });
          }

          // Image wipes
          $("[data-fx=unveil]").forEach((el) => {
            gsap.fromTo(
              el,
              { clipPath: "inset(100% 0% 0% 0%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 0.6,
                ease: "power3.inOut",
                scrollTrigger: { trigger: el, start: "top 92%", once: true },
              },
            );
          });

          // Footer wordmark letters rise as the footer arrives
          $("[data-fx=wordmark]").forEach((el) => {
            SplitText.create(el, {
              type: "chars",
              mask: "chars",
              onSplit: (self) =>
                gsap.from(self.chars, {
                  yPercent: 100,
                  ease: "none",
                  stagger: 0.04,
                  scrollTrigger: { trigger: el, start: "top bottom", end: "bottom bottom", scrub: 0.6 },
                }),
            });
          });

          return () => cleanups.forEach((fn) => fn());
        });

        ScrollTrigger.refresh();
        revert = () => mm.revert();

        // Arriving on a #hash (typed URL, or from an article): the browser may start
        // scrolling before images and fonts settle, so land on the section again
        // once scrolling stops. Any input from the visitor cancels the correction.
        const target = decodeURIComponent(window.location.hash.slice(1));
        const el = target ? document.getElementById(target) : null;
        if (el) {
          const land = () => {
            const root = document.documentElement;
            const previous = root.style.scrollBehavior;
            root.style.scrollBehavior = "auto";
            el.scrollIntoView({ block: "start" });
            root.style.scrollBehavior = previous;
          };
          let settle: ReturnType<typeof setTimeout> | undefined;
          const stop = () => {
            clearTimeout(settle);
            clearTimeout(giveUp);
            window.removeEventListener("scroll", onScroll);
            for (const type of ["wheel", "touchstart", "keydown", "pointerdown"]) window.removeEventListener(type, stop);
          };
          const onScroll = () => {
            clearTimeout(settle);
            settle = setTimeout(() => {
              stop();
              land();
            }, 160);
          };
          const giveUp = setTimeout(stop, 1500);
          for (const type of ["wheel", "touchstart", "keydown", "pointerdown"]) {
            window.addEventListener(type, stop, { once: true, passive: true });
          }
          window.addEventListener("scroll", onScroll, { passive: true });
          land();
          onScroll();
        }
      } catch {
        // Motion is an enhancement; static content remains.
      }
    })();

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return null;
}
