"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logoWhite from "@/assets/images/logo-white.png";
import { BRAND, NAV, SOCIALS } from "@/lib/site";
import { callLink, orderLink } from "@/lib/whatsapp";

type FooterLink = { href: string; label: string; external?: boolean };

const columns: { label: string; links: FooterLink[] }[] = [
  {
    label: "Le site",
    links: [...NAV.map((n) => ({ href: n.href, label: n.label })), { href: "/menu", label: "La carte" }],
  },
  {
    label: "Contact",
    links: [
      { href: orderLink(), label: "WhatsApp", external: true },
      { href: callLink, label: "Appeler" },
    ],
  },
  {
    label: "Suivre",
    links: [
      { href: SOCIALS.tiktok.url, label: "TikTok", external: true },
      { href: SOCIALS.facebook.url, label: "Facebook", external: true },
    ],
  },
];

const linkClass =
  "inline-flex min-h-11 items-center text-[0.9375rem] text-white/80 transition-colors duration-200 hover:text-orange-light";

/**
 * R2 anthracite footer, simpler: the white logo (112 / 128px tall) on the
 * top line of three link columns (the sections + La carte, contact, follow),
 * no underlines, then the © line. The practical facts (address, hours,
 * numbers) live once, in « Nous trouver », above.
 */
export function SiteFooter() {
  const pathname = usePathname();
  const onLogo = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== "/") return;
    e.preventDefault();
    window.history.replaceState(window.history.state, "", "/");
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  };

  return (
    <footer className="bg-anthracite text-white">
      <div className="container-site grid grid-cols-2 gap-x-8 gap-y-10 pt-14 pb-10 lg:grid-cols-12 lg:pt-20">
        <div className="col-span-2 lg:col-span-5">
          <Link href="/" onClick={onLogo} aria-label="Chez Chiro, retour à l'accueil" className="inline-block">
            <Image src={logoWhite} alt="Restaurant Chez Chiro" sizes="(min-width: 1024px) 240px, 210px" className="h-28 w-auto lg:h-32" />
          </Link>
        </div>
        {columns.map((col, i) => (
          <nav
            key={col.label}
            aria-label={col.label}
            className={i === 0 ? "row-span-2 lg:row-span-1 lg:col-span-3 lg:col-start-6" : "lg:col-span-2"}
          >
            <p className="mono text-white/55">{col.label}</p>
            <ul className="mt-2">
              {col.links.map((l) => (
                <li key={l.label}>
                  {l.external || l.href.startsWith("tel:") ? (
                    <a href={l.href} {...(l.external ? { target: "_blank", rel: "noopener" } : {})} className={linkClass}>
                      {l.label}
                    </a>
                  ) : (
                    <Link href={l.href} className={linkClass}>
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="container-site">
        <p className="flex flex-col gap-1 border-t border-white/10 py-6 text-[0.8125rem] text-white/55 sm:flex-row sm:justify-between">
          <span>© 2026 {BRAND.fullName} · Calavi Tankpè</span>
          <span>RCCM {BRAND.rccm}</span>
        </p>
      </div>
    </footer>
  );
}
