import { LazyMap } from "@/components/map/lazy-map";
import { TT_POSTERS } from "@/lib/media";
import { GOOGLE, HOURS, LOCATION, PHONES, SOCIALS } from "@/lib/site";
import { orderLink, callLink } from "@/lib/whatsapp";
import { Band, SectionHeader, Arrow } from "./band";
import { TikTokTile } from "./tiktok-tile";

// Google reviews, word for word (research/data/google-reviews.json), first
// name only. Most are about delivery: the new room has almost none yet.
const REVIEWS = [
  {
    name: "Fely",
    stars: 5,
    text: "Trop top. Livraison très rapide, livreur courtois, repas très esquis. C'était de la sauce gbota. Je me suis bien régalée avec les miens. Je recommande",
  },
  { name: "Dorisse", stars: 4, text: "La cuisine chez chiro est de qualité et la livraison est rapide.." },
  { name: "Anderson", stars: 4, text: "C'était bien. Le cadre agréable et le service aussi" },
  { name: "Korib", stars: 5, text: "Vraiment magnifique, et les livreurs sont très courtois" },
  { name: "Carolle", stars: 5, text: "Restaurant chez chiro c'est la meilleure j'ai vraiment aimé" },
  { name: "Fidélien", stars: 5, text: "Très bonne nourriture\nJe recommande" },
];

const FEATURED = REVIEWS[0];
const SHORT = [REVIEWS[2], REVIEWS[3], REVIEWS[1], REVIEWS[4]];

function Quote({ text }: { text: string }) {
  return (
    <>
      « {text.split("\n").map((line, i) => (
        <span key={i}>
          {i > 0 && <br />}
          {line}
        </span>
      ))} »
    </>
  );
}

function Stars({ n, size = 14 }: { n: number; size?: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${n} sur 5`} role="img">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 24 24" width={size} height={size} aria-hidden className={i < n ? "text-orange" : "text-line"}>
          <path fill="currentColor" d="M12 2.5l2.94 6.1 6.56.75-4.87 4.53 1.3 6.62L12 17.2l-5.93 3.3 1.3-6.62L2.5 9.35l6.56-.75L12 2.5Z" />
        </svg>
      ))}
    </span>
  );
}

function Arrowed({ href, label, external }: { href: string; label: string; external?: boolean }) {
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noopener" } : {})} className="tlink text-anthracite">
      <span className="tlink__label">{label}</span>
      <span className="tlink__arrow">
            <Arrow />
          </span>
    </a>
  );
}

/**
 * Avis + Infos (white). R2 reviews across the full width: one featured
 * review set large (columns 1–7) beside four short ones as a ruled list
 * (8–12), a snap row of cards on phones; orange stars, first names, word for
 * word. Then « Nous trouver » (kept from R1): the facts beside the map.
 */
export function Infos() {
  return (
    <Band id="infos" ground="light" prev="orange" labelledBy="avis-title">
      <div className="container-site band-y">
        <SectionHeader
          id="avis-title"
          rise
          line1={`${GOOGLE.rating.toLocaleString("fr-FR")} sur 5 sur Google,`}
          line2={`${GOOGLE.count} avis.`}
          lead="La plupart parlent de la livraison. Cités mot pour mot."
          aside={<Arrowed href={LOCATION.reviewsUrl} label="Lire tous les avis" external />}
        />
        <div className="reviews sh-gap">
          <figure className="review-feat" data-rv="">
            <Stars n={FEATURED.stars} size={20} />
            <blockquote className="review-feat__text">
              <p>
                <Quote text={FEATURED.text} />
              </p>
            </blockquote>
            <figcaption className="review-feat__who">{FEATURED.name}, sur Google</figcaption>
          </figure>
          <ul className="review-list no-scrollbar" data-rv-group="" data-centre-line="">
            {SHORT.map((r) => (
              <li key={r.name} className="review-item" data-centre-item="">
                <Stars n={r.stars} />
                <p className="review-item__text">
                  <Quote text={r.text} />
                </p>
                <p className="review-item__who">{r.name}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-20 lg:mt-28">
          <SectionHeader
            id="infos-title"
            line1="Nous trouver"
            line2="à Calavi Tankpè."
            lead={`${LOCATION.address}.`}
          />
          <div className="infos sh-gap">
            <div className="infos__facts">
              <dl className="facts" data-rv-group="">
                <div>
                  <dt className="mono text-muted">Horaires</dt>
                  <dd>
                    Tous les jours dès 8h
                    <span className="block text-muted">Jusqu&apos;à 2h en semaine, 5h le week-end</span>
                  </dd>
                </div>
                <div>
                  <dt className="mono text-muted">Réserver, commander</dt>
                  <dd>
                    <a href={orderLink()} target="_blank" rel="noopener" className="tlink !min-h-0 text-anthracite">
                      <span className="tlink__label">WhatsApp {PHONES.whatsapp.display}</span>
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="mono text-muted">Appeler</dt>
                  <dd>
                    <a href={callLink} className="tlink !min-h-0 text-anthracite">
                      <span className="tlink__label">{PHONES.call.display}</span>
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="mono text-muted">Livraison</dt>
                  <dd>
                    {HOURS.delivery}, frais selon le quartier.{" "}
                    <a href="#livraison" className="tlink !min-h-0 text-anthracite">
                      <span className="tlink__label">Voir les zones</span>
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="mono text-muted">Paiement</dt>
                  <dd>À la livraison pour les commandes livrées</dd>
                </div>
                <div>
                  <dt className="mono text-muted">Suivre</dt>
                  <dd className="flex flex-wrap gap-x-5">
                    <a href={SOCIALS.tiktok.url} target="_blank" rel="noopener" className="tlink !min-h-0 text-anthracite">
                      <span className="tlink__label">TikTok</span>
                    </a>
                    <a href={SOCIALS.facebook.url} target="_blank" rel="noopener" className="tlink !min-h-0 text-anthracite">
                      <span className="tlink__label">Facebook</span>
                    </a>
                  </dd>
                </div>
              </dl>
              <div className="infos__route">
                <TikTokTile
                  id="7714761801778416903"
                  poster={TT_POSTERS.ttRoute}
                  title="Le trajet depuis le carrefour Tankpè"
                  date="2 déc. 2026"
                  views="98,1 K"
                  alt="La route depuis le carrefour Tankpè, filmée depuis une voiture"
                  sizes="(min-width: 1024px) 180px, 40vw"
                  className="infos__route-tile"
                />
                <p className="text-[0.9375rem] leading-relaxed text-muted">
                  Leur vidéo du trajet, du carrefour Tankpè jusqu&apos;à la porte du restaurant, en une minute et demie.
                </p>
              </div>
            </div>
            <LazyMap mode="full" className="infos__map" />
          </div>
        </div>
      </div>
    </Band>
  );
}
