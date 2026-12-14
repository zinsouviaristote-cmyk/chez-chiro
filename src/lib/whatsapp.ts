import { PHONES } from "./site";
import { formatFcfa } from "./utils";

function wa(number: string, text: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

/** Any prefilled message to the ordering number (used by the multi-dish order on /menu). */
export function whatsappLink(text: string) {
  return wa(PHONES.whatsapp.e164, text);
}

/** Generic order message, used by the main CTAs. `area` prefills the neighbourhood (e.g. "Togba (zone B)"). */
export function orderLink(area?: string) {
  return wa(
    PHONES.whatsapp.e164,
    [
      "Bonjour Chez Chiro 👋",
      "Je voudrais passer une commande.",
      "",
      "Mes plats : ",
      `Mon quartier : ${area ?? ""}`,
      "Livraison standard ou premium : ",
    ].join("\n"),
  );
}

/** Delivery order with the neighbourhood (and its zone fee) prefilled. */
export function deliveryLink(area?: string) {
  return wa(
    PHONES.whatsapp.e164,
    [
      "Bonjour Chez Chiro 👋",
      "Je voudrais une commande en livraison.",
      "",
      "Mes plats : ",
      `Mon quartier : ${area ?? ""}`,
      "Livraison standard ou premium : ",
    ].join("\n"),
  );
}

/** The homepage's closing band: a table or an order, in one message. */
export function tableOrOrderLink() {
  return wa(
    PHONES.whatsapp.e164,
    [
      "Bonjour Chez Chiro 👋",
      "Je voudrais (réserver une table / passer une commande) :",
      "",
      "Pour le : ",
      "Nombre de personnes ou plats : ",
      "Mon quartier (si livraison) : ",
    ].join("\n"),
  );
}

/** Takeaway: the dishes are picked up at the restaurant (Calavi Tankpè). */
export function takeawayLink() {
  return wa(
    PHONES.whatsapp.e164,
    [
      "Bonjour Chez Chiro 👋",
      "Je voudrais commander à emporter, à récupérer au restaurant de Calavi Tankpè.",
      "",
      "Mes plats : ",
      "Heure de passage : ",
    ].join("\n"),
  );
}

export type Reservation = {
  name: string;
  /** yyyy-mm-dd from the date field */
  date: string;
  /** hh:mm from the time field */
  time: string;
  people: number;
  space: string;
  note?: string;
};

/** "2026-12-20" → "samedi 20 décembre 2026" (local date, no time zone shift). */
export function formatDateFr(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Date(y, m - 1, d).toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** "20:30" → "20h30", "08:00" → "8h". */
export function formatTimeFr(time: string) {
  const [h, min] = time.split(":");
  if (!h) return time;
  return `${Number(h)}h${min && min !== "00" ? min : ""}`;
}

/** Table booking request: one message, the team confirms on WhatsApp. */
export function reservationLink(r: Reservation) {
  return wa(
    PHONES.whatsapp.e164,
    [
      "Bonjour Chez Chiro 👋",
      "Je voudrais réserver une table au restaurant de Calavi Tankpè.",
      "",
      `Nom : ${r.name.trim()}`,
      `Date : ${formatDateFr(r.date)}`,
      `Heure : ${formatTimeFr(r.time)}`,
      `Personnes : ${r.people}`,
      `Espace : ${r.space}`,
      ...(r.note?.trim() ? [`Précisions : ${r.note.trim()}`] : []),
      "",
      "Merci de me confirmer la réservation.",
    ].join("\n"),
  );
}

/** A neighbourhood missing from the delivery zones: ask before ordering. */
export function areaQuestionLink(area?: string) {
  const name = area?.trim();
  return wa(
    PHONES.whatsapp.e164,
    [
      "Bonjour Chez Chiro 👋",
      name
        ? `Mon quartier, ${name}, n'est pas dans la liste des zones de livraison.`
        : "Mon quartier n'est pas dans la liste des zones de livraison : ",
      "Livrez-vous chez moi ? Quels sont les frais et le temps de livraison ?",
    ].join("\n"),
  );
}

/** Order message with the dish name (and its "à partir de" price) prefilled. */
export function dishOrderLink(name: string, fromPrice?: number, single = false) {
  const price =
    fromPrice === undefined
      ? ""
      : single
        ? ` (${formatFcfa(fromPrice)})`
        : ` (à partir de ${formatFcfa(fromPrice)})`;
  return wa(
    PHONES.whatsapp.e164,
    [
      "Bonjour Chez Chiro 👋",
      `Je voudrais commander : ${name}${price}.`,
      "",
      "Mon choix / accompagnement : ",
      "Quantité : ",
      "Mon quartier : ",
    ].join("\n"),
  );
}

/** A dish searched on /menu and not found: ask before ordering. */
export function menuQuestionLink(query: string) {
  return wa(
    PHONES.whatsapp.e164,
    [
      "Bonjour Chez Chiro 👋",
      `Je cherche « ${query.trim()} » et je ne le trouve pas sur votre menu en ligne.`,
      "Est-ce que vous le proposez ? Si oui, à quel prix ?",
    ].join("\n"),
  );
}

/** La Manifestation — partnerships & accreditations line from the poster. */
export function eventLink() {
  return wa(
    PHONES.events.e164,
    "Bonjour 👋 Je vous contacte au sujet de La Manifestation (4, 5 et 6 décembre 2026) : partenariat / accréditation.",
  );
}

export const callLink = `tel:${PHONES.call.tel}`;
