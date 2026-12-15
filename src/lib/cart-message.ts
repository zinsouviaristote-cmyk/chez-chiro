import type { Line, OrderDetails } from "./cart-store";
import { areaLabel, type Area } from "./delivery";
import { dishById, fullName, type Dish } from "./menu";
import { LOCATION } from "./site";
import { formatFcfa } from "./utils";
import { formatTimeFr, whatsappLink } from "./whatsapp";

export type Entry = { line: Line; dish: Dish };

export function entriesOf(lines: readonly Line[]): Entry[] {
  return lines.flatMap((line) => {
    const dish = dishById(line.id);
    return dish ? [{ line, dish }] : [];
  });
}

/** Indicative total of the dishes: always « à partir de » before Chez Chiro confirms it. */
export function cartTotal(entries: Entry[]) {
  return {
    amount: entries.reduce((sum, { line }) => sum + line.price * line.qty, 0),
    count: entries.reduce((n, { line }) => n + line.qty, 0),
  };
}

/** The line's choices in words: « avec akassa », « sauce graine, avec perdrix fromage ». */
export function optionsText(dish: Dish, options: Readonly<Record<string, string>>) {
  return (dish.options ?? [])
    .filter((g) => options[g.id])
    .map((g) => {
      const value = options[g.id];
      const word = value.charAt(0).toLowerCase() + value.slice(1);
      return g.prefix ? `${g.prefix} ${word}` : word;
    })
    .join(", ");
}

/** The price as written on a line: « plat à 3 000 FCFA », « 6 000 FCFA », « à partir de 3 000 FCFA ». */
export function linePrice({ line, dish }: Entry) {
  if (!line.chosen) return `à partir de ${formatFcfa(line.price)}`;
  return dish.prices.length > 1 || line.price !== dish.prices[0] ? `plat à ${formatFcfa(line.price)}` : formatFcfa(line.price);
}

/** Choices a line from before R3 still needs (« choix à préciser »). */
const missingChoice = ({ line, dish }: Entry) =>
  (dish.options ?? []).some((g) => !g.optional && !line.options[g.id]);

const MODE_TEXT = {
  "sur-place": `Sur place, au restaurant de ${LOCATION.label}`,
  emporter: `À emporter, au restaurant de ${LOCATION.label}`,
  livraison: "Livraison",
} as const;

/**
 * One prefilled WhatsApp message for the whole order, complete for the
 * kitchen: every dish with its choices, price and quantity, the mode and its
 * details, the précisions, the indicative total to confirm. `area` is the
 * listed neighbourhood matching `details.quartier`; without it, the delivery
 * fee is left to Chez Chiro (« frais à confirmer »).
 */
export function cartOrderLink(entries: Entry[], details: OrderDetails, area?: Area) {
  const { amount } = cartTotal(entries);
  const delivery = details.mode === "livraison";
  const rate = delivery ? area?.zone[details.livraison] : undefined;
  const precisions = details.precisions.trim();
  const heure = details.heure ? formatTimeFr(details.heure) : "";

  const modeLines: string[] = [];
  if (details.mode) modeLines.push(`Mode : ${MODE_TEXT[details.mode]}`);
  if (details.mode === "sur-place") {
    if (heure) modeLines.push(`Arrivée vers : ${heure}`);
    if (details.personnes) modeLines.push(`Personnes : ${details.personnes}`);
  } else if (details.mode === "emporter") {
    if (heure) modeLines.push(`Passage vers : ${heure}`);
  } else if (delivery) {
    modeLines.push(`Quartier : ${area ? areaLabel(area) : details.quartier.trim()}`);
    modeLines.push(
      rate ? `Livraison ${details.livraison} : ${formatFcfa(rate.price)} (${rate.time})` : "Livraison : frais à confirmer",
    );
  }

  const total = `à partir de ${formatFcfa(amount + (rate?.price ?? 0))}`;
  const totalNote = delivery ? (rate ? ", livraison comprise" : ", hors livraison") : "";

  return whatsappLink(
    [
      "Bonjour Chez Chiro 👋",
      "Je voudrais commander :",
      ...entries.map((entry) => {
        const { line, dish } = entry;
        const choices = optionsText(dish, line.options);
        const todo = missingChoice(entry) ? "choix à préciser" : "";
        const detail = [choices, todo].filter(Boolean).join(", ");
        return `- ${line.qty} × ${fullName(dish)}${detail ? `, ${detail}` : ""} (${linePrice(entry)})`;
      }),
      "",
      ...modeLines,
      ...(precisions ? [`Précisions : ${precisions}`] : []),
      `Total indicatif : ${total}${totalNote}`,
      "Merci de me confirmer le total.",
    ].join("\n"),
  );
}
