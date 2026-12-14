import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/utils";

/**
 * A short muted loop over its poster. The poster is a next/image (the hero's
 * is the LCP image, with priority); the <video> has no src until
 * <HomeMotion /> gives it one near the viewport, plays it while it is on
 * screen (three at most), and fades it in once it really plays. Under
 * reduced motion or Save-Data, only the poster.
 * mode "auto": plays when visible. mode "hover": plays while its card is
 * hovered (pointer) or centred in its row (touch).
 */
export function LoopVideo({
  src,
  poster,
  alt,
  sizes,
  mode = "auto",
  priority = false,
  eager = false,
  defer = false,
  className,
  imgClassName,
}: {
  src: string;
  poster: StaticImageData;
  alt: string;
  sizes: string;
  mode?: "auto" | "hover";
  priority?: boolean;
  /** Load the poster at once without a preload (hero side panels: hidden on phones). */
  eager?: boolean;
  /** Load the video only after the page's load event (hero). */
  defer?: boolean;
  className?: string;
  imgClassName?: string;
}) {
  return (
    <div className={cn("loop", className)}>
      <Image
        src={poster}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={eager && !priority ? "eager" : undefined}
        fetchPriority={priority ? "high" : undefined}
        quality={60}
        className={cn("loop__poster object-cover", imgClassName)}
      />
      <video
        data-loop={mode}
        data-src={src}
        {...(defer ? { "data-defer": "" } : {})}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        tabIndex={-1}
        disablePictureInPicture
        className={cn("loop__video object-cover", imgClassName)}
      />
    </div>
  );
}
