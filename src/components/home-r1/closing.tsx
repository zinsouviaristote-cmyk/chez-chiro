import Link from "next/link";
import { WhatsAppIcon } from "@/components/icons";
import { tableOrOrderLink } from "@/lib/whatsapp";
import { Arrow, Band, TwoTone } from "./band";

/**
 * The closing band (orange), just above the footer: one short line, the
 * WhatsApp button (near-black, white label) and « Voir la carte ».
 */
export function Closing() {
  return (
    <Band id="a-table" ground="orange" prev="light" labelledBy="a-table-title" innerClassName="band-y">
      <div className="container-site closing">
        <TwoTone id="a-table-title" rise line1="À table chez Chiro," line2="ou chez vous." className="closing__title" />
        <div className="closing__side" data-rv="">
          <p className="closing__lead">Une table à réserver ou un plat à se faire livrer : un message suffit.</p>
          <div className="closing__actions">
            <a href={tableOrOrderLink()} target="_blank" rel="noopener" className="pill pill-ink pill--icon-left">
              <WhatsAppIcon size={20} />
              Écrire sur WhatsApp
            </a>
            <Link href="/menu" className="pill pill-ghost-ink">
              Voir la carte
              <span className="pill__arrow">
                <Arrow />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </Band>
  );
}
