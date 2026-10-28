import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { training } from "@/lib/content";
import { TRAINING_TOPIC } from "@/lib/enquiry";
import { site } from "@/lib/site";

export function Training() {
  return (
    <section
      id="training"
      aria-labelledby="training-title"
      className="step-switch frame grid bg-ink text-paper lg:grid-cols-2"
    >
      {/* Hovering a step shows its photograph (CSS :has, see globals.css). */}
      <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto">
        {training.steps.map((step, i) => (
          <Image
            key={step.title}
            data-step-img={i}
            src={step.image}
            alt={i === 0 ? step.alt : ""}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            placeholder="blur"
            className={`object-cover ${i > 0 ? "hidden lg:block" : ""}`}
          />
        ))}
      </div>

      <div className="frame-y pr-edge flex flex-col gap-6 pl-[var(--gutter)] lg:min-h-0 lg:pl-12">
        <div>
          <h2 id="training-title" data-fx="title" className="t-h2 lg:text-[min(3.6vw,4.25rem)]">
            EYT teacher training
          </h2>
          <p className="t-lead mt-3 max-w-xl text-paper/80 lg:[@media(max-height:46rem)]:hidden">
            A 300-hour Classical Mat & Reformer certification, taught directly by Master Teacher Trainer Vianca
            Rechtman.
          </p>
        </div>

        <ul className="flex flex-col border-t border-line-light lg:flex-1">
          {training.steps.map((step, i) => (
            <li
              key={step.title}
              data-step={i}
              className="flex flex-col justify-center border-b border-line-light py-3 transition-opacity duration-300 lg:flex-1"
            >
              <span className="t-h3 block">{step.title}</span>
              <span className="mt-1 block text-paper/75 lg:[@media(max-height:48rem)]:text-sm">{step.text}</span>
            </li>
          ))}
        </ul>

        <div className="grid gap-5 sm:grid-cols-[auto_1fr] sm:items-end sm:gap-x-10">
          <div>
            <p className="t-label text-paper/60">Course fee</p>
            <p className="t-figure mt-2 text-[clamp(2rem,min(1.4rem+1.5vw,5.5svh),2.75rem)]">{training.fee}</p>
          </div>
          <div>
            <p className="t-label text-paper/60">Next intakes</p>
            <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-paper/90">
              {training.intakes.map((date) => (
                <li key={date}>{date}</li>
              ))}
            </ul>
          </div>
          <p className="text-sm text-paper/65 sm:col-span-2">{training.terms.join(". ")}.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:col-span-2">
            <a
              href="#contact"
              data-topic={TRAINING_TOPIC}
              className="t-ui inline-flex h-12 items-center bg-paper px-6 text-ink transition-colors hover:bg-white"
            >
              Request the brochure
            </a>
            <ButtonLink href={`mailto:${site.emails.training}`} variant="text" className="text-paper">
              {site.emails.training}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
