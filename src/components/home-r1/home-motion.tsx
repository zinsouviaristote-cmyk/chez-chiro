"use client";

import { useEffect } from "react";
import { whenSettled } from "@/lib/when-settled";

// Loops playing at once: three with a mouse, one on touch screens (phones).
const MAX_PLAYING_FINE = 3;

type Loop = {
  el: HTMLVideoElement;
  mode: "auto" | "hover";
  ratio: number;
  active: boolean;
  loaded: boolean;
};

/**
 * The homepage's one motion module (no animation library in the first load):
 * - reveals: blocks below the viewport at hydration are armed, then shown by
 *   one IntersectionObserver (nothing hidden without JS or on an anchor):
 *   [data-rv] / [data-rv-group] fade up, [data-rise] titles rise line by line
 *   out of their masks, [data-unveil] frames open upward;
 * - loops: src set near the viewport, played while visible (three at most
 *   with a mouse, one at a time on touch), paused off screen or in a hidden
 *   tab; hover loops wake on hover (pointer) or when their card is centred
 *   (touch);
 * - touch: the card or photo crossing the middle of the screen
 *   ([data-centre-item] inside [data-centre-line]) takes the hover state, and
 *   so does a tapped one;
 * - scroll-linked values: CSS view timelines where they exist, otherwise
 *   Motion's scroll() fetched after the first paint.
 */
export function HomeMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const motionOn = root.dataset.motion === "on";
    const cleanups: VoidFunction[] = [];

    // ── Reveals ──────────────────────────────────────────────────────────
    if (motionOn && "IntersectionObserver" in window) {
      const vh = window.innerHeight;
      const targets = Array.from(
        document.querySelectorAll<HTMLElement>("[data-rv], [data-rv-group], [data-rise], [data-unveil]"),
      );
      const armed = targets.filter((el) => el.getBoundingClientRect().top > vh * 0.92);
      armed.forEach((el) => {
        if (el.hasAttribute("data-rv-group")) {
          Array.from(el.children).forEach((child, i) => (child as HTMLElement).style.setProperty("--i", String(Math.min(i, 8))));
        }
        el.setAttribute("data-armed", "");
      });
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            e.target.removeAttribute("data-armed");
            io.unobserve(e.target);
          }
        },
        { rootMargin: "0px 0px -8% 0px" },
      );
      armed.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    }

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    // Sets a host's hover state; the loops section upgrades it so a loop host
    // also wakes its loop.
    let activate: (host: Element, on: boolean) => void = (host, on) => {
      host.toggleAttribute("data-active", on);
    };

    // ── Loops ────────────────────────────────────────────────────────────
    const allowLoops = motionOn && !root.dataset.save;
    if (allowLoops && "IntersectionObserver" in window) {
      const loops = new Map<HTMLVideoElement, Loop>();
      document.querySelectorAll<HTMLVideoElement>("video[data-loop]").forEach((el) => {
        loops.set(el, { el, mode: el.dataset.loop === "hover" ? "hover" : "auto", ratio: 0, active: el.dataset.loop !== "hover", loaded: false });
      });

      let pageLoaded = false;
      const load = (loop: Loop) => {
        if (loop.loaded) return;
        if (loop.el.hasAttribute("data-defer") && !pageLoaded) return;
        loop.loaded = true;
        loop.el.src = loop.el.dataset.src!;
        loop.el.preload = "auto";
        loop.el.load();
      };

      const schedule = () => {
        const hidden = document.visibilityState === "hidden";
        const ranked = [...loops.values()]
          .filter((l) => !hidden && l.active && l.ratio >= 0.2)
          .sort((a, b) => b.ratio - a.ratio)
          .slice(0, fine ? MAX_PLAYING_FINE : 1);
        loops.forEach((l) => {
          if (ranked.includes(l)) {
            load(l);
            if (l.loaded && l.el.paused) void l.el.play().catch(() => {});
          } else if (!l.el.paused) {
            l.el.pause();
          }
        });
      };

      loops.forEach((l) => {
        const onPlaying = () => l.el.setAttribute("data-on", "");
        l.el.addEventListener("playing", onPlaying);
        cleanups.push(() => l.el.removeEventListener("playing", onPlaying));
      });

      // Auto loops start loading a little before they enter.
      const nearIO = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            const l = loops.get(e.target as HTMLVideoElement);
            if (l && e.isIntersecting && l.mode === "auto") load(l);
          }
        },
        { rootMargin: "50% 0px" },
      );
      const visIO = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            const l = loops.get(e.target as HTMLVideoElement);
            if (l) l.ratio = e.isIntersecting ? e.intersectionRatio : 0;
          }
          schedule();
        },
        { threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] },
      );
      loops.forEach((l) => {
        nearIO.observe(l.el);
        visIO.observe(l.el);
      });

      // Deferred (hero) loops: once the page has settled (first interaction,
      // or 1.2s after the load event, on idle), so the posters, the fonts and
      // the first paint never wait on a video decoder.
      pageLoaded = false;
      cleanups.push(
        whenSettled(() => {
          pageLoaded = true;
          schedule();
        }, 1200),
      );

      const onVisibility = () => schedule();
      document.addEventListener("visibilitychange", onVisibility);

      // Hover loops: the card (data-loop-host) wakes its loop.
      const setActive = (host: Element, on: boolean) => {
        host.toggleAttribute("data-active", on);
        host.querySelectorAll<HTMLVideoElement>("video[data-loop='hover']").forEach((v) => {
          const l = loops.get(v);
          if (l) l.active = on;
        });
        schedule();
      };
      activate = (host, on) => {
        if (host.hasAttribute("data-loop-host")) setActive(host, on);
        else host.toggleAttribute("data-active", on);
      };
      const hosts = Array.from(document.querySelectorAll<HTMLElement>("[data-loop-host]"));
      if (fine) {
        hosts.forEach((host) => {
          const on = () => setActive(host, true);
          const off = () => setActive(host, false);
          host.addEventListener("pointerenter", on);
          host.addEventListener("pointerleave", off);
          host.addEventListener("focusin", on);
          host.addEventListener("focusout", off);
          cleanups.push(() => {
            host.removeEventListener("pointerenter", on);
            host.removeEventListener("pointerleave", off);
            host.removeEventListener("focusin", on);
            host.removeEventListener("focusout", off);
          });
        });
      } else {
        // Touch: the card centred in its row (a 20 % band in the middle).
        document.querySelectorAll<HTMLElement>("[data-loop-row]").forEach((row) => {
          const io = new IntersectionObserver(
            (entries) => {
              for (const e of entries) setActive(e.target, e.isIntersecting);
            },
            { root: row, rootMargin: "0px -40% 0px -40%" },
          );
          row.querySelectorAll("[data-loop-host]").forEach((h) => io.observe(h));
          cleanups.push(() => io.disconnect());
        });
      }

      cleanups.push(() => {
        nearIO.disconnect();
        visIO.disconnect();
        document.removeEventListener("visibilitychange", onVisibility);
        loops.forEach((l) => l.el.pause());
      });
    }

    // ── Touch (R2): the item crossing the middle of the screen, or tapped ──
    if (motionOn && !fine && "IntersectionObserver" in window) {
      const items = Array.from(document.querySelectorAll<HTMLElement>("[data-centre-line] [data-centre-item]"));
      // A small box in the middle of the screen: 20 % of its height, 16 % of its width.
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) activate(e.target, e.isIntersecting);
        },
        { rootMargin: "-40% -42% -40% -42%" },
      );
      items.forEach((el) => io.observe(el));
      const onTap = (e: PointerEvent) => {
        if (e.pointerType === "mouse") return;
        const item = (e.target as Element).closest?.("[data-centre-item]");
        const group = item?.closest("[data-centre-line]");
        if (!item || !group) return;
        group.querySelectorAll("[data-centre-item][data-active]").forEach((other) => other !== item && activate(other, false));
        activate(item, true);
      };
      document.addEventListener("pointerup", onTap, { passive: true });
      cleanups.push(() => {
        io.disconnect();
        document.removeEventListener("pointerup", onTap);
      });
    }

    // ── Touch (R1 rows): the centred card of a sideways row takes the hover state ──
    if (motionOn && !fine) {
      document.querySelectorAll<HTMLElement>("[data-centre-row]").forEach((row) => {
        const io = new IntersectionObserver(
          (entries) => {
            for (const e of entries) e.target.toggleAttribute("data-centred", e.isIntersecting);
          },
          { root: row, rootMargin: "0px -40% 0px -40%" },
        );
        Array.from(row.children).forEach((c) => io.observe(c));
        cleanups.push(() => io.disconnect());
      });
    }

    // ── Scroll-linked values without CSS scroll timelines ────────────────
    if (root.dataset.scrub === "js") {
      let stop: VoidFunction | undefined;
      let cancelled = false;
      const cancelSettle = whenSettled(() => {
        void import("./scrub-fallback").then(({ startScrubFallback }) => {
          if (!cancelled) stop = startScrubFallback();
        });
      }, 300);
      cleanups.push(() => {
        cancelled = true;
        cancelSettle();
        stop?.();
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
