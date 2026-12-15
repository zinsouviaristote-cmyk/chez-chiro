import Image from "next/image";
import { dishById } from "@/lib/menu";
import { SIGNATURES } from "@/lib/menu-photos";
import { TwoTone } from "../home-r1/band";
import { DishRow } from "../home-r1/dish-row";
import { LoopVideo } from "../home-r1/loop-video";
import { Price } from "./menu-list";
import { SignatureAdd, SignatureLink } from "./signature-parts";

const SIZES = "(min-width: 1280px) 300px, (min-width: 768px) 40vw, 78vw";

/**
 * « Les signatures »: one short row of the signature dishes in the
 * homepage's card style (4:5 media, the loop on hover or when the card is
 * centred on phones), each card a link to the dish in its category, with
 * its « + ». Hidden during a search (the list answers it).
 */
export function Signatures() {
  return (
    <section id="signatures" aria-labelledby="signatures-title" className="msig light">
      <div className="container-site">
        <DishRow
          header={
            <>
              <TwoTone id="signatures-title" line1="Les signatures" line2="de la maison." rise />
              <p className="sh__lead lead text-muted" data-rv="" style={{ "--i": 3 } as React.CSSProperties}>
                Six plats en photo, tels qu&apos;ils sortent de la cuisine. Ajoutez-les d&apos;un « + », ou retrouvez-les
                dans leur catégorie.
              </p>
            </>
          }
        >
          {SIGNATURES.map((s) => {
            const dish = dishById(s.id)!;
            return (
              <article key={s.id} className="dish msig__card" data-loop-host="">
                <SignatureLink id={s.id} className="msig__link">
                  <div className="dish__media frame">
                    {s.clip ? (
                      <LoopVideo src={s.clip} poster={s.photo} alt={s.alt} sizes={SIZES} mode="hover" className="absolute inset-0" imgClassName="frame__img" />
                    ) : (
                      <Image src={s.photo} alt={s.alt} fill sizes={SIZES} quality={60} className="frame__img object-cover" />
                    )}
                  </div>
                  <h3 className="h3 mt-4">{dish.name}</h3>
                  <p className="dish__with mt-1.5 text-[0.9375rem] leading-snug text-muted">{s.line}</p>
                </SignatureLink>
                <div className="msig__foot">
                  <p className="dish__price">
                    <Price dish={dish} />
                  </p>
                  <SignatureAdd id={s.id} />
                </div>
              </article>
            );
          })}
        </DishRow>
      </div>
    </section>
  );
}
