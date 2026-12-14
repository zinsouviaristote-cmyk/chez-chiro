// Fetched only where the browser has no CSS scroll timelines (data-scrub="js"),
// after the first paint. Motion's scroll() writes the same registered custom
// properties the CSS view timelines animate, so one set of styles serves both.
import { scroll } from "motion";

type Offset = NonNullable<Parameters<typeof scroll>[1]>["offset"];

const DEFS: [selector: string, property: string, offset: Offset][] = [
  // Hero exit: from the top of the page until the hero has left.
  [".hero", "--hx", ["start start", "end start"]],
  // « Les portes s'ouvrent »: a band's ground, as its top enters (≈ entry 0 → 60 %).
  ["[data-band]", "--open", ["start end", "start 0.4"]],
  // Two-tone headings: from fully entered to the middle of the screen.
  [".tt", "--fill", ["end end", "center center"]],
  // « Les lumières s'allument »
  [".gallery", "--lit", ["start 0.7", "center 0.45"]],
];

export function startScrubFallback() {
  const stops: VoidFunction[] = [];
  // « Ils sont passés chez Chiro »: the two rows drift in opposite directions
  // across the section's whole passage (the CSS keyframes guests-a / -b).
  document.querySelectorAll<HTMLElement>(".guests").forEach((section) => {
    const a = section.querySelector<HTMLElement>(".guests__track--a");
    const b = section.querySelector<HTMLElement>(".guests__track--b");
    let span = { a: 0, b: 0 };
    const measure = () => {
      const vw = document.documentElement.clientWidth;
      span = { a: Math.min(0, vw - (a?.scrollWidth ?? 0)), b: Math.min(0, vw - (b?.scrollWidth ?? 0)) };
    };
    measure();
    window.addEventListener("resize", measure);
    stops.push(() => window.removeEventListener("resize", measure));
    stops.push(
      scroll(
        (p: number) => {
          if (a) a.style.transform = `translate3d(${(p * span.a).toFixed(1)}px,0,0)`;
          if (b) b.style.transform = `translate3d(${((1 - p) * span.b).toFixed(1)}px,0,0)`;
        },
        { target: section, offset: ["start end", "end start"] },
      ),
    );
  });
  for (const [selector, property, offset] of DEFS) {
    document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
      stops.push(
        scroll((progress: number) => el.style.setProperty(property, progress.toFixed(4)), {
          target: el,
          offset,
        }),
      );
    });
  }
  return () => stops.forEach((stop) => stop());
}
