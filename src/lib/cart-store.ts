"use client";

import { useSyncExternalStore } from "react";
import { dishById, lowestPrice, type Dish } from "./menu";

// The multi-dish order on /menu, kept in localStorage (no backend, no
// account). Same keys as before R3, so an order already in progress survives
// the update:
// - "chezchiro:commande:v1": the lines. Before R3 it held { dishId: qty };
//   that shape is read as lines at the dish's lowest price, « à partir de »
//   (format not chosen), and written back in the new shape on the next change.
// - "chezchiro:commande:livraison:v1": the order details; R3 adds the mode
//   (sur place / à emporter / livraison), the time and the number of people.
// Every read and write is guarded: private windows and blocked storage give
// an order that lasts for the visit.

/** One line of the order: a dish, the price chosen, its options, a quantity. */
export type Line = Readonly<{
  key: string;
  id: string;
  price: number;
  /** false: a line from before R3, its price not chosen (« à partir de »). */
  chosen: boolean;
  /** Option group id → the choice's label. */
  options: Readonly<Record<string, string>>;
  qty: number;
}>;

export type Mode = "" | "sur-place" | "emporter" | "livraison";
export type Delivery = "standard" | "premium";
export type OrderDetails = Readonly<{
  mode: Mode;
  quartier: string;
  livraison: Delivery;
  heure: string;
  personnes: number;
  precisions: string;
}>;

const MAX_QTY = 20;
const MAX_LINES = 40;
const EMPTY: readonly Line[] = [];
const NO_DETAILS: OrderDetails = { mode: "", quartier: "", livraison: "standard", heure: "", personnes: 0, precisions: "" };

export const lineKey = (id: string, price: number, chosen: boolean, options: Record<string, string>) =>
  [id, chosen ? price : "min", ...Object.keys(options).sort().map((k) => `${k}=${options[k]}`)].join("|");

function sanitizeLines(value: unknown): readonly Line[] {
  if (!value || typeof value !== "object") return EMPTY;
  const out: Line[] = [];
  // Before R3: { dishId: qty }.
  if (!Array.isArray(value) && !("lines" in value)) {
    for (const [id, qty] of Object.entries(value)) {
      const dish = dishById(id);
      if (!dish || typeof qty !== "number" || qty < 1) continue;
      // One price: known. Several: not chosen yet, « à partir de » the lowest.
      const chosen = dish.prices.length === 1;
      const price = lowestPrice(dish);
      out.push({ key: lineKey(id, price, chosen, {}), id, price, chosen, options: {}, qty: Math.min(Math.floor(qty), MAX_QTY) });
    }
    return out;
  }
  const lines = (value as { lines?: unknown }).lines;
  if (!Array.isArray(lines)) return EMPTY;
  for (const raw of lines.slice(0, MAX_LINES)) {
    if (!raw || typeof raw !== "object") continue;
    const { id, price, chosen, options, qty } = raw as Record<string, unknown>;
    const dish = typeof id === "string" ? dishById(id) : undefined;
    if (!dish || typeof qty !== "number" || qty < 1 || typeof price !== "number") continue;
    const opts: Record<string, string> = {};
    if (options && typeof options === "object") {
      for (const group of dish.options ?? []) {
        const v = (options as Record<string, unknown>)[group.id];
        if (typeof v === "string" && group.choices.some((c) => c.label === v)) opts[group.id] = v;
      }
    }
    const isChosen = chosen !== false;
    out.push({ key: lineKey(dish.id, price, isChosen, opts), id: dish.id, price, chosen: isChosen, options: opts, qty: Math.min(Math.floor(qty), MAX_QTY) });
  }
  return out;
}

function sanitizeDetails(value: unknown): OrderDetails {
  if (!value || typeof value !== "object") return NO_DETAILS;
  const v = value as Record<string, unknown>;
  const quartier = typeof v.quartier === "string" ? v.quartier.slice(0, 80) : "";
  const mode: Mode =
    v.mode === "sur-place" || v.mode === "emporter" || v.mode === "livraison"
      ? v.mode
      : // Before R3 the drawer was delivery only: a typed neighbourhood meant delivery.
        quartier.trim() && !("mode" in v)
        ? "livraison"
        : "";
  return {
    mode,
    quartier,
    livraison: v.livraison === "premium" ? "premium" : "standard",
    heure: typeof v.heure === "string" && /^\d{2}:\d{2}$/.test(v.heure) ? v.heure : "",
    personnes: typeof v.personnes === "number" && v.personnes >= 1 ? Math.min(Math.floor(v.personnes), 40) : 0,
    precisions: typeof v.precisions === "string" ? v.precisions.slice(0, 500) : "",
  };
}

/** One value kept in localStorage under `key`, the same in every component and every tab. */
function persisted<T>(key: string, sanitize: (value: unknown) => T, empty: T, serialize: (value: T) => unknown = (v) => v) {
  let value = empty;
  let loaded = false;
  const listeners = new Set<() => void>();
  const notify = () => listeners.forEach((listener) => listener());

  function read() {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? sanitize(JSON.parse(raw)) : empty;
    } catch {
      return empty;
    }
  }

  function get() {
    if (!loaded && typeof window !== "undefined") {
      loaded = true;
      value = read();
      window.addEventListener("storage", (e) => {
        if (e.key !== key) return;
        value = read();
        notify();
      });
    }
    return value;
  }

  function set(next: T) {
    value = next;
    try {
      window.localStorage.setItem(key, JSON.stringify(serialize(next)));
    } catch {
      // Storage unavailable: the order still works for this visit.
    }
    notify();
  }

  function subscribe(listener: () => void) {
    get();
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }

  return { get, set, subscribe };
}

const cart = persisted("chezchiro:commande:v1", sanitizeLines, EMPTY, (lines) => ({
  v: 2,
  lines: lines.map(({ id, price, chosen, options, qty }) => ({ id, price, chosen, options, qty })),
}));
const details = persisted("chezchiro:commande:livraison:v1", sanitizeDetails, NO_DETAILS);

/** Adds `qty` of a dish at a price with its options (merged with the same line). */
export function addLine(dish: Dish, price: number, options: Record<string, string> = {}, qty = 1) {
  const key = lineKey(dish.id, price, true, options);
  const lines = cart.get();
  const found = lines.find((l) => l.key === key);
  const next = found
    ? lines.map((l) => (l.key === key ? { ...l, qty: Math.min(l.qty + qty, MAX_QTY) } : l))
    : [...lines, { key, id: dish.id, price, chosen: true, options, qty: Math.min(qty, MAX_QTY) }].slice(-MAX_LINES);
  cart.set(next);
}

export function setLineQty(key: string, qty: number) {
  const lines = cart.get();
  cart.set(qty <= 0 ? lines.filter((l) => l.key !== key) : lines.map((l) => (l.key === key ? { ...l, qty: Math.min(qty, MAX_QTY) } : l)));
}

/** The row's « − »: one less of the dish's most recent line. */
export function removeOneOf(id: string) {
  const last = [...cart.get()].reverse().find((l) => l.id === id);
  if (last) setLineQty(last.key, last.qty - 1);
}

/** Empties the order and returns what it held, for « Annuler ». */
export function clearCart() {
  const before = { lines: cart.get(), precisions: details.get().precisions };
  cart.set(EMPTY);
  details.set({ ...details.get(), precisions: "" });
  return before;
}

export function restoreCart(saved: { lines: readonly Line[]; precisions: string }) {
  cart.set(saved.lines);
  details.set({ ...details.get(), precisions: saved.precisions });
}

export const setOrderDetails = (patch: Partial<OrderDetails>) => details.set({ ...details.get(), ...patch });

/** The order lines; empty during server rendering and hydration, filled right after. */
export function useCart() {
  return useSyncExternalStore(cart.subscribe, cart.get, () => EMPTY);
}

/** Mode, neighbourhood, delivery option, time, people and précisions (same timing as useCart). */
export function useOrderDetails() {
  return useSyncExternalStore(details.subscribe, details.get, () => NO_DETAILS);
}

/** How many of a dish the order holds (every line of it). */
export const countOf = (lines: readonly Line[], id: string) => lines.reduce((n, l) => (l.id === id ? n + l.qty : n), 0);
