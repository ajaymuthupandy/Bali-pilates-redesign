import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-page grid min-h-[55svh] content-center gap-6 py-16 lg:grid-cols-12 lg:gap-8">
      <p className="t-figure text-[clamp(5rem,12vw,10rem)] text-teal-deep lg:col-span-4">404</p>
      <div className="lg:col-span-8 lg:self-end">
        <h1 className="t-h2">Page not found</h1>
        <p className="mt-4 max-w-md text-ink-soft">This page has moved or no longer exists.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href="/">Home</ButtonLink>
          <ButtonLink href="/#classes" variant="outline">
            Classes
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
