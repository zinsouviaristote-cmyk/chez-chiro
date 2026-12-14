"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import logoWhite from "@/assets/images/logo-white.png";
import { NAV } from "@/lib/site";
import { whenSettled } from "@/lib/when-settled";
import { MenuIcon } from "./icons";
import { Arrow } from "./home-r1/band";

const loadMobileMenu = () => import("./mobile-menu");
const MobileMenu = dynamic(loadMobileMenu, { ssr: false });

const ids = NAV.map((item) => item.href.split("#")[1]);

/**
 * Logo and navigation only (no order or call button), always visible.
 * On the homepage the header is transparent while the hero is under it,
 * then solid anthracite; elsewhere it is solid from the start. The link of
 * the section on screen turns orange, in page order (none in the hero).
 */
export function SiteHeader() {
  const pathname = usePathname();
  const home = pathname === "/";
  const [current, setCurrent] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [menuMounted, setMenuMounted] = useState(false);
  // The section on screen when the panel opens: frozen, because locking the
  // page scroll can reflow it and move the observed line.
  const [panelCurrent, setPanelCurrent] = useState<string | null>(null);
  const close = useCallback(() => setOpen(false), []);

  // Warm the mobile-panel chunk once the page has settled.
  useEffect(() => whenSettled(() => void loadMobileMenu()), []);

  // The page scrollbar's width (0 on phones and overlay scrollbars), so rows
  // that bleed to the screen's edge line up with the content (--bleed).
  useEffect(() => {
    const root = document.documentElement;
    const set = () => root.style.setProperty("--sbw", `${Math.max(0, window.innerWidth - root.clientWidth)}px`);
    set();
    window.addEventListener("resize", set);
    return () => window.removeEventListener("resize", set);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (!home) {
      root.dataset.header = "solid";
      return;
    }
    const hero = document.getElementById("accueil");
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    let heroIO: IntersectionObserver | undefined;
    let navIO: IntersectionObserver | undefined;

    // Current section: the one crossing the upper third of the screen.
    const inThird = new Set<string>();
    const setNav = () => setCurrent(ids.find((id) => inThird.has(id)) ?? null);

    const observe = () => {
      heroIO?.disconnect();
      navIO?.disconnect();
      inThird.clear();
      const h = window.innerHeight;
      const hh = parseFloat(getComputedStyle(root).getPropertyValue("--hh")) * 16 || 64;
      // Clear while the hero still spans the header's bottom edge (a 1px line).
      if (hero) {
        heroIO = new IntersectionObserver(
          ([e]) => {
            root.dataset.header = e.isIntersecting ? "clear" : "solid";
          },
          { rootMargin: `-${Math.round(hh)}px 0px -${Math.max(0, Math.round(h - hh - 1))}px 0px` },
        );
        heroIO.observe(hero);
      } else {
        root.dataset.header = "solid";
      }
      navIO = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) inThird.add(e.target.id);
            else inThird.delete(e.target.id);
          }
          setNav();
        },
        { rootMargin: `-33% 0px -66% 0px` },
      );
      sections.forEach((s) => navIO!.observe(s));
    };
    observe();

    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(observe, 200);
    };
    window.addEventListener("resize", onResize);
    return () => {
      heroIO?.disconnect();
      navIO?.disconnect();
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
    };
  }, [home]);

  // The logo always goes back to the top of the homepage and clears the #hash.
  const onLogo = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!home) return;
    e.preventDefault();
    window.history.replaceState(window.history.state, "", "/");
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  };

  return (
    <>
      <header className="site-header">
        <div className="container-site flex h-full items-center justify-between gap-6">
          <Link href="/" onClick={onLogo} aria-label="Chez Chiro, retour à l'accueil" className="flex h-11 shrink-0 items-center">
            <Image src={logoWhite} alt="" loading="eager" sizes="96px" className="h-9 w-auto lg:h-11" />
          </Link>

          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-7 text-[0.9375rem] font-medium tracking-[-0.005em]">
              {NAV.map((item) => {
                const id = item.href.split("#")[1];
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={home && current === id ? "location" : undefined}
                      className="nav-link inline-flex min-h-11 items-center"
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
              <li aria-hidden className="h-5 w-px bg-white/25" />
              <li>
                <Link
                  href="/menu"
                  aria-current={pathname === "/menu" ? "page" : undefined}
                  className="nav-link tlink !font-semibold"
                  style={pathname === "/menu" ? undefined : { color: "var(--link-on)" }}
                >
                  <span className="tlink__label">La carte</span>
                  <span className="tlink__arrow">
                    <Arrow />
                  </span>
                </Link>
              </li>
            </ul>
          </nav>

          <button
            type="button"
            onClick={() => {
              setPanelCurrent(home ? current : pathname === "/menu" ? "menu" : null);
              setMenuMounted(true);
              setOpen(true);
            }}
            className="-mr-2.5 grid size-11 place-items-center rounded-full lg:hidden"
            aria-label="Ouvrir le menu"
            aria-expanded={open}
            aria-controls="menu-mobile"
          >
            <MenuIcon size={24} />
          </button>
        </div>
      </header>

      {menuMounted && <MobileMenu open={open} onClose={close} current={panelCurrent} />}
    </>
  );
}
