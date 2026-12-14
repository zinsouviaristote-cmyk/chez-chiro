import Image, { type StaticImageData } from "next/image";
import { GUESTS } from "@/lib/media";
import { Band, SectionHeader } from "./band";

function Row({ items, dir }: { items: { src: StaticImageData; alt: string }[]; dir: "a" | "b" }) {
  return (
    <div className="guests__row" data-centre-line="" data-rv="" style={{ "--i": dir === "a" ? 0 : 2 } as React.CSSProperties}>
      <ul className={`guests__track guests__track--${dir}`}>
        {items.map((g) => {
          const ratio = g.src.width / g.src.height;
          return (
            <li
              key={g.src.src}
              className="guests__tile frame"
              data-centre-item=""
              style={{ "--r": ratio.toFixed(4) } as React.CSSProperties}
            >
              <Image
                src={g.src}
                alt={g.alt}
                fill
                sizes={`(min-width: 1024px) ${Math.round(320 * ratio)}px, ${Math.round(200 * ratio)}px`}
                quality={60}
                className="frame__img object-cover"
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/**
 * « Ils sont passés chez Chiro » (orange): the opening day's guests, real
 * photos only. Two full-bleed rows drift sideways in opposite directions
 * with the scroll (Iced Drink's « vitrine » movement, rebuilt here: CSS view
 * timeline, Motion's scroll() where it is missing; static and swipeable
 * under reduced motion). A photo zooms under the pointer, or when it crosses
 * the middle of the screen on a phone.
 */
export function Guests() {
  return (
    <Band id="invites" ground="orange" prev="night" labelledBy="invites-title" className="guests" innerClassName="band-y">
      <div className="container-site">
        <SectionHeader
          id="invites-title"
          rise
          line1="Ils sont passés"
          line2="chez Chiro."
          lead="Le 4 décembre, jour de l'ouverture : les premiers clients à table, et devant les cadres TikTok, Facebook et Instagram de la salle."
        />
      </div>
      <div className="guests__rows sh-gap">
        <Row items={GUESTS.a} dir="a" />
        <Row items={GUESTS.b} dir="b" />
      </div>
    </Band>
  );
}
