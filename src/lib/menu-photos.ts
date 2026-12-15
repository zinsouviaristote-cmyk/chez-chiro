// The signature row of /menu: the six dishes with a real, sharp photo of that
// exact dish (and its loop where the homepage has one). Each photo is used
// once on /menu; the lists stay text only. Sources and the photos removed in
// R3: IMAGES.md.
import type { StaticImageData } from "next/image";
import attieke from "@/assets/images/attieke-poisson-aloco.jpg";
import { CLIPS, PHOTOS } from "./media";

export type Signature = {
  id: string;
  /** The card's line under the name. */
  line: string;
  photo: StaticImageData;
  alt: string;
  clip?: string;
};

export const SIGNATURES: Signature[] = [
  {
    id: "gombo",
    line: "Avec télibo, agbéli ou akassa",
    photo: PHOTOS.gomboAkassa,
    alt: "Une assiette de sauce gombo avec akassa",
    clip: CLIPS.gombo,
  },
  {
    id: "igname-pilee",
    line: "Sauce tchayo, sauce graine ou sauce arachide",
    photo: PHOTOS.sauceIgname,
    alt: "Igname pilée servie avec sa sauce",
    clip: CLIPS.ignamePilee,
  },
  {
    id: "telibo-sauce-mouton",
    line: "Avec télibo ou akassa",
    photo: PHOTOS.sauceMouton,
    alt: "Sauce mouton et sa pâte, dans une assiette creuse",
  },
  {
    id: "riz-cassoulet",
    line: "Avec un braisé, du croupion de dinde ou un poisson",
    photo: PHOTOS.rizGras,
    alt: "Riz au gras aux petits pois, un bol de cassoulet et des ailerons braisés",
  },
  {
    id: "poulet-bicyclette",
    line: "Le poulet entier, braisé, sans accompagnement",
    photo: PHOTOS.pouletBicyclette,
    alt: "Un poulet bicyclette braisé entier, garni de tomates, d'oignons et de piment vert",
  },
  {
    id: "attieke",
    line: "Avec un braisé ou aloco poisson",
    photo: attieke,
    alt: "Attiéké avec aloco, poisson braisé et crudités",
  },
];
