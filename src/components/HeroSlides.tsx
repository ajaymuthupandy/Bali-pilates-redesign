"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

export type HeroSlide = {
  alt: string;
  image: StaticImageData;
  /** object-position for the crop */
  position: string;
  /** transform-origin for the slow zoom */
  origin: string;
};

type FirstSlide = {
  wide: string;
  portrait: string;
  img: React.ImgHTMLAttributes<HTMLImageElement>;
};

const DURATION = 6000; // ms each photograph stays up

/**
 * Hero photographs: crossfade with a slow zoom and a gentle pointer parallax.
 * Advances on its own; pauses while hovered, off screen, in a hidden tab, or for reduced motion.
 */
export function HeroSlides({ first, slides }: { first: FirstSlide; slides: HeroSlide[] }) {
  const reduceMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const [loadRest, setLoadRest] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const zoomRefs = useRef<(HTMLDivElement | null)[]>([]);

  const running = !reduceMotion && !hovered && onScreen && loadRest;

  // Fetch the other photographs once the first one has painted.
  useEffect(() => {
    const t = window.setTimeout(() => setLoadRest(true), 900);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), DURATION);
    return () => window.clearTimeout(t);
  }, [running, index, slides.length]);

  // Pause when the hero is off screen or the tab is hidden.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting && !document.hidden), {
      threshold: 0.15,
    });
    io.observe(el);
    const onVisibility = () => setOnScreen(!document.hidden && el.getBoundingClientRect().bottom > 0);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  // Slow zoom on the photograph that is showing.
  useEffect(() => {
    if (reduceMotion) return;
    const el = zoomRefs.current[index];
    const animation = el?.animate([{ transform: "scale(1)" }, { transform: "scale(1.08)" }], {
      duration: DURATION + 1400,
      easing: "linear",
      fill: "forwards",
    });
    return () => animation?.cancel();
  }, [index, reduceMotion]);

  // Pointer parallax on fine pointers, eased toward the cursor; hovering also pauses the slides.
  useEffect(() => {
    const section = rootRef.current?.closest("section");
    const root = rootRef.current;
    if (!section || !root || reduceMotion || !window.matchMedia("(pointer: fine)").matches) return;
    let tx = 0, ty = 0, x = 0, y = 0, frame = 0;
    const onMove = (e: PointerEvent) => {
      const r = section.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const onEnter = () => setHovered(true);
    const onLeave = () => {
      tx = 0;
      ty = 0;
      setHovered(false);
    };
    const tick = () => {
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      root.style.setProperty("--px", x.toFixed(4));
      root.style.setProperty("--py", y.toFixed(4));
      frame = requestAnimationFrame(tick);
    };
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerenter", onEnter);
    section.addEventListener("pointerleave", onLeave);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerenter", onEnter);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, [reduceMotion]);

  return (
    <div ref={rootRef} data-fx-media className="absolute inset-0">
      <div className="absolute -inset-[3%] [transform:translate3d(calc(var(--px,0)*-1.4%),calc(var(--py,0)*-1.4%),0)]">
        {slides.map((slide, i) => (
          <div
            key={slide.alt}
            aria-hidden={i !== index}
            className={cn(
              "absolute inset-0 transition-opacity duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
              i === index ? "opacity-100" : "opacity-0",
              i === 0 && "hero-settle",
            )}
          >
            <div
              ref={(el) => {
                zoomRefs.current[i] = el;
              }}
              className="absolute inset-0"
              style={{ transformOrigin: slide.origin }}
            >
              {i === 0 ? (
                <picture>
                  <source media="(min-width: 48rem)" srcSet={first.wide} sizes="100vw" />
                  <img
                    {...first.img}
                    alt={slide.alt}
                    srcSet={first.portrait}
                    fetchPriority="high"
                    loading="eager"
                    className="absolute inset-0 h-full w-full object-cover object-[50%_30%] md:object-[50%_42%]"
                  />
                </picture>
              ) : (
                loadRest && (
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    sizes="100vw"
                    placeholder="blur"
                    className="object-cover"
                    style={{ objectPosition: slide.position }}
                  />
                )
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
