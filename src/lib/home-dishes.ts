import type { StaticImageData } from "next/image";
import { CLIPS, PHOTOS } from "./media";

// Signature dishes of the homepage, with the online menu's prices
// (research/menu.json, chezchiro.com, checked 11 Dec 2026). A dish with
// several prices reads « à partir de » its lowest one.
export type HomeDish = {
  id: string;
  name: string;
  with: string;
  price: number;
  /** true: one price (« X FCFA »); false: « à partir de X FCFA ». */
  single: boolean;
  photo: StaticImageData;
  alt: string;
  clip?: string;
};

export const HOME_DISHES: HomeDish[] = [
  {
    id: "gombo",
    name: "Sauce gombo fretri gboman",
    with: "Avec télibo, agbéli ou akassa",
    price: 3000,
    single: false,
    photo: PHOTOS.gomboAkassa,
    alt: "Une assiette de sauce gombo avec akassa",
    clip: CLIPS.gombo,
  },
  {
    id: "igname",
    name: "Igname pilée",
    with: "Sauce tchayo, sauce graine ou sauce arachide",
    price: 3000,
    single: false,
    photo: PHOTOS.sauceIgname,
    alt: "Igname pilée servie avec sa sauce",
    clip: CLIPS.ignamePilee,
  },
  {
    id: "telibo",
    name: "Télibo avec sauce mouton",
    with: "Avec télibo ou akassa",
    price: 3000,
    single: false,
    photo: PHOTOS.sauceMouton,
    alt: "Sauce mouton et sa pâte, dans une assiette creuse",
  },
  {
    id: "riz",
    name: "Riz au gras",
    with: "Avec poulet bicyclette, lapin, mouton ou aileron braisé",
    price: 3000,
    single: false,
    photo: PHOTOS.rizGras,
    alt: "Riz au gras et ailerons braisés",
    clip: CLIPS.rizRouge,
  },
  {
    id: "poulet",
    name: "Poulet bicyclette braisé, complet",
    with: "Le poulet entier, braisé, sans accompagnement",
    price: 6000,
    single: true,
    photo: PHOTOS.pouletBicyclette,
    alt: "Un poulet bicyclette braisé entier, garni de tomates, d'oignons et de piment vert",
  },
];

/** Other dishes named on the last card (online menu). */
export const MORE_DISHES = [
  "Sauce gbota royal",
  "Wassa-wassa",
  "Attiéké",
  "Foutou banane",
  "Choukouya de mouton",
  "Chawarma du chef",
  "Jus naturels",
];
