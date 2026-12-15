import type { Metadata } from "next";
import "./menu.css";
import { CATEGORIES, fullName } from "@/lib/menu";
import { SITE_URL } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { HomeMotion } from "@/components/home-r1/home-motion";
import { Chooser } from "@/components/menu/chooser";
import { MenuBar } from "@/components/menu/menu-bar";
import { MenuClosing } from "@/components/menu/menu-closing";
import { MenuList } from "@/components/menu/menu-list";
import { MenuTop } from "@/components/menu/menu-top";
import { OrderPanel } from "@/components/menu/order-panel";
import { Signatures } from "@/components/menu/signatures";
import { WhileBrowsing } from "@/components/menu/while-browsing";

export const metadata: Metadata = {
  title: "La carte et les prix · Sauce gombo, igname pilée, poulet braisé",
  description:
    "La carte en ligne de Chez Chiro avec les prix en FCFA : sauces et pâtes, riz au gras, attiéké, wassa-wassa, poulet bicyclette braisé, chawarmas, packs, jus naturels. Composez votre commande et envoyez-la sur WhatsApp : sur place à Calavi Tankpè, à emporter ou en livraison.",
  alternates: { canonical: "/menu" },
  openGraph: { url: "/menu" },
};

const menuLd = {
  "@context": "https://schema.org",
  "@type": "Menu",
  name: "La carte de Chez Chiro",
  url: `${SITE_URL}/menu`,
  inLanguage: "fr",
  hasMenuSection: CATEGORIES.map((c) => ({
    "@type": "MenuSection",
    name: c.title,
    hasMenuItem: c.dishes.map((d) => ({
      "@type": "MenuItem",
      name: fullName(d),
      ...(d.description ? { description: d.description } : {}),
      offers:
        d.prices.length === 1
          ? { "@type": "Offer", price: d.prices[0], priceCurrency: "XOF" }
          : {
              "@type": "AggregateOffer",
              lowPrice: d.prices[0],
              highPrice: d.prices[d.prices.length - 1],
              priceCurrency: "XOF",
            },
    })),
  })),
};

/**
 * /menu, R3: a short dark band (title, what the prices are, the three ways,
 * the hours, the search), the sticky category bar, the signature row, every
 * category as a ruled list, the orange closing band. The chooser and the
 * order panel open over it.
 */
export default function MenuPage() {
  return (
    <>
      <MenuTop />
      <div className="mbody">
        <MenuBar />
        <WhileBrowsing>
          <Signatures />
        </WhileBrowsing>
        <MenuList />
      </div>
      <MenuClosing />
      <Chooser />
      <OrderPanel />
      <HomeMotion />
      <JsonLd data={menuLd} />
    </>
  );
}
