import { img } from "@/assets/images";
import { cn } from "@/lib/cn";

// The original logo artwork, tinted with currentColor through a CSS mask so it can
// sit on cream or deep-green surfaces without separate files.
function MaskedArt({
  src,
  width,
  height,
  className,
}: {
  src: string;
  width: number;
  height: number;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn("block bg-current", className)}
      style={{
        aspectRatio: `${width} / ${height}`,
        maskImage: `url(${src})`,
        WebkitMaskImage: `url(${src})`,
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
      }}
    />
  );
}

/** Horizontal lockup for the header: B+ mark beside the wordmark. */
export function LogoInline({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <MaskedArt
        src={img.logoMark.src}
        width={img.logoMark.width}
        height={img.logoMark.height}
        className="h-[1.6rem] lg:h-[1.85rem]"
      />
      <MaskedArt
        src={img.logoWordmark.src}
        width={img.logoWordmark.width}
        height={img.logoWordmark.height}
        className="h-[0.5rem] lg:h-[0.6rem]"
      />
    </span>
  );
}

/** The original stacked lockup. */
export function LogoStacked({ className }: { className?: string }) {
  return (
    <MaskedArt
      src={img.logoLockup.src}
      width={img.logoLockup.width}
      height={img.logoLockup.height}
      className={className}
    />
  );
}
