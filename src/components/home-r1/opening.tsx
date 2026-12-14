import Image from "next/image";
import { PHOTOS, TT_POSTERS } from "@/lib/media";
import { Band, SectionHeader } from "./band";
import { TikTokTile } from "./tiktok-tile";

const PROGRAMME = [
  { day: "4 déc.", what: "La coupure du ruban, devant le restaurant" },
  { day: "5 déc.", what: "Le Grand Banquet Royal et le concert live, au deuxième étage" },
  { day: "6 déc.", what: "Dernier jour de la fête d'ouverture" },
];

const VIDEOS = [
  {
    id: "7715416773402660114",
    poster: TT_POSTERS.ttAerial,
    title: "L'ouverture vue du ciel",
    date: "4 déc. 2026",
    views: "129,6 K",
    alt: "Vue aérienne de la façade, du tapis rouge et de la foule le soir de l'ouverture",
  },
  {
    id: "7715373014048574738",
    poster: TT_POSTERS.ttDecor,
    title: "Le décor dévoilé",
    date: "4 déc. 2026",
    views: "72,6 K",
    alt: "La terrasse du restaurant le jour de l'ouverture",
  },
  {
    id: "7715922524663500050",
    poster: TT_POSTERS.ttConcert,
    title: "Le concert du banquet",
    date: "5 déc. 2026",
    views: "78,4 K",
    alt: "Un artiste en costume blanc sur scène, le soir du banquet",
  },
];

/** L'ouverture (night): La Manifestation, 4–6 Dec 2026, in the past tense, with their closing line. */
export function Opening() {
  return (
    <Band id="ouverture" ground="night" prev="light" labelledBy="ouverture-title">
      <div className="container-site band-y">
        <SectionHeader
          id="ouverture-title"
          line1="La Manifestation est terminée,"
          line2="mais notre belle aventure ne fait que commencer."
          lead="Du 4 au 6 décembre 2026, trois jours pour passer du virtuel au réel : le ruban, le banquet, le concert."
        />
        <div className="opening sh-gap">
          <figure className="opening__photo frame" data-rv="">
            <Image
              src={PHOTOS.ouvertureRuban}
              alt="La coupure du ruban devant le restaurant, le 4 décembre 2026"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              quality={60}
              className="frame__img object-cover object-[50%_40%]"
            />
          </figure>
          <div className="opening__side">
            <ol className="opening__programme" data-rv-group="">
              {PROGRAMME.map((p) => (
                <li key={p.day}>
                  <span className="mono text-orange">{p.day}</span>
                  <span>{p.what}</span>
                </li>
              ))}
            </ol>
            <div className="opening__videos no-scrollbar" data-centre-row="">
              {VIDEOS.map((v) => (
                <TikTokTile key={v.id} {...v} sizes="(min-width: 1024px) 220px, 62vw" />
              ))}
            </div>
          </div>
        </div>
        <div className="opening__strip no-scrollbar" data-centre-row="">
          <figure className="frame opening__strip-wide">
            <Image src={PHOTOS.ouvertureArche} alt="L'entrée décorée de ballons et la bannière « Grande ouverture »" fill sizes="(min-width: 1024px) 50vw, 80vw" quality={60} className="frame__img object-cover" />
          </figure>
          <figure className="frame">
            <Image src={PHOTOS.ouvertureAerienne} alt="La façade, le tapis rouge et les invités vus d'en haut, la nuit" fill sizes="(min-width: 1024px) 22vw, 60vw" quality={60} className="frame__img object-cover" />
          </figure>
          <figure className="frame">
            <Image src={PHOTOS.ouvertureBanquet} alt="Une table dressée pour le Grand Banquet Royal" fill sizes="(min-width: 1024px) 22vw, 60vw" quality={60} className="frame__img object-cover" />
          </figure>
        </div>
      </div>
    </Band>
  );
}
