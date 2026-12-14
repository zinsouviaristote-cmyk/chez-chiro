"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

/**
 * The sideways card row of « La cuisine » (Morphic): snap scrolling, two
 * round arrow buttons in the section header's control slot from 768px
 * (phones swipe, so the arrows take no room), disabled at the ends. The
 * cards themselves are server-rendered children.
 */
export function DishRow({ header, children }: { header: ReactNode; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      el.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "24") : el.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <>
      <div className="sh">
        {header}
        <div className="sh__aside hidden gap-2 md:flex">
          <button type="button" className="round" onClick={() => go(-1)} disabled={edges.start} aria-label="Plats précédents">
            <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden>
              <path d="M16 10H5M9 5.5 4.5 10 9 14.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button type="button" className="round" onClick={() => go(1)} disabled={edges.end} aria-label="Plats suivants">
            <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden>
              <path d="M4 10h11M11 5.5 15.5 10 11 14.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
      <div ref={track} className="dish-row no-scrollbar sh-gap" data-loop-row="" data-rv-group="">
        {children}
      </div>
    </>
  );
}
