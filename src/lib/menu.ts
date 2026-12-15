// The online menu of Chez Chiro (research/menu.json, chezchiro.com read on
// 11 Dec 2026), every item once. Two combined items of the site (« Jus
// d'ananas, Bissap, gingembre ou tamarin » and « Yaourt ou Dèguè mil ou Dèguè
// couscous ») are listed product by product, next to the site's own juice and
// dessert items, so each product reads once (research/BRIEF.md §9.2).
//
// Prices: the site gives several prices per dish without naming them. They
// are shown as « formats » (« plat à 3 000 FCFA »), the lowest one on the row
// as « à partir de X FCFA »; each price appears where the customer chooses
// it. A dish with one price reads « X FCFA ». Never « dès ».
//
// Ids of the October menu are kept, so an order stored before R3 survives.

/** One choice inside an option group. `min`: the site's « à partir de » for that choice. */
export type Choice = { label: string; min?: number };

export type OptionGroup = {
  id: string;
  /** Shown above the choices (« Avec », « La sauce »). */
  label: string;
  /** How it reads in the WhatsApp message: « avec akassa », « sauce graine ». */
  prefix: string;
  choices: Choice[];
  /** Optional groups can be left empty. */
  optional?: boolean;
  hint?: string;
};

export type Dish = {
  id: string;
  name: string;
  /** Second part of the site's name, set smaller (« la tête de mouton »). */
  aside?: string;
  description?: string;
  /** Every price of the site, lowest first. One price: a single price. */
  prices: number[];
  /** The site prints « .. » inside the list: a price is missing (BRIEF §9.2). */
  gap?: boolean;
  options?: OptionGroup[];
};

export type Category = {
  id: string;
  title: string;
  /** The two-tone heading: line 1 full colour, line 2 muted. */
  title1: string;
  title2: string;
  /** Tab label in the sticky bar (short on every screen: three in view at 360px). */
  short: string;
  lead: string;
  dishes: Dish[];
  /** Drinks and douceurs: a compact list. */
  compact?: boolean;
};

const BRAISES = ["Poulet bicyclette braisé", "Lapin braisé", "Mouton braisé", "Aileron braisé"];

const avec = (labels: string[], extra: Choice[] = []): OptionGroup => ({
  id: "avec",
  label: "Avec",
  prefix: "avec",
  choices: [...labels.map((label) => ({ label })), ...extra],
});

// « y compris perdrix fromage ou lapin de brousse fromage ou agouti fromage.
// NB : les plats avec lapin de brousse fromage, perdrix fromage sont à partir
// de 5000F et agouti fromage 7000F » (igname pilée, foutou banane).
const GIBIER: OptionGroup = {
  id: "gibier",
  label: "Avec du gibier",
  prefix: "avec",
  optional: true,
  hint: "Facultatif",
  choices: [
    { label: "Perdrix fromage", min: 5000 },
    { label: "Lapin de brousse fromage", min: 5000 },
    { label: "Agouti fromage", min: 7000 },
  ],
};

const SAUCES_PATE: OptionGroup = {
  id: "sauce",
  label: "La sauce",
  prefix: "",
  choices: [{ label: "Sauce tchayo" }, { label: "Sauce graine" }, { label: "Sauce arachide" }],
};

export const CATEGORIES: Category[] = [
  {
    id: "sauces",
    title: "Sauces et pâtes",
    title1: "Sauces",
    title2: "et pâtes.",
    short: "Sauces",
    lead: "Les sauces béninoises avec leur pâte : télibo, akassa, agbéli, piron ou igname pilée.",
    dishes: [
      {
        id: "gbota-royal",
        name: "Sauce gbota royal",
        aside: "la tête de mouton",
        description: "Avec akassa ou piron.",
        prices: [5000, 9000],
        options: [avec(["Akassa", "Piron"])],
      },
      {
        id: "gombo",
        name: "Sauce gombo fretri gboman",
        description: "Avec télibo, agbéli ou akassa.",
        prices: [3000, 3500, 4500, 5000, 6000],
        options: [avec(["Télibo", "Agbéli", "Akassa"])],
      },
      {
        id: "assrokouin",
        name: "Sauce assrokouin bien garnie",
        description: "Avec télibo ou agbéli.",
        prices: [3000, 3500, 4000, 5000, 6000],
        options: [avec(["Télibo", "Agbéli"])],
      },
      {
        id: "telibo-sauce-mouton",
        name: "Télibo avec sauce mouton",
        description: "Avec télibo ou akassa.",
        prices: [3000, 3500, 4000, 5000, 6000],
        options: [avec(["Télibo", "Akassa"])],
      },
      {
        id: "sauce-mouton",
        name: "Sauce mouton",
        description: "Avec télibo, riz blanc ou agbéli.",
        prices: [3000, 3500, 4000, 5000, 6000],
        options: [avec(["Télibo", "Riz blanc", "Agbéli"])],
      },
      {
        id: "telibo",
        name: "Télibo",
        description: "Avec sauce graine ou sauce arachide.",
        prices: [3000, 3500, 5000, 6000],
        gap: true,
        options: [
          {
            id: "sauce",
            label: "La sauce",
            prefix: "",
            choices: [{ label: "Sauce graine" }, { label: "Sauce arachide" }],
          },
        ],
      },
      {
        id: "igname-pilee",
        name: "Igname pilée",
        description: "Sauce tchayo, graine ou arachide ; perdrix, lapin de brousse ou agouti fromage en option.",
        prices: [3000, 3500, 6000],
        gap: true,
        options: [SAUCES_PATE, GIBIER],
      },
      {
        id: "foutou-banane",
        name: "Foutou banane",
        description: "Sauce tchayo, graine ou arachide ; perdrix, lapin de brousse ou agouti fromage en option.",
        prices: [3000, 3500, 5000, 6000],
        gap: true,
        options: [SAUCES_PATE, GIBIER],
      },
    ],
  },
  {
    id: "riz",
    title: "Riz et attiéké",
    title1: "Riz",
    title2: "et attiéké.",
    short: "Riz",
    lead: "Riz au gras, attiéké et wassa-wassa, avec un braisé ou un poisson au choix.",
    dishes: [
      {
        id: "riz-au-gras",
        name: "Riz au gras",
        description: "Avec poulet bicyclette, lapin, mouton ou aileron braisé, ou poisson (silivi ou tilapia).",
        prices: [3000, 3500, 4000, 6000],
        gap: true,
        options: [avec(BRAISES, [{ label: "Poisson silivi" }, { label: "Poisson tilapia", min: 3500 }])],
      },
      {
        id: "riz-cassoulet",
        name: "Riz gras avec cassoulet",
        description: "Avec poulet bicyclette, lapin, mouton ou aileron braisé, croupion de dinde ou poisson.",
        prices: [4500, 5000, 6000, 7000, 8000],
        // The site's NB « tilapia à partir de 3500 » is below the dish's
        // lowest price: left out until confirmed (BRIEF §9.2).
        options: [avec([...BRAISES, "Croupion de dinde", "Poisson"])],
      },
      {
        id: "entree-resistant",
        name: "Entrée + résistant",
        aside: "hors-d'œuvre + riz au gras",
        description: "Avec mouton, lapin, aileron, poisson ou poulet bicyclette braisé.",
        prices: [4500, 5000, 6000, 7000, 8000],
        options: [avec(["Mouton", "Lapin", "Aileron", "Poisson", "Poulet bicyclette braisé"])],
      },
      {
        id: "attieke",
        name: "Attiéké",
        description: "Avec un braisé, du croupion de dinde ou aloco poisson (silivi ou tilapia).",
        prices: [3000, 3500, 4000, 5000, 6000],
        options: [
          avec(BRAISES, [
            { label: "Aloco poisson silivi", min: 3000 },
            { label: "Aloco poisson tilapia", min: 4000 },
            { label: "Croupion de dinde" },
          ]),
        ],
      },
      {
        id: "wassa-wassa",
        name: "Wassa-wassa",
        description: "Avec un braisé, du croupion de dinde ou un poisson (silivi ou tilapia).",
        prices: [3000, 3500, 4000, 5000, 6000],
        options: [
          avec(BRAISES, [{ label: "Poisson silivi" }, { label: "Poisson tilapia", min: 3500 }, { label: "Croupion de dinde" }]),
        ],
      },
    ],
  },
  {
    id: "braises",
    title: "Braisés et frites",
    title1: "Braisés",
    title2: "et frites.",
    short: "Braisés",
    lead: "Le poulet bicyclette entier, le choukouya de mouton et les frites avec aloco.",
    dishes: [
      {
        id: "poulet-bicyclette",
        name: "Poulet bicyclette braisé, complet",
        description: "Le poulet entier, braisé, sans accompagnement.",
        prices: [6000],
      },
      {
        id: "choukouya",
        name: "Choukouya de mouton",
        description: "Avec frites aloco, akassa, piron, attiéké ou riz.",
        prices: [3000, 3500, 4000, 5000, 6000],
        options: [avec(["Frites aloco", "Akassa", "Piron", "Attiéké", "Riz"])],
      },
      {
        id: "frites-aloco",
        name: "Frites avec aloco",
        description: "Avec un braisé, du croupion de dinde ou un poisson (silivi ou tilapia).",
        prices: [3000, 3500, 4000, 5000, 6000],
        options: [
          avec(BRAISES, [{ label: "Poisson silivi" }, { label: "Poisson tilapia", min: 4000 }, { label: "Croupion de dinde" }]),
        ],
      },
      {
        id: "portion-frites",
        name: "Portion de frites, d'aloco ou de riz",
        prices: [1000],
        options: [
          {
            id: "portion",
            label: "La portion",
            prefix: "",
            choices: [{ label: "Frites" }, { label: "Aloco" }, { label: "Riz" }],
          },
        ],
      },
    ],
  },
  {
    id: "chawarmas",
    title: "Chawarmas et cassoulet",
    title1: "Chawarmas",
    title2: "et cassoulet.",
    short: "Chawarmas",
    lead: "Au bœuf, avec ou sans fromage fondant, et le cassoulet avec pain ou gari.",
    dishes: [
      {
        id: "chawarma-chef",
        name: "Chawarma du chef",
        description: "Viande de bœuf et fromage fondant.",
        prices: [3500, 4000, 5000, 6000],
      },
      {
        id: "chawarma-standard",
        name: "Chawarma standard",
        description: "Avec viande de bœuf.",
        prices: [2000, 2500, 3000, 4000],
      },
      {
        id: "cassoulet",
        name: "Cassoulet avec pain ou gari",
        description: "Petits morceaux de viande de bœuf et saucisses.",
        prices: [3000, 3500, 5000, 6000],
        gap: true,
        options: [avec(["Pain", "Gari"])],
      },
    ],
  },
  {
    id: "packs",
    title: "Les packs",
    title1: "Les packs,",
    title2: "un repas complet.",
    short: "Packs",
    lead: "Plusieurs plats et un sac cadeau, à un seul prix.",
    dishes: [
      {
        id: "pack-banger",
        name: "Pack Banger",
        description:
          "Riz, hors-d'œuvre ou frites, poulet ou lapin braisé, wassa-wassa avec deux ailerons, un chawarma, un jus de fruits naturel, un yaourt ou un dèguè et un sac cadeau.",
        prices: [12000],
        options: [
          {
            id: "entree",
            label: "Hors-d'œuvre ou frites",
            prefix: "",
            choices: [{ label: "Hors-d'œuvre" }, { label: "Frites" }],
          },
          {
            id: "braise",
            label: "Le braisé",
            prefix: "",
            choices: [{ label: "Poulet braisé" }, { label: "Lapin braisé" }],
          },
          {
            id: "douceur",
            label: "La douceur",
            prefix: "",
            choices: [{ label: "Yaourt" }, { label: "Dèguè" }],
          },
        ],
      },
      {
        id: "special-pack",
        name: "Spécial Pack",
        description:
          "Une igname pilée (sauce arachide, sauce graine ou sauce tchiao mouton fromage), un riz aloco (aileron, poulet bicyclette, lapin ou mouton), un chawarma croustillant, un ananas et un sac cadeau.",
        prices: [10000],
        options: [
          {
            id: "sauce",
            label: "La sauce de l'igname pilée",
            prefix: "igname pilée",
            choices: [{ label: "Sauce arachide" }, { label: "Sauce graine" }, { label: "Sauce tchiao mouton fromage" }],
          },
          {
            id: "riz",
            label: "Le riz aloco",
            prefix: "riz aloco",
            choices: [{ label: "Aileron" }, { label: "Poulet bicyclette" }, { label: "Lapin" }, { label: "Mouton" }],
          },
        ],
      },
    ],
  },
  {
    id: "douceurs",
    title: "Douceurs et jus",
    title1: "Douceurs",
    title2: "et jus naturels.",
    short: "Douceurs",
    lead: "La bouillie de tapioriz, le yaourt, le dèguè et les jus naturels.",
    compact: true,
    dishes: [
      {
        id: "tapioriz",
        name: "Tapioriz au lait",
        aside: "bouillie",
        description: "Avec arachide.",
        prices: [1500, 2000, 2500, 3000, 5000],
      },
      { id: "yaourt", name: "Yaourt", description: "33 cl", prices: [600] },
      { id: "degue-couscous", name: "Dèguè couscous", description: "33 cl", prices: [600] },
      { id: "degue-mil", name: "Dèguè mil", prices: [600] },
      { id: "jus-bissap", name: "Jus de bissap", description: "Naturel, 0,5 L", prices: [500] },
      { id: "jus-gingembre", name: "Jus de gingembre", description: "Naturel, 0,5 L", prices: [500] },
      { id: "jus-tamarin", name: "Jus de tamarin", description: "Naturel, 0,5 L", prices: [500] },
      { id: "jus-ananas", name: "Jus d'ananas", description: "Naturel", prices: [500] },
    ],
  },
];

export const ALL_DISHES: Dish[] = CATEGORIES.flatMap((c) => c.dishes);
const BY_ID = new Map(ALL_DISHES.map((d) => [d.id, d]));
const CATEGORY_OF = new Map(CATEGORIES.flatMap((c) => c.dishes.map((d) => [d.id, c] as const)));

export const dishById = (id: string) => BY_ID.get(id);
export const categoryOf = (id: string) => CATEGORY_OF.get(id);

export const lowestPrice = (dish: Dish) => dish.prices[0];
export const isSingle = (dish: Dish) => dish.prices.length === 1;
/** The dish needs the chooser: several prices or options to pick. */
export const needsChooser = (dish: Dish) => !isSingle(dish) || !!dish.options?.length;

/** The row's anchor (#plat-gombo). */
export const dishAnchor = (id: string) => `plat-${id}`;

/**
 * The prices left for a choice with its own « à partir de » (tilapia, gibier):
 * that amount, then every higher price of the dish.
 */
export function pricesFor(dish: Dish, min = 0) {
  if (!min) return dish.prices;
  return [min, ...dish.prices.filter((p) => p > min)];
}

/** « Sauce gbota royal (la tête de mouton) », as written in the order. */
export const fullName = (dish: Dish) => (dish.aside ? `${dish.name} (${dish.aside})` : dish.name);
