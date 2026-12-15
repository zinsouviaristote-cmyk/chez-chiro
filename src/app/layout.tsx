import type { Metadata, Viewport } from "next";
import { Azeret_Mono, Instrument_Sans } from "next/font/google";
import "./globals.css";
import "./r2-components.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd } from "@/components/json-ld";
import { IconSprite } from "@/components/icons";
import { RevealObserver } from "@/components/motion/reveal-observer";
import { ScrollTop } from "@/components/scroll-top";
import { BRAND, EMAIL, LOCATION, PHONES, SITE_URL, SOCIALS } from "@/lib/site";

// Instrument Sans (OFL), one variable file on the wght axis (400–700), for
// every text. Azeret Mono 500 for facts only (hours, levels, dates).
// reference-design.md §1.
const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});
const azeret = Azeret_Mono({
  subsets: ["latin"],
  weight: "500",
  variable: "--font-azeret",
  display: "swap",
  preload: false,
});

const title = "Chez Chiro · Restaurant béninois à Calavi Tankpè, livraison à Cotonou";
const description =
  "Du virtuel au réel : la cuisine béninoise de Chez Chiro se savoure maintenant sur place à Calavi Tankpè, sur trois niveaux, de 8h à 2h (5h le week-end). Réservation et commande sur WhatsApp, livraison à Cotonou et Calavi.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s · Chez Chiro" },
  description,
  applicationName: BRAND.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    siteName: BRAND.fullName,
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
  formatDetection: { telephone: false },
  // Demo until the owner signs: see research/BRIEF.md §11 (launch checklist).
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#101211",
  width: "device-width",
  initialScale: 1,
};

const restaurantLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": `${SITE_URL}/#restaurant`,
  name: BRAND.fullName,
  alternateName: [BRAND.name, BRAND.legalName],
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  image: `${SITE_URL}/opengraph-image.jpg`,
  description,
  telephone: PHONES.call.tel,
  email: EMAIL,
  servesCuisine: ["Béninoise", "Africaine de l'Ouest"],
  priceRange: "500 – 12 000 FCFA",
  currenciesAccepted: "XOF",
  hasMenu: `${SITE_URL}/menu`,
  hasMap: LOCATION.mapsUrl,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Après le bar Parana, en allant vers l'école Bakhita",
    addressLocality: "Tankpè, Abomey-Calavi",
    addressCountry: "BJ",
  },
  geo: { "@type": "GeoCoordinates", latitude: LOCATION.coords[0], longitude: LOCATION.coords[1] },
  areaServed: ["Cotonou", "Abomey-Calavi"],
  // « Ouvert de 8h à 02h en semaine et jusqu'à 05h le week-end » (Facebook, 10 Dec 2026).
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "02:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "08:00",
      closes: "05:00",
    },
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "Réservations et commandes (WhatsApp)",
      telephone: PHONES.whatsapp.display.replace(/\s/g, ""),
      availableLanguage: "fr",
    },
    {
      "@type": "ContactPoint",
      contactType: "Appels",
      telephone: PHONES.call.tel,
      availableLanguage: "fr",
    },
  ],
  sameAs: [SOCIALS.tiktok.url, SOCIALS.facebook.url, SOCIALS.instagram.url, SOCIALS.whatsappChannel.url],
  acceptsReservations: true,
};

/*
  Runs before the first paint:
  - data-motion: "off" under reduced motion (everything static and visible);
  - data-scrub: "css" where scroll timelines exist, "js" where Motion's
    scroll() takes over (fetched after the first paint), "off" otherwise;
  - data-save: Save-Data → loops stay on their posters;
  - data-header: "clear" when the homepage opens on its hero (transparent
    header over the video), "solid" (anthracite) everywhere else.
*/
const prePaint = `(function(){try{var d=document.documentElement,m=matchMedia("(prefers-reduced-motion: reduce)").matches,c=navigator.connection;d.dataset.motion=m?"off":"on";d.dataset.scrub=m?"off":(window.CSS&&CSS.supports("animation-timeline: view()")?"css":"js");if(c&&c.saveData)d.dataset.save="1";d.dataset.header=(location.pathname==="/"&&!location.hash&&scrollY<innerHeight*.8)?"clear":"solid";}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${instrument.variable} ${azeret.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: prePaint }} />
      </head>
      <body className="min-h-dvh">
        <IconSprite />
        <noscript>
          <style>{`[data-reveal],[data-group]>*,[data-item]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-anthracite focus:px-5 focus:py-3 focus:text-white"
        >
          Aller au contenu
        </a>
        <SiteHeader />
        <main id="contenu">{children}</main>
        <SiteFooter />
        <RevealObserver />
        <ScrollTop />
        <JsonLd data={restaurantLd} />
      </body>
    </html>
  );
}
