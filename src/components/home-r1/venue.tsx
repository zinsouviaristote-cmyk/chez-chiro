import { CLIPS, POSTERS } from "@/lib/media";
import { Band, SectionHeader } from "./band";
import { LoopVideo } from "./loop-video";

// Their words for each level (Facebook caption), and a loop of each level.
const LEVELS = [
  {
    n: "01",
    name: "Le rez-de-chaussée",
    line: "« Au rez-de-chaussée, ça bouge ! »",
    clip: CLIPS.salleRdc,
    poster: POSTERS.salleRdc,
    alt: "La grande salle du rez-de-chaussée : fauteuils en velours orange, tables en marbre noir, arches de fleurs",
  },
  {
    n: "02",
    name: "L'étage",
    line: "« À l'étage, on profite d'une ambiance cosy et tranquille. »",
    clip: CLIPS.etageNuit,
    poster: POSTERS.etageNuit,
    alt: "L'étage éclairé, vu de l'extérieur la nuit",
  },
  {
    n: "03",
    name: "Le rooftop",
    line: "« Et sur le rooftop, la musique prend une autre dimension ! »",
    clip: CLIPS.rooftopSoir,
    poster: POSTERS.rooftopSoir,
    alt: "Le rooftop au crépuscule, les tables dressées aux chandelles pour le Banquet royal, les toits de Calavi derrière",
    note: "Le soir du Banquet royal, 5 déc.",
  },
];

const SIZES = "(min-width: 1024px) 400px, (min-width: 640px) 45vw, 80vw";

/**
 * Le lieu (night): « Trois niveaux », side by side from 1024px (tall media,
 * an orange level number, the name, their words), a snap row on phones.
 * One effect: on hover (pointer), or when the card crosses the middle of the
 * screen (touch), its media zooms slightly and its loop plays.
 */
export function Venue() {
  return (
    <Band id="lieu" ground="night" prev="light" labelledBy="lieu-title">
      <div className="container-site band-y">
        <SectionHeader
          id="lieu-title"
          rise
          line1="Trois niveaux,"
          line2="trois ambiances."
          lead="Du rez-de-chaussée au rooftop, chaque niveau a son ambiance. Leurs mots, niveau par niveau."
        />
        <ol className="levels no-scrollbar sh-gap" data-centre-line="">
          {LEVELS.map((l, i) => (
            <li key={l.n} className="level" data-loop-host="" data-centre-item="">
              <div className="level__media frame" data-unveil="" style={{ "--i": i } as React.CSSProperties}>
                <LoopVideo src={l.clip} poster={l.poster} alt={l.alt} sizes={SIZES} mode="hover" className="absolute inset-0" />
                {l.note && <span className="level__note mono">{l.note}</span>}
              </div>
              <div className="level__text" data-rv="" style={{ "--i": i + 1 } as React.CSSProperties}>
                <span className="level__n" aria-hidden>
                  {l.n}
                </span>
                <h3 className="h3">{l.name}</h3>
                <p className="level__line">{l.line}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Band>
  );
}
