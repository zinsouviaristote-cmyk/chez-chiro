"use client";

// Mobile navigation panel on anthracite (the header's colour), sliding in from the right over a dim
// overlay. Code-split: loaded on idle by <SiteHeader />, so Motion never
// weighs on the first paint.
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import logoWhite from "@/assets/images/logo-white.png";
import { HOURS, LOCATION, NAV, PHONES } from "@/lib/site";
import { callLink, orderLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { CloseIcon, WhatsAppIcon } from "./icons";

const EASE = [0.22, 1, 0.36, 1] as const;

type Props = {
  open: boolean;
  onClose: () => void;
  /** Section id on screen when the panel opened ("menu" on /menu). */
  current: string | null;
};

export default function MobileMenu({ open, onClose, current }: Props) {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const transition = { duration: reduce ? 0 : 0.28, ease: EASE };

  // While open: page scroll locked, Escape closes, Tab stays inside the
  // panel, and focus goes back to the menu button on close.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const opener = document.activeElement as HTMLElement | null;
    const gap = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    if (gap > 0) root.style.paddingRight = `${gap}px`;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = panelRef.current.querySelectorAll<HTMLElement>("a[href], button");
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      root.style.paddingRight = "";
      window.removeEventListener("keydown", onKey);
      opener?.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  const links = [...NAV.map((n) => ({ ...n, id: n.href.split("#")[1] })), { href: "/menu", label: "La carte", id: "menu" }];

  return (
    <LazyMotion features={domAnimation}>
      <AnimatePresence>
        {open && (
          <div key="menu" className="lg:hidden">
            <m.div
              aria-hidden
              onClick={onClose}
              className="fixed inset-0 z-[60] bg-night/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={transition}
            />
            <m.div
              ref={panelRef}
              id="menu-mobile"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="fixed inset-y-0 right-0 z-[60] flex w-full flex-col bg-anthracite text-white sm:w-[calc(100%-3rem)] sm:max-w-sm"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={transition}
            >
              {/* Same row as the header: the logo, the button where the menu button was */}
              <div className="flex h-[var(--hh)] shrink-0 items-center justify-between border-b border-white/10 pl-5 pr-2.5 sm:pl-8 sm:pr-5">
                <Image src={logoWhite} alt="Restaurant Chez Chiro" sizes="96px" className="h-9 w-auto" />
                <button
                  type="button"
                  onClick={onClose}
                  autoFocus
                  className="grid size-11 place-items-center rounded-full transition-colors hover:bg-white/10"
                  aria-label="Fermer le menu"
                >
                  <CloseIcon size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto overscroll-contain">
                <nav aria-label="Navigation mobile">
                  <ul className="divide-y divide-white/10 border-b border-white/10">
                    {links.map((item) => {
                      const active = item.id === current;
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={onClose}
                            aria-current={active ? "location" : undefined}
                            className={cn(
                              "flex min-h-14 items-center justify-between gap-4 px-5 py-3 text-[1.3125rem] font-medium leading-tight tracking-[-0.02em] transition-colors duration-200",
                              active ? "text-orange-light" : "text-white/80 hover:text-white",
                            )}
                          >
                            {item.label}
                                                        {item.id === "menu" && !active && <span aria-hidden>→</span>}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </nav>

                <dl className="grid gap-4 px-5 py-6 text-[0.875rem] leading-snug">
                  <div>
                    <dt className="mono text-muted-night">Horaires</dt>
                    <dd className="mt-1 text-white">Tous les jours, {HOURS.short}</dd>
                  </div>
                  <div>
                    <dt className="mono text-muted-night">Adresse</dt>
                    <dd className="mt-1 text-white">{LOCATION.address}</dd>
                  </div>
                </dl>
              </div>

              <div className="grid shrink-0 gap-2 px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
                <a href={orderLink()} target="_blank" rel="noopener" className="pill pill-primary pill--icon-left w-full">
                  <WhatsAppIcon size={20} />
                  Écrire sur WhatsApp
                </a>
                <a href={callLink} className="inline-flex min-h-11 items-center justify-center text-[0.9375rem] text-muted-night hover:text-white">
                  Appeler le {PHONES.call.display}
                </a>
              </div>
            </m.div>
          </div>
        )}
      </AnimatePresence>
    </LazyMotion>
  );
}
