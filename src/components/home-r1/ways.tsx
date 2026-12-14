import Image from "next/image";
import { PHOTOS } from "@/lib/media";
import { Band, SectionHeader } from "./band";
import { WaysPanel } from "./ways-panel";

/** Réserver (white): three ways to enjoy it, in one Circle-style panel beside a photo of the room. */
export function Ways() {
  return (
    <Band id="reserver" ground="light" prev="night" labelledBy="reserver-title">
      <div className="container-site band-y">
        <SectionHeader
          id="reserver-title"
          line1="Sur place, à emporter"
          line2="ou livré chez vous."
          lead="Réservez une table, passez prendre votre commande ou faites-vous livrer : tout se fait en un message WhatsApp."
        />
        <div className="ways sh-gap">
          <div className="ways__panel" data-rv="">
            <WaysPanel />
          </div>
          <figure className="ways__photo frame" data-rv="">
            <Image
              src={PHOTOS.plateauJus}
              alt="Au bar du restaurant, un plateau de jus frais « Le goût de la réussite » prêt à être servi"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              quality={60}
              className="frame__img object-cover object-[50%_45%]"
            />
          </figure>
        </div>
      </div>
    </Band>
  );
}
