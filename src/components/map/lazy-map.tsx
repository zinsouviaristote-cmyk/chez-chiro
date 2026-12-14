"use client";

import { useEffect, useRef, useState } from "react";
import { LOCATION } from "@/lib/site";
import { cn } from "@/lib/utils";
import type { MapMode } from "./leaflet-map";

const openListing = () => window.open(LOCATION.mapsUrl, "_blank", "noopener");

/**
 * The Chez Chiro map (Leaflet + OpenStreetMap, no API key), loaded when it
 * comes near the viewport. Until then, and without JavaScript, a flat
 * placeholder with the area's name. A click (not a drag) opens Google Maps
 * at the restaurant's coordinates. Its own stacking context keeps Leaflet's
 * panes under the sticky header and the mobile panel.
 */
export function LazyMap({ mode, className }: { mode: MapMode; className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [touch, setTouch] = useState<boolean | null>(null);

  useEffect(() => {
    const el = ref.current;
    const box = wrap.current;
    if (!el || !box) return;
    let cancelled = false;
    let map: { remove(): void } | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        void import("./leaflet-map").then(({ mountMap }) => {
          if (cancelled) return;
          map = mountMap(el, mode, openListing);
          setTouch(window.matchMedia("(pointer: coarse)").matches);
          setReady(true);
        });
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(el);

    // The pin's label unfolds when the map is well in view (once).
    box.dataset.unfold = "armed";
    const unfold = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        unfold.disconnect();
        setTimeout(() => {
          box.dataset.unfold = "done";
        }, 250);
      },
      { threshold: 0.5 },
    );
    unfold.observe(box);
    return () => {
      cancelled = true;
      io.disconnect();
      unfold.disconnect();
      map?.remove();
    };
  }, [mode]);

  return (
    <div ref={wrap} className={cn("relative isolate z-0 overflow-hidden rounded-[10px] bg-mist", className)}>
      <div ref={ref} className="absolute inset-0" />

      {!ready && (
        <div aria-hidden className="absolute inset-0 grid place-items-center">
          <span className="flex items-center gap-2.5">
            <span className="size-[22px] rounded-full bg-orange shadow-[0_0_0_4px_#fff]" />
            <span className="text-small font-semibold">{LOCATION.label}</span>
          </span>
        </div>
      )}

      <a
        href={LOCATION.mapsUrl}
        target="_blank"
        rel="noopener"
        className="absolute left-3 top-3 z-[1100] inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-4 text-small font-semibold text-anthracite transition-colors duration-200 hover:bg-mist"
      >
        {touch === null ? (
          <>
            <span className="pointer-coarse:hidden">Cliquez sur la carte pour ouvrir Google Maps</span>
            <span className="hidden pointer-coarse:inline">Touchez la carte pour ouvrir Google Maps</span>
          </>
        ) : (
          <span>{touch ? "Touchez" : "Cliquez sur"} la carte pour ouvrir Google Maps</span>
        )}
        <span aria-hidden>↗</span>
      </a>
    </div>
  );
}
