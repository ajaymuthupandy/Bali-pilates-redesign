import Image from "next/image";
import { SectionHead } from "@/components/sections/SectionHead";
import { teachers } from "@/lib/content";

export function Teachers() {
  return (
    <section id="teachers" aria-labelledby="teachers-title" className="frame frame-y flex flex-col">
      <div className="container-page flex w-full flex-col lg:flex-1">
        <SectionHead id="teachers-title" title="Teachers">
          <p className="max-w-sm">Certified, experienced and classically trained.</p>
        </SectionHead>
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 lg:mt-[clamp(1.25rem,3svh,2.25rem)] lg:flex-1 lg:grid-cols-4 lg:gap-x-6">
          {teachers.map((t) => (
            <li key={t.name} className="flex flex-col">
              <div data-fx="unveil" className="relative aspect-[4/5] overflow-hidden bg-paper-deep lg:aspect-auto lg:min-h-[11rem] lg:flex-1">
                <Image
                  src={t.image}
                  alt={`${t.name}, Bali Pilates Plus teacher`}
                  fill
                  sizes="(min-width: 1024px) 24vw, 50vw"
                  placeholder="blur"
                  className="object-cover object-top"
                />
              </div>
              <div className="mt-4 border-t border-ink pt-3">
                <h3 className="t-h3">{t.name}</h3>
                <p className="t-label mt-1.5 tracking-[0.12em]! text-teal-deep">{t.role}</p>
                <p className="mt-2 text-sm text-ink-soft">{t.bio}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
