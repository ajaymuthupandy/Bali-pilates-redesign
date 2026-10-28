import { getImageProps } from "next/image";
import Link from "next/link";
import { img } from "@/assets/images";
import { HeroSlides, type HeroSlide } from "@/components/HeroSlides";
import { ButtonLink } from "@/components/ui/Button";

const slides: HeroSlide[] = [
  {
    alt: "A small-group reformer class at Bali Pilates Plus in Batu Belig, Seminyak",
    image: img.studioGroupClass,
    position: "50% 42%",
    origin: "60% 40%",
  },
  {
    alt: "A teacher guiding a private session on the Cadillac",
    image: img.heroPrivate,
    position: "50% 78%",
    origin: "40% 50%",
  },
  {
    alt: "Clients stretching side by side on reformers in soft afternoon light",
    image: img.heroMermaid,
    position: "55% 45%",
    origin: "50% 30%",
  },
  {
    alt: "A mat class working with Pilates rings at Bali Pilates Plus",
    image: img.heroMat,
    position: "50% 35%",
    origin: "70% 60%",
  },
];

export function Hero() {
  // Art direction for the first photograph: landscape on wider screens, portrait on phones.
  const common = { alt: slides[0].alt, fill: true, sizes: "100vw", quality: 75 } as const;
  const {
    props: { srcSet: wide },
  } = getImageProps({ ...common, src: img.studioGroupClass });
  const {
    props: { srcSet: portrait, ...first },
  } = getImageProps({ ...common, src: img.heroPortrait });

  return (
    <section
      id="top"
      data-fx="hero"
      aria-labelledby="hero-title"
      className="relative h-[var(--frame)] min-h-[34rem] overflow-hidden bg-ink text-paper"
    >
      <h1 id="hero-title" className="sr-only">
        Bali Pilates Plus — Pilates studio in Seminyak, Bali
      </h1>

      <HeroSlides first={{ wide: wide ?? "", portrait: portrait ?? "", img: first }} slides={slides} />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-ink/85 via-ink/30 to-transparent"
      />

      <div className="pointer-events-none relative flex h-full flex-col justify-end">
        <div data-fx-hero-title className="container-page pointer-events-auto pb-[var(--frame-y)]">
          <div className="grid gap-5 sm:grid-cols-2 sm:items-end lg:grid-cols-12 lg:gap-8">
            <p
              className="fade-up t-lead max-w-md text-paper sm:col-span-2 lg:col-span-5"
              style={{ animationDelay: "250ms" }}
            >
              Small-group Reformer, Mat and private Pilates, taught to the EYT standard since 2015.
            </p>
            <div className="fade-up flex flex-wrap items-center gap-3 lg:col-span-4" style={{ animationDelay: "350ms" }}>
              <ButtonLink href="#classes" variant="light">
                Book a class
              </ButtonLink>
              <ButtonLink href="#pricing" variant="outline-light">
                Pricing
              </ButtonLink>
            </div>
            <Link
              href="#pricing"
              className="fade-up group flex items-baseline justify-between gap-4 sm:block sm:text-right lg:col-span-3"
              style={{ animationDelay: "450ms" }}
            >
              <span className="t-label text-paper/75">New here? First class</span>
              <span className="t-figure block text-[2.4rem] text-paper transition-colors group-hover:text-sage sm:mt-1">
                IDR 275k
              </span>
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
