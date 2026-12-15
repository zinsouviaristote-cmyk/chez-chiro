import Image from "next/image";
import emblem from "@/assets/images/logo-emblem-white.png";

/**
 * The header's lock-up (R3): their emblem (cut from the white logo, the
 * words taken off) with « Chez Chiro » set beside it in the site font, so
 * the name reads at 390px and 1440px. The header and the mobile panel's top
 * row share it; the footer keeps the full logo.
 */
export function BrandMark({ priority = false }: { priority?: boolean }) {
  return (
    <span className="brand-mark">
      <Image
        src={emblem}
        alt=""
        sizes="48px"
        loading={priority ? "eager" : undefined}
        className="brand-mark__emblem"
      />
      <span className="brand-mark__name">Chez Chiro</span>
    </span>
  );
}
