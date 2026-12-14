import Image from "next/image";
import { PHOTOS } from "@/lib/media";
import { Band, SectionHeader } from "./band";

const ROWS = [
  [
    { img: PHOTOS.neonHarmonie, alt: "Le néon « L'harmonie du goût » sur un mur de fleurs", w: "wide", pos: "50% 50%" },
    { img: PHOTOS.suspensionDoree, alt: "Une suspension dorée allumée au plafond de la salle", w: "tall", pos: "50% 40%" },
    { img: PHOTOS.goodVibes, alt: "Le néon « Good vibes only » sur le mur végétal de l'entrée", w: "mid", pos: "50% 50%" },
    { img: PHOTOS.terrasseNuit, alt: "La terrasse sous la pergola, éclairée le soir", w: "tall", pos: "50% 50%" },
  ],
  [
    { img: PHOTOS.barEtageres, alt: "Le bar et ses étagères éclairées", w: "mid", pos: "50% 50%" },
    { img: PHOTOS.neonBonAppetit, alt: "Le néon « bon appétit » sur l'arche de fleurs", w: "tall", pos: "50% 45%" },
    { img: PHOTOS.terrasseJour, alt: "La terrasse de jour : fauteuils, palmiers et pergola", w: "wide", pos: "50% 55%" },
    { img: PHOTOS.table12, alt: "Une table en marbre noir et ses fauteuils en velours orange", w: "mid", pos: "50% 50%" },
  ],
] as const;

/**
 * La galerie (night): a borderless two-row showcase (Morphic). « Les
 * lumières s'allument »: the tiles start under a dimmer that lifts tile by
 * tile in reading order as the section crosses the screen (scroll-linked
 * --lit; lit without scroll timelines or motion). On phones, two sideways
 * rows.
 */
export function Gallery() {
  let k = 0;
  return (
    <Band id="galerie" ground="night" prev="light" labelledBy="galerie-title" className="gallery">
      <div className="container-site band-y">
        <SectionHeader
          id="galerie-title"
          line1="Néons, fleurs"
          line2="et velours orange."
          lead="La salle, le bar et la terrasse du restaurant de Calavi Tankpè."
        />
      </div>
      <div className="gallery__rows">
        {ROWS.map((row, r) => (
          <div key={r} className="gallery__row no-scrollbar" data-centre-row="">
            {row.map((t) => {
              const i = k++;
              return (
                <figure key={i} className={`gallery__tile gallery__tile--${t.w} frame`} style={{ "--t": i } as React.CSSProperties}>
                  <Image
                    src={t.img}
                    alt={t.alt}
                    fill
                    sizes="(min-width: 1024px) 34vw, 70vw"
                    quality={60}
                    className="frame__img object-cover"
                    style={{ objectPosition: t.pos }}
                  />
                  <span className="gallery__dim" aria-hidden />
                </figure>
              );
            })}
          </div>
        ))}
      </div>
      <div className="h-16 lg:h-24" aria-hidden />
    </Band>
  );
}
