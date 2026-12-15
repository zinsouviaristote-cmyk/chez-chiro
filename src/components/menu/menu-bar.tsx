"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { useCart } from "@/lib/cart-store";
import { setMenuQuery, useMenuQuery } from "@/lib/menu-search-store";
import { openPanel, useMenuUI } from "@/lib/menu-ui";
import { CloseIcon, SearchIcon } from "../icons";
import { filterMenu } from "./menu-list";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Scrolls to a section or a row of /menu without a history entry (no popstate). */
export function jumpTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const row = el.classList.contains("mrow");
  el.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: row ? "center" : "start" });
  window.history.replaceState(window.history.state, "", `#${id}`);
  el.focus({ preventScroll: true });
  if (row) {
    // The row lights up once where the card sent the reader.
    el.removeAttribute("data-flash");
    void el.offsetWidth;
    el.setAttribute("data-flash", "");
    window.setTimeout(() => el.removeAttribute("data-flash"), 1800);
  }
}

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z" />
      <path d="M9 10V7a3 3 0 0 1 6 0v3" />
    </svg>
  );
}

/**
 * The sticky bar under the header: the categories (the one on screen in
 * orange, the orange pill sliding from tab to tab as the page scrolls), the
 * search (a 44px button opening a full-width field), and at the end the order
 * button with its count, once a dish is in the order; its count pops once
 * per addition. On phones the tabs scroll in their own row with a fade.
 */
export function MenuBar() {
  const query = useMenuQuery();
  const lines = useCart();
  const { added } = useMenuUI();
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const cats = useMemo(() => filterMenu(query), [query]);
  const ids = cats.map((c) => c.id).join(",");

  const barRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLUListElement>(null);
  const fieldRef = useRef<HTMLInputElement>(null);
  const orderRef = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const [clip, setClip] = useState<{ l: number; r: number } | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  // Scroll spy: the last category whose top has passed a line a fifth of the
  // screen under the bar.
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const bar = barRef.current;
      if (!bar) return;
      const barBottom = bar.getBoundingClientRect().bottom;
      const line = barBottom + window.innerHeight * 0.2;
      let current: string | null = null;
      for (const id of ids.split(",")) {
        const el = document.getElementById(`cat-${id}`);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= line && r.bottom > barBottom + 8) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ids]);

  // The orange pill: the same tabs in orange, clipped to the current one.
  const place = useCallback(() => {
    const tabs = tabsRef.current;
    const tab = active ? tabs?.querySelector<HTMLElement>(`[data-tab="${active}"]`) : null;
    if (!tabs || !tab) {
      setClip(null);
      // Above the first category: the row back at its start.
      scrollerRef.current?.scrollTo({ left: 0, behavior: reduced() ? "auto" : "smooth" });
      return;
    }
    setClip({ l: tab.offsetLeft, r: tabs.scrollWidth - tab.offsetLeft - tab.offsetWidth });
    // Keep the current tab in view inside its scrolling row.
    const scroller = scrollerRef.current;
    if (scroller && scroller.scrollWidth > scroller.clientWidth) {
      const left = tab.offsetLeft;
      const right = left + tab.offsetWidth;
      if (left < scroller.scrollLeft || right > scroller.scrollLeft + scroller.clientWidth - 24) {
        scroller.scrollTo({ left: Math.max(0, left - 4), behavior: reduced() ? "auto" : "smooth" });
      }
    }
  }, [active]);
  useLayoutEffect(place, [place, ids, searchOpen]);
  useEffect(() => {
    window.addEventListener("resize", place);
    void document.fonts?.ready.then(place);
    return () => window.removeEventListener("resize", place);
  }, [place]);

  // The count pops once per addition.
  const seen = useRef(added);
  useEffect(() => {
    if (added === seen.current) return;
    seen.current = added;
    const el = orderRef.current?.querySelector(".mbar__count");
    if (!el || reduced()) return;
    el.animate([{ transform: "scale(1)" }, { transform: "scale(1.35)" }, { transform: "scale(1)" }], {
      duration: 360,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    });
  }, [added]);

  useEffect(() => {
    if (searchOpen) fieldRef.current?.focus();
  }, [searchOpen]);

  const onTab = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    jumpTo(`cat-${id}`);
  };

  const closeSearch = () => {
    setSearchOpen(false);
    setMenuQuery("");
  };

  return (
    <div ref={barRef} className="mbar" data-search={searchOpen || undefined}>
      <div className="container-site mbar__in">
        <button
          type="button"
          className="mbar__icon"
          onClick={() => setSearchOpen(true)}
          aria-label="Rechercher un plat"
          aria-expanded={searchOpen}
          aria-controls="mbar-search"
          hidden={searchOpen}
        >
          <SearchIcon size={20} />
        </button>

        {searchOpen ? (
          <div className="mbar__search" id="mbar-search">
            <SearchIcon size={20} className="mbar__search-icon" />
            <input
              ref={fieldRef}
              type="search"
              enterKeyHint="search"
              autoComplete="off"
              spellCheck={false}
              placeholder="Rechercher un plat"
              aria-label="Rechercher un plat"
              value={query}
              onChange={(e) => setMenuQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") closeSearch();
                if (e.key === "Enter") {
                  (e.target as HTMLInputElement).blur();
                  jumpTo("carte-liste");
                }
              }}
              className="mbar__field"
            />
            <button type="button" className="mbar__icon mbar__close" onClick={closeSearch} aria-label="Fermer la recherche">
              <CloseIcon size={20} />
            </button>
          </div>
        ) : (
          <nav aria-label="Catégories de la carte" className="mbar__nav">
            <div ref={scrollerRef} className="mbar__scroll no-scrollbar">
              <ul ref={tabsRef} className="mbar__tabs">
                {cats.map((c) => (
                  <li key={c.id}>
                    <a
                      href={`#cat-${c.id}`}
                      data-tab={c.id}
                      aria-current={active === c.id ? "true" : undefined}
                      onClick={(e) => onTab(e, c.id)}
                      className="mbar__tab"
                    >
                      <span className="mbar__short">{c.short}</span>
                      <span className="mbar__long">{c.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
              {/* The orange pill: the same labels, clipped to the current tab. */}
              <ul
                aria-hidden
                className="mbar__tabs mbar__tabs--on"
                style={{
                  clipPath: clip ? `inset(0 ${clip.r}px 0 ${clip.l}px round 9999px)` : undefined,
                  opacity: clip ? 1 : 0,
                }}
              >
                {cats.map((c) => (
                  <li key={c.id}>
                    <span className="mbar__tab">
                      <span className="mbar__short">{c.short}</span>
                      <span className="mbar__long">{c.title}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        )}

        {count > 0 && (
          <button ref={orderRef} type="button" className="mbar__order" onClick={openPanel} aria-haspopup="dialog">
            <BagIcon />
            <span className="mbar__order-label">Ma commande</span>
            <span className="mbar__count" aria-hidden>
              {count}
            </span>
            <span className="sr-only">
              , {count} {count > 1 ? "plats" : "plat"}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
