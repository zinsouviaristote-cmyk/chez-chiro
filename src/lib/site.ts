// Real information only — every value below comes from the restaurant's own
// channels (site, TikTok, Facebook, posters) or its Google listing.
// Items marked "à confirmer" are listed in IMAGES.md / the V1 summary.

export const SITE_URL = "https://chez-chiro.vercel.app";

export const BRAND = {
  name: "Chez Chiro",
  legalName: "Restau Chez Chiro",
  fullName: "Restaurant Chez Chiro",
  rccm: "RB/ABC/21 B 4666",
};

export const PHONES = {
  // WhatsApp Business: the 8-digit wa.me format is the one that opens the
  // « Chez Chiro » Business profile today (checked 11 Dec 2026, BRIEF §5.3).
  // Displayed in the 10-digit format. À confirmer avec la propriétaire.
  whatsapp: {
    display: "+229 01 56 49 99 82",
    e164: "22956499982",
  },
  // Calls (TikTok bio: « Appel 60 40 83 24 »). À confirmer.
  call: {
    display: "+229 01 60 40 83 24",
    tel: "+2290160408324",
  },
  // La Manifestation poster: Partenariats / Accréditations.
  events: {
    display: "+229 01 97 25 96 23",
    e164: "2290197259623",
  },
};

export const EMAIL = "info@chezchiro.com";

// « Ouvert de 8h à 02h en semaine et jusqu'à 05h le week-end »
// (Facebook, 10 Dec 2026). Kitchen and delivery hours not published.
export const HOURS = {
  short: "8h – 2h, 5h le week-end",
  week: { days: "Du lundi au vendredi", open: "8h – 2h" },
  weekend: { days: "Samedi et dimanche", open: "8h – 5h" },
  delivery: "Livraison à Cotonou et Calavi",
};

export const LOCATION = {
  label: "Calavi Tankpè",
  // Their own wording (Facebook and TikTok captions, 8–10 Dec 2026).
  address: "Calavi Tankpè, après le bar Parana en allant vers l'école Bakhita",
  area: "Cotonou et Abomey-Calavi",
  // Pin of the Google listing « Restaurant chez chiro », moved to Tankpè
  // (plus code C8MP+H3). À confirmer.
  coords: [6.4339144, 2.3351678] as [number, number],
  // A click on the map opens Google Maps at these coordinates.
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=6.4339144%2C2.3351678",
  reviewsUrl: "https://www.google.com/maps/place/Restaurant+chez+chiro/@6.4339144,2.3351678,17z",
};

export const OPENED = {
  date: "4 décembre 2026",
  iso: "2026-12-04",
};

export const SOCIALS = {
  tiktok: {
    url: "https://www.tiktok.com/@restauchezchiro",
    handle: "@restauchezchiro",
    followers: 2_800_000,
    likes: 24_200_000,
  },
  facebook: {
    url: "https://www.facebook.com/restauchezchiro",
    // Public page header, 11 Dec 2026.
    followers: 573_000,
  },
  instagram: {
    url: "https://www.instagram.com/restauchezchiro/",
  },
  // Linked from the Facebook page intro ("Abonnez-vous à notre chaîne WhatsApp").
  whatsappChannel: {
    url: "https://whatsapp.com/channel/0029VbB2C6s9WtCA0JM5Pi1D",
  },
};

export const GOOGLE = {
  rating: 4.4,
  count: 58,
  distribution: { 5: 39, 4: 13, 3: 2, 2: 0, 1: 4 } as Record<number, number>,
};

export const EVENT = {
  name: "La Manifestation",
  tagline: "Du virtuel au réel",
  startISO: "2026-12-04",
  endISO: "2026-12-06",
};

// Delivery rates, rebuilt as text from the site's poster
// "Découvrez nos nouveaux tarifs de livraisons avec les temps estimés".
// Spellings normalised — à confirmer avec la propriétaire.
export type DeliveryZone = {
  zone: "A" | "B" | "C" | "D" | "E";
  /** Neighbourhoods as listed on the poster (zone A: the two cities). */
  areas: string[];
  /** Extra precision from the poster, shown with the zone. */
  note?: string;
  standard: { price: number; time: string };
  premium: { price: number; time: string };
};

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    zone: "A",
    areas: ["Cotonou", "Abomey-Calavi"],
    note: "Cotonou et Calavi, hors quartiers des zones B à E",
    standard: { price: 500, time: "45 à 90 min" },
    premium: { price: 1000, time: "30 à 50 min" },
  },
  {
    zone: "B",
    areas: ["Akassato", "Zoundja", "Togba", "Cococodji", "Bazounkpa", "Gbodjè", "Atrokpocodji"],
    standard: { price: 700, time: "55 à 115 min" },
    premium: { price: 1200, time: "45 à 65 min" },
  },
  {
    zone: "C",
    areas: ["Kansoukpa"],
    standard: { price: 800, time: "75 à 120 min" },
    premium: { price: 1300, time: "60 à 80 min" },
  },
  {
    zone: "D",
    areas: ["Adjagbo", "Ouèdo", "Hêvié", "Pahou", "Akpakpa", "Togbin"],
    standard: { price: 1000, time: "90 à 130 min" },
    premium: { price: 1500, time: "60 à 90 min" },
  },
  {
    zone: "E",
    areas: ["Glo", "Ekpè", "Djeffa"],
    standard: { price: 1500, time: "95 à 135 min" },
    premium: { price: 2000, time: "60 à 95 min" },
  },
];

// The poster's own spellings (and the short "Calavi"), so a search finds the
// neighbourhood whichever way it is typed.
export const AREA_ALIASES: Record<string, string[]> = {
  "Abomey-Calavi": ["Calavi"],
  Bazounkpa: ["Bazounpka"],
  Atrokpocodji: ["Atropkocodji"],
  Kansoukpa: ["Kansoupka"],
  Ouèdo: ["Ouedo"],
  Akpakpa: ["Apkapka"],
  Ekpè: ["Epkè"],
};

// Homepage sections, in page order (the header and the mobile panel follow it).
export const NAV = [
  { href: "/#histoire", label: "L'histoire" },
  { href: "/#lieu", label: "Le lieu" },
  { href: "/#cuisine", label: "La cuisine" },
  { href: "/#reserver", label: "Réserver" },
  { href: "/#ouverture", label: "L'ouverture" },
  { href: "/#infos", label: "Infos" },
];
