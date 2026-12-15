import { WhatsAppIcon } from "../icons";
import { Band, TwoTone } from "../home-r1/band";
import { adviceLink } from "@/lib/whatsapp";

/** The orange closing band of /menu: help to choose, one WhatsApp message away. */
export function MenuClosing() {
  return (
    <Band id="conseil" ground="orange" prev="light" labelledBy="conseil-title" innerClassName="band-y">
      <div className="container-site closing">
        <TwoTone id="conseil-title" rise line1="Besoin d'un conseil" line2="pour choisir ?" className="closing__title" />
        <div className="closing__side" data-rv="">
          <p className="closing__lead">Dites-nous ce qui vous fait envie, pour combien de personnes : l&apos;équipe vous répond sur WhatsApp.</p>
          <div className="closing__actions">
            <a href={adviceLink()} target="_blank" rel="noopener" className="pill pill-ink pill--icon-left">
              <WhatsAppIcon size={20} />
              Demander conseil
            </a>
          </div>
        </div>
      </div>
    </Band>
  );
}
