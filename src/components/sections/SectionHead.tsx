import { cn } from "@/lib/cn";

/** Heading row: title on the left, supporting copy or actions aligned on the same baseline. */
export function SectionHead({
  id,
  title,
  children,
  className,
}: {
  id?: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8", className)}>
      <h2 id={id} data-fx="title" className="t-h2 lg:col-span-6">
        {title}
      </h2>
      {children && <div className="text-ink-soft lg:col-span-6 lg:justify-self-end lg:text-right">{children}</div>}
    </div>
  );
}

/** Splits text into word spans for the scroll-linked "words" effect. */
export function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <span key={i} data-word>
          {word}{" "}
        </span>
      ))}
    </>
  );
}
