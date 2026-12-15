"use client";

import { memo, useMemo } from "react";
import { countOf, useCart } from "@/lib/cart-store";
import { CATEGORIES, dishAnchor, type Category, type Dish } from "@/lib/menu";
import { useMenuQuery } from "@/lib/menu-search-store";
import { cn, formatFcfa, normalize } from "@/lib/utils";
import { menuQuestionLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "../icons";
import { AddControl } from "./add-control";

/** « à partir de 3 000 FCFA » for several prices, « 6 000 FCFA » for one. */
export function Price({ dish }: { dish: Dish }) {
  if (dish.prices.length === 1) return <>{formatFcfa(dish.prices[0])}</>;
  return (
    <>
      <span className="price-from">à partir de</span> {formatFcfa(dish.prices[0])}
    </>
  );
}

const INDEX = new Map(
  CATEGORIES.flatMap((c) =>
    c.dishes.map((d) => [
      d.id,
      normalize(
        [d.name, d.aside, d.description, c.title, ...(d.options ?? []).flatMap((g) => g.choices.map((ch) => ch.label))]
          .filter(Boolean)
          .join(" "),
      ),
    ]),
  ),
);

/** The categories with the dishes matching the query (accent-insensitive, every word). */
export function filterMenu(query: string): Category[] {
  const words = normalize(query).split(" ").filter(Boolean);
  if (!words.length) return CATEGORIES;
  return CATEGORIES.map((c) => ({ ...c, dishes: c.dishes.filter((d) => words.every((w) => INDEX.get(d.id)!.includes(w))) })).filter(
    (c) => c.dishes.length > 0,
  );
}

const MenuRow = memo(function MenuRow({ dish, count, compact }: { dish: Dish; count: number; compact?: boolean }) {
  const formats = dish.prices.length;
  return (
    <li id={dishAnchor(dish.id)} className={cn("mrow", compact && "mrow--compact", count > 0 && "mrow--in")} tabIndex={-1}>
      <div className="mrow__text">
        <h3 className="mrow__name">
          {dish.name}
          {dish.aside && <span className="mrow__aside">{dish.aside}</span>}
        </h3>
        {dish.description && <p className="mrow__desc">{dish.description}</p>}
        <p className="mrow__meta">
          <span className="mrow__price">
            <Price dish={dish} />
          </span>
          {formats > 1 && <span className="mrow__tag">{formats} formats</span>}
        </p>
        <p className="mrow__count" aria-live="polite">
          {count > 0 && `× ${count} dans la commande`}
        </p>
      </div>
      <AddControl dish={dish} count={count} className="mrow__add" />
    </li>
  );
});

/**
 * Every category once, every dish of the online menu once, as ruled lists:
 * name, short description, price (« à partir de » + « N formats » when the
 * dish has several), a 44px « + ». Two columns from 1024px, one on phones;
 * douceurs and jus as a compact list. Filtered by the search.
 */
export function MenuList() {
  const query = useMenuQuery();
  const lines = useCart();
  const shown = useMemo(() => filterMenu(query), [query]);
  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const l of lines) map.set(l.id, countOf(lines, l.id));
    return map;
  }, [lines]);
  const searching = query.trim().length > 0;
  const found = shown.reduce((n, c) => n + c.dishes.length, 0);

  return (
    <div id="carte-liste" className="mlist-wrap">
      {searching && (
        <p role="status" className="container-site msearch-status">
          {found > 0 ? (
            <>
              {found} {found > 1 ? "plats" : "plat"} pour « {query.trim()} »
            </>
          ) : (
            <>Aucun plat pour « {query.trim()} ».</>
          )}
        </p>
      )}

      {shown.map((c) => (
        <section key={c.id} id={`cat-${c.id}`} data-cat={c.id} aria-labelledby={`cat-${c.id}-title`} className="mcat">
          <div className="container-site">
            <header className="mcat__head">
              <h2 id={`cat-${c.id}-title`} className="mcat__title tt tt--rise" data-rise="">
                <span className="lm">
                  <span className="tt__1">{c.title1}</span>
                </span>{" "}
                <span className="lm">
                  <span className="tt__2">{c.title2}</span>
                </span>
              </h2>
              <p className="mcat__lead">{c.lead}</p>
            </header>
            <ul className={cn("mlist", c.compact && "mlist--compact")}>
              {c.dishes.map((d) => (
                <MenuRow key={d.id} dish={d} count={counts.get(d.id) ?? 0} compact={c.compact} />
              ))}
            </ul>
          </div>
        </section>
      ))}

      {searching && found === 0 && (
        <div className="container-site mempty">
          <p className="mempty__text">
            Le plat n&apos;est peut-être pas sur la carte en ligne : la carte complète vous attend au restaurant. Demandez à
            l&apos;équipe.
          </p>
          <a href={menuQuestionLink(query)} target="_blank" rel="noopener" className="pill pill-dark pill--icon-left">
            <WhatsAppIcon size={20} />
            Demander sur WhatsApp
          </a>
        </div>
      )}
    </div>
  );
}
