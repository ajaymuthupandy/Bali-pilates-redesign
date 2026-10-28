import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "light" | "outline-light" | "text";

const variants: Record<Variant, string> = {
  primary: "bg-teal text-white hover:bg-teal-deep",
  outline: "border border-ink/60 text-ink hover:bg-ink hover:text-paper hover:border-ink",
  light: "bg-paper text-ink hover:bg-white",
  "outline-light": "border border-paper/55 text-paper hover:bg-paper hover:text-ink",
  // Text links inherit colour from their context (cream or teal sections).
  text: "",
};

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: "md" | "sm";
  className?: string;
  /** Show the trailing arrow. Defaults to true for text links. */
  arrow?: boolean;
  "aria-label"?: string;
};

export function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  arrow,
  ...rest
}: ButtonLinkProps) {
  const external = isExternal(href);
  const showArrow = arrow ?? variant === "text";
  const Icon = external ? ArrowUpRight : ArrowRight;

  const classes = cn(
    "group/btn inline-flex items-center justify-center gap-2 t-ui whitespace-nowrap transition-colors duration-300",
    variant === "text"
      ? "link-draw px-0"
      : cn(size === "md" ? "h-12 px-6" : "h-10 px-4", variants[variant]),
    className,
  );

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <Icon
          aria-hidden
          className="size-3.5 shrink-0 transition-transform duration-300 group-hover/btn:translate-x-0.5"
          strokeWidth={1.75}
        />
      )}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {content}
      </a>
    );
  }

  if (href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {content}
    </Link>
  );
}
