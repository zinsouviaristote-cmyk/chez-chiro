import { HOURS, LOCATION } from "@/lib/site";
import { BowlIcon, MapPinIcon, TruckIcon } from "../icons";
import { MenuSearchField } from "./menu-search-field";

/**
 * The short dark band under the header: « La carte », what these prices are,
 * the three ways to get the food, the hours, the search.
 */
export function MenuTop() {
  return (
    <section aria-labelledby="carte-title" className="mtop night">
      <div className="container-site mtop__in">
        <div className="mtop__head">
          <h1 id="carte-title" className="mtop__title">
            <span>La carte</span>
          </h1>
          <p className="mtop__lead">Les prix de la carte en ligne. La carte complète vous attend aussi au restaurant.</p>
        </div>
        <MenuSearchField />
        <div className="mtop__facts">
          <ul className="mtop__ways" aria-label="Comment en profiter">
            <li>
              <MapPinIcon size={18} />
              Sur place à {LOCATION.label}
            </li>
            <li>
              <BowlIcon size={18} />À emporter
            </li>
            <li>
              <TruckIcon size={18} />
              <span>
                Livraison à partir de <span className="whitespace-nowrap">500 FCFA</span>
              </span>
            </li>
          </ul>
          <p className="mtop__hours">
            <span className="mono">Ouvert {HOURS.short}</span>
            <span className="mtop__pay">Paiement à la livraison</span>
          </p>
        </div>
      </div>
    </section>
  );
}
