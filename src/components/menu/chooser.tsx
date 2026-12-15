"use client";

import { useId, useState } from "react";
import { addLine } from "@/lib/cart-store";
import { dishById, pricesFor, type Dish, type OptionGroup } from "@/lib/menu";
import { closeChooser, noteAdded, useMenuUI } from "@/lib/menu-ui";
import { cn, formatFcfa } from "@/lib/utils";
import { CloseIcon } from "../icons";
import { Sheet } from "./sheet";

/**
 * The choice of a dish before it goes in the order: its price (each format
 * of the site with its price, the only place the prices are listed), its
 * options (« avec akassa ou piron », the sauce, the game meat…), the
 * quantity. « Ajouter · X FCFA » adds one line.
 */
export function Chooser() {
  const { chooser } = useMenuUI();
  const dish = chooser ? dishById(chooser) : undefined;
  // Keeps the last dish on screen while the sheet slides out.
  const [shown, setShown] = useState<Dish | undefined>(dish);
  if (dish && dish !== shown) setShown(dish);

  return (
    <Sheet open={!!dish} onClose={closeChooser} labelledBy="chooser-title" variant="chooser">
      {shown && <ChooserBody key={shown.id} dish={shown} />}
    </Sheet>
  );
}

function groupMin(dish: Dish, options: Record<string, string>) {
  let min = 0;
  for (const g of dish.options ?? []) {
    const c = g.choices.find((ch) => ch.label === options[g.id]);
    if (c?.min && c.min > min) min = c.min;
  }
  return min;
}

/** « à partir de 5 000 FCFA », or « 7 000 FCFA » when only one price is left. */
function choicePrice(dish: Dish, min?: number) {
  if (!min) return null;
  const left = pricesFor(dish, min);
  return left.length > 1 ? `à partir de ${formatFcfa(min)}` : formatFcfa(min);
}

function ChooserBody({ dish }: { dish: Dish }) {
  const id = useId();
  const [options, setOptions] = useState<Record<string, string>>({});
  const [picked, setPicked] = useState(dish.prices[0]);
  const [qty, setQty] = useState(1);
  const [tried, setTried] = useState(false);

  const available = pricesFor(dish, groupMin(dish, options));
  // The price follows the choices: never under the chosen option's minimum.
  const price = available.includes(picked) ? picked : (available.find((p) => p >= picked) ?? available[0]);
  const missing = (dish.options ?? []).filter((g) => !g.optional && !options[g.id]);

  function choose(group: OptionGroup, label: string) {
    setOptions((o) => {
      const next = { ...o };
      if (group.optional && o[group.id] === label) delete next[group.id];
      else next[group.id] = label;
      return next;
    });
  }

  function add() {
    if (missing.length) {
      setTried(true);
      document.getElementById(`${id}-${missing[0].id}`)?.querySelector<HTMLButtonElement>("button")?.focus();
      return;
    }
    addLine(dish, price, options, qty);
    noteAdded();
    closeChooser();
  }

  return (
    <div className="msheet__box">
      <header className="msheet__head">
        <div className="min-w-0">
          <h2 id="chooser-title" className="msheet__title">
            {dish.name}
          </h2>
          {dish.aside && <p className="msheet__aside">{dish.aside}</p>}
        </div>
        <button type="button" onClick={closeChooser} className="msheet__close" aria-label="Fermer">
          <CloseIcon size={22} />
        </button>
      </header>

      <div className="msheet__body">
        {dish.description && <p className="msheet__desc">{dish.description}</p>}

        {(dish.options ?? []).map((g) => {
          const err = tried && !g.optional && !options[g.id];
          return (
            <fieldset key={g.id} className="cgroup">
              <legend className="cgroup__label">
                {g.label}
                {g.optional && <span className="cgroup__opt">Facultatif</span>}
              </legend>
              <div
                id={`${id}-${g.id}`}
                role="radiogroup"
                aria-label={g.label}
                aria-invalid={err || undefined}
                aria-describedby={err ? `${id}-${g.id}-err` : undefined}
                className="cgroup__chips"
              >
                {g.choices.map((c, i) => {
                  const on = options[g.id] === c.label;
                  const extra = choicePrice(dish, c.min);
                  return (
                    <button
                      key={c.label}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      tabIndex={on || (!options[g.id] && i === 0) ? 0 : -1}
                      onClick={() => choose(g, c.label)}
                      onKeyDown={(e) => {
                        const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
                        if (!step) return;
                        e.preventDefault();
                        const next = (i + step + g.choices.length) % g.choices.length;
                        choose(g, g.choices[next].label);
                        (e.currentTarget.parentElement?.children[next] as HTMLElement | undefined)?.focus();
                      }}
                      className={cn("cchip", extra && "cchip--price")}
                    >
                      <span>{c.label}</span>
                      {extra && <span className="cchip__price">{extra}</span>}
                    </button>
                  );
                })}
              </div>
              {err && (
                <p id={`${id}-${g.id}-err`} className="cgroup__err">
                  Choisissez une option.
                </p>
              )}
            </fieldset>
          );
        })}

        {dish.prices.length > 1 && (
          <fieldset className="cgroup">
            <legend className="cgroup__label">Le prix du plat</legend>
            <div role="radiogroup" aria-label="Le prix du plat" className="cprices">
              {[...new Set([...dish.prices, ...available])]
                .sort((x, y) => x - y)
                .map((p) => {
                  const ok = available.includes(p);
                  const on = p === price;
                  return (
                    <button
                      key={p}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      disabled={!ok}
                      tabIndex={on ? 0 : -1}
                      onClick={() => setPicked(p)}
                      className="cprice"
                    >
                      {formatFcfa(p)}
                    </button>
                  );
                })}
            </div>
            <p className="cgroup__hint">Les prix de la carte en ligne. Chez Chiro vous confirme le plat sur WhatsApp.</p>
          </fieldset>
        )}

        <div className="cgroup cgroup--row">
          <p className="cgroup__label" id={`${id}-qty`}>
            Quantité
          </p>
          <div className="stepper" role="group" aria-labelledby={`${id}-qty`}>
            <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} aria-label="Un de moins">
              −
            </button>
            <output aria-live="polite" key={qty} className="roll">
              {qty}
            </output>
            <button type="button" onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="Un de plus">
              +
            </button>
          </div>
        </div>
      </div>

      <footer className="msheet__foot">
        <button type="button" onClick={add} aria-disabled={missing.length > 0 || undefined} className="pill pill-primary msheet__cta">
          Ajouter · {formatFcfa(price * qty)}
        </button>
        {missing.length > 0 && (
          <p className="msheet__note">
            Choisissez une option dans {missing.map((g) => `« ${g.label} »`).join(" et ")}.
          </p>
        )}
      </footer>
    </div>
  );
}
