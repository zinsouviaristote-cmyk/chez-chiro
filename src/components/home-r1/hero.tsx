import { getImageProps } from "next/image";
import Link from "next/link";
import { CLIPS, PHOTOS, POSTERS } from "@/lib/media";
import { GOOGLE, SOCIALS } from "@/lib/site";
import { formatCompact } from "@/lib/utils";
import { Arrow } from "./band";

const ALT = "La grande salle de Chez Chiro à Calavi Tankpè : fauteuils en velours orange, tables en marbre noir et murs de fleurs";

/**
 * R2 hero: the room, full bleed at 100svh under a plain dark tint.
 * One art-directed <picture> is the LCP image: on portrait screens the first
 * frame of the room loop (720 × 1280), which <HomeMotion /> then plays once
 * the page has settled; on landscape screens the sharp photo of the same
 * room (the portrait loop would be cropped and upscaled 2×). The proof
 * becomes an orange band on the hero's bottom edge.
 */
export function Hero() {
  const common = { alt: ALT, sizes: "100vw", fetchPriority: "high" as const, loading: "eager" as const };
  const {
    props: { srcSet: portrait },
  } = getImageProps({ ...common, src: POSTERS.heroSalle, quality: 60 });
  const { props: landscape } = getImageProps({ ...common, src: PHOTOS.salleArches, quality: 75 });

  const proof = [
    { k: formatCompact(SOCIALS.tiktok.followers), t: "abonnés TikTok" },
    { k: formatCompact(SOCIALS.facebook.followers), t: "abonnés Facebook" },
    { k: `${GOOGLE.rating.toLocaleString("fr-FR")}/5`, t: `Google, ${GOOGLE.count} avis` },
    { k: "Ouvert 8h – 2h", t: ", 5h le week-end" },
  ];

  return (
    <section id="accueil" data-ground="hero" aria-labelledby="hero-title" className="hero night">
      <div className="hero__media">
        <div className="hero__frame">
          <picture>
            <source media="(orientation: portrait)" srcSet={portrait} sizes="100vw" />
            <img {...landscape} alt={ALT} className="hero__img" />
          </picture>
          <video
          data-loop="auto"
          data-src={CLIPS.heroSalle}
          data-defer=""
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
          tabIndex={-1}
          disablePictureInPicture
          className="hero__video loop__video"
          />
        </div>
      </div>
      <div className="hero__tint" aria-hidden />

      <div className="hero__content container-site">
        <h1 id="hero-title" className="h1 hero__title">
          <span className="lm">
            <span className="hero__l1">Du virtuel au réel.</span>
          </span>{" "}
          <span className="lm">
            <span className="hero__l2">Chez Chiro vous reçoit à Calavi.</span>
          </span>
        </h1>
        <p className="hero__lead lead hero__fade" style={{ "--d": "0.5s" } as React.CSSProperties}>
          Sauce gombo, igname pilée, poulet braisé : la cuisine que vous commandiez en ligne se savoure maintenant à
          table, à Calavi Tankpè. Et la livraison continue.
        </p>
        <div className="hero__actions hero__fade" style={{ "--d": "0.62s" } as React.CSSProperties}>
          <Link href="#reserver" className="pill pill-primary">
            Réserver une table
            <span className="pill__arrow">
              <Arrow />
            </span>
          </Link>
          <Link href="/menu" className="pill pill-ghost-night">
            Voir la carte
          </Link>
        </div>
      </div>

      <div className="hero__proof">
        <ul className="container-site hero__proof-list" aria-label="En bref">
          {proof.map((p) => (
            <li key={p.t}>
              <strong>{p.k}</strong>
              {p.t.startsWith(",") ? "" : " "}
              {p.t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
