"use client";

import type { ReactNode } from "react";
import { countOf, useCart } from "@/lib/cart-store";
import { dishAnchor, dishById } from "@/lib/menu";
import { AddControl } from "./add-control";
import { jumpTo } from "./menu-bar";

/** The card's link: to the dish's row in its category, without a history entry. */
export function SignatureLink({ id, className, children }: { id: string; className?: string; children: ReactNode }) {
  const anchor = dishAnchor(id);
  return (
    <a
      href={`#${anchor}`}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        jumpTo(anchor);
      }}
    >
      {children}
    </a>
  );
}

/** The card's « + » (a stepper once the dish is in the order). */
export function SignatureAdd({ id }: { id: string }) {
  const lines = useCart();
  const dish = dishById(id);
  if (!dish) return null;
  return <AddControl dish={dish} count={countOf(lines, id)} />;
}
