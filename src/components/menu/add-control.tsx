"use client";

import { addLine, removeOneOf } from "@/lib/cart-store";
import { lowestPrice, needsChooser, type Dish } from "@/lib/menu";
import { noteAdded, openChooser } from "@/lib/menu-ui";
import { cn } from "@/lib/utils";

/** Adds a dish: at once for one price and nothing to choose, otherwise through the chooser. */
export function addDish(dish: Dish) {
  if (needsChooser(dish)) {
    openChooser(dish.id);
    return;
  }
  addLine(dish, lowestPrice(dish));
  noteAdded();
}

/**
 * The 44px « + » of a row or a signature card. Once the dish is in the
 * order it grows into a stepper (« − N + »): the « + » stays the same
 * element, so the focus stays on it. For a dish with formats or options the
 * « + » opens the chooser again, the « − » takes one off its latest line.
 */
export function AddControl({ dish, count, className }: { dish: Dish; count: number; className?: string }) {
  const name = dish.name;
  return (
    <div className={cn("addc", count > 0 && "addc--on", className)}>
      {count > 0 && (
        <>
          <button type="button" className="addc__btn addc__minus" onClick={() => removeOneOf(dish.id)} aria-label={`Retirer un ${name}`}>
            <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden>
              <path d="M5 10h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
          <output key={count} className="addc__n roll" aria-label={`${count} dans la commande`}>
            {count}
          </output>
        </>
      )}
      <button
        type="button"
        className="addc__btn addc__plus"
        onClick={() => addDish(dish)}
        aria-label={count > 0 ? `Ajouter encore un ${name}` : `Ajouter ${name}`}
        aria-haspopup={needsChooser(dish) ? "dialog" : undefined}
      >
        <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden>
          <path d="M10 4.5v11M4.5 10h11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
