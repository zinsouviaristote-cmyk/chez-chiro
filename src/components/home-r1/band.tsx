import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Ground = "night" | "light" | "orange";
const GROUND_COLOUR: Record<Ground, string> = {
  night: "var(--color-night)",
  light: "#fff",
  orange: "var(--color-orange)",
};

/**
 * A full-bleed band of the homepage. « Les portes s'ouvrent »: the band sits
 * on the previous band's colour and its own ground opens from its centre line
 * as it enters (scroll-linked --open), its content fading in as the doors
 * finish. Static and open without scroll timelines, JS or motion.
 */
export function Band({
  id,
  ground,
  prev,
  labelledBy,
  className,
  innerClassName,
  children,
}: {
  id: string;
  ground: Ground;
  prev: Ground;
  labelledBy?: string;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      data-ground={ground}
      data-band=""
      data-prev={prev}
      aria-labelledby={labelledBy}
      className={cn("band", ground, className)}
      style={{ "--prev": GROUND_COLOUR[prev] } as CSSProperties}
    >
      <div className={cn("band__in", innerClassName)}>{children}</div>
    </section>
  );
}

/**
 * Two-tone H2 (line 1 full, line 2 muted, filling with the scroll).
 * `rise` (R2 sections): each line sits in a mask and rises out of it as the
 * heading enters, line 2 90ms after line 1 (armed by <HomeMotion />).
 */
export function TwoTone({
  id,
  line1,
  line2,
  as: Tag = "h2",
  rise = false,
  className,
}: {
  id?: string;
  line1: ReactNode;
  line2: ReactNode;
  as?: "h1" | "h2";
  rise?: boolean;
  className?: string;
}) {
  if (rise) {
    return (
      <Tag id={id} className={cn("tt tt--rise", Tag === "h2" && "h2", className)} data-rise="">
        <span className="lm">
          <span className="tt__1">{line1}</span>
        </span>{" "}
        <span className="lm">
          <span className="tt__2">{line2}</span>
        </span>
      </Tag>
    );
  }
  return (
    <Tag id={id} className={cn("tt", Tag === "h2" && "h2", className)}>
      <span className="tt__1">{line1}</span> <span className="tt__2">{line2}</span>
    </Tag>
  );
}

/** The one section header: H2 (1–9), lead (1–6), control at the end (9–12). */
export function SectionHeader({
  id,
  line1,
  line2,
  lead,
  aside,
  rise = false,
}: {
  id: string;
  line1: ReactNode;
  line2: ReactNode;
  lead?: ReactNode;
  aside?: ReactNode;
  /** R2 sections: masked line rise for the title, the lead and aside fading up after it. */
  rise?: boolean;
}) {
  return (
    <header className="sh">
      <TwoTone id={id} line1={line1} line2={line2} rise={rise} />
      {lead && (
        <p className="sh__lead lead text-[var(--sh-muted)]" {...(rise ? { "data-rv": "", style: { "--i": 3 } as CSSProperties } : {})}>
          {lead}
        </p>
      )}
      {aside && (
        <div className="sh__aside" {...(rise ? { "data-rv": "", style: { "--i": 4 } as CSSProperties } : {})}>
          {aside}
        </div>
      )}
    </header>
  );
}

export function Arrow() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden focusable={false}>
      <path d="M4 10h11M11 5.5 15.5 10 11 14.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
