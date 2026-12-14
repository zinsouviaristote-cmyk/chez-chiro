import Image from "next/image";
import Link from "next/link";
import { HOME_DISHES, MORE_DISHES } from "@/lib/home-dishes";
import { formatFcfa } from "@/lib/utils";
import { Arrow, Band, TwoTone } from "./band";
import { DishRow } from "./dish-row";
import { LoopVideo } from "./loop-video";

const SIZES = "(min-width: 1280px) 300px, (min-width: 768px) 40vw, 78vw";

/**
 * La cuisine (white): signature dishes as a sideways card row bleeding to the
 * screen's edges; equal cards (titles and lines on two lines at most, prices
 * on one shared line); still at rest, the loop on hover / centred.
 */
export function Cuisine() {
  return (
    <Band id="cuisine" ground="light" prev="night" labelledBy="cuisine-title">
      <div className="container-site band-y">
        <DishRow
          header={
            <>
              <TwoTone id="cuisine-title" line1="Les plats qu'on vous livrait," line2="servis à table." />
              <p className="sh__lead lead text-muted">
                Sauces, pâtes et braisés de la cuisine béninoise, aux prix de la carte en ligne. Au restaurant, la carte
                complète vous attend sur place.
              </p>
            </>
          }
        >
          {HOME_DISHES.map((d) => (
            <Link key={d.id} href="/menu" className="dish" data-loop-host="">
              <div className="dish__media frame">
                {d.clip ? (
                  <LoopVideo src={d.clip} poster={d.photo} alt={d.alt} sizes={SIZES} mode="hover" className="absolute inset-0" imgClassName="frame__img" />
                ) : (
                  <Image src={d.photo} alt={d.alt} fill sizes={SIZES} quality={60} className="frame__img object-cover" />
                )}
              </div>
              <h3 className="h3 mt-4">{d.name}</h3>
              <p className="dish__with mt-1.5 text-[0.9375rem] leading-snug text-muted">{d.with}</p>
              <p className="dish__price">
                {d.single ? (
                  formatFcfa(d.price)
                ) : (
                  <>
                    <span className="font-normal text-muted">à partir de</span> {formatFcfa(d.price)}
                  </>
                )}
              </p>
            </Link>
          ))}
          <Link href="/menu" className="dish dish--more">
            <div className="dish__more-box">
              <p className="mono text-muted-night">Et aussi</p>
              <ul className="mt-4 grid gap-1.5 text-[1.0625rem] leading-snug text-white/90">
                {MORE_DISHES.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
              <span className="dish__more-cta">
                Toute la carte
                <span className="pill__arrow">
                  <Arrow />
                </span>
              </span>
            </div>
          </Link>
        </DishRow>
      </div>
    </Band>
  );
}
