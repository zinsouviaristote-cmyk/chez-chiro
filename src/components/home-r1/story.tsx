import Image from "next/image";
import { PHOTOS } from "@/lib/media";
import { Band, SectionHeader } from "./band";

/** L'histoire (white): from the online restaurant to the room in Tankpè. */
export function Story() {
  return (
    <Band id="histoire" ground="light" prev="night" labelledBy="histoire-title">
      <div className="container-site band-y">
        <SectionHeader
          id="histoire-title"
          line1="Des années de livraison."
          line2="Et maintenant, une table."
          lead="Chez Chiro est né en ligne : une cuisine béninoise commandée sur WhatsApp et livrée à Cotonou et Calavi, pendant près de dix ans."
        />
        <div className="story sh-gap">
          <div className="story__text" data-rv-group="">
            <blockquote className="story__quote">
              <p>
                « Pendant des années, on vous a livré nos plats sans avoir le plaisir de vous voir les savourer. »
              </p>
              <footer className="mono mt-4 text-muted">Chez Chiro, décembre 2026</footer>
            </blockquote>
            <p className="text-[1.0625rem] leading-relaxed text-muted">
              Le 4 décembre 2026, le restaurant a ouvert ses portes à Calavi Tankpè, après le bar Parana. Trois niveaux,
              la même cuisine au feu de bois, et la livraison qui continue.
            </p>
            <dl className="story__facts">
              <div>
                <dt className="mono text-muted">Ouvert le</dt>
                <dd>4 déc. 2026</dd>
              </div>
              <div>
                <dt className="mono text-muted">Niveaux</dt>
                <dd>3</dd>
              </div>
              <div>
                <dt className="mono text-muted">Livraison</dt>
                <dd>Cotonou et Calavi</dd>
              </div>
            </dl>
          </div>
          <figure className="story__photo frame" data-rv="">
            <Image
              src={PHOTOS.neonChezChiro}
              alt="Le néon « Chez Chiro » sur le mur de fleurs de la salle"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              quality={75}
              className="frame__img object-cover object-[68%_50%]"
            />
          </figure>
        </div>
      </div>
    </Band>
  );
}
