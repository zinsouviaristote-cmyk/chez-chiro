// Every photo and poster of the homepage, imported statically so next/image
// knows their size (AVIF / WebP, right widths). Sources and crops: IMAGES.md.
import heroSalle from "../../public/media/posters/hero-salle.jpg";
import etageNuit from "../../public/media/posters/etage-nuit.jpg";
import salleRdc from "../../public/media/posters/salle-rdc.jpg";
import rooftopSoir from "../../public/media/posters/rooftop-soir.jpg";
import gomboPoster from "../../public/media/posters/gombo.jpg";
import ttAerial from "../../public/media/posters/tiktok-7715416773402660114.jpg";
import ttDecor from "../../public/media/posters/tiktok-7715373014048574738.jpg";
import ttConcert from "../../public/media/posters/tiktok-7715922524663500050.jpg";
import ttRoute from "../../public/media/posters/tiktok-7714761801778416903.jpg";

import neonChezChiro from "../../public/media/photos/neon-chez-chiro.jpg";
import salleArches from "../../public/media/photos/salle-arches.jpg";
import neonHarmonie from "../../public/media/photos/neon-harmonie.jpg";
import goodVibes from "../../public/media/photos/good-vibes.jpg";
import table12 from "../../public/media/photos/table-12.jpg";
import plateauJus from "../../public/media/photos/plateau-jus.jpg";
import terrasseJour from "../../public/media/photos/terrasse-jour.jpg";
import barEtageres from "../../public/media/photos/bar-etageres.jpg";
import suspensionDoree from "../../public/media/photos/suspension-doree.jpg";
import neonBonAppetit from "../../public/media/photos/neon-bon-appetit.jpg";
import terrasseNuit from "../../public/media/photos/terrasse-nuit.jpg";
import gomboAkassa from "../../public/media/photos/gombo-akassa.jpg";
import sauceIgname from "../../public/media/photos/sauce-igname-pilee.jpg";
import sauceMouton from "../../public/media/photos/sauce-mouton-akassa.jpg";
import rizGras from "../../public/media/photos/riz-gras-ailerons.jpg";
import ouvertureRuban from "../../public/media/photos/ouverture-ruban.jpg";
import ouvertureAerienne from "../../public/media/photos/ouverture-vue-aerienne.jpg";
import ouvertureBanquet from "../../public/media/photos/ouverture-banquet.jpg";
import ouvertureArche from "../../public/media/photos/ouverture-arche.jpg";
import pouletBicyclette from "@/assets/images/poulet-bicyclette-detail.jpg";

// R2 « Ils sont passés chez Chiro »: the opening day, 4 Dec 2026 (Facebook,
// the photographer's shots, logos and date banner cropped; IMAGES.md).
import invJauneTable from "../../public/media/guests/invite-jaune-table.jpg";
import invJus from "../../public/media/guests/invite-jus.jpg";
import invMurFleurs from "../../public/media/guests/invite-mur-fleurs.jpg";
import invService from "../../public/media/guests/invites-service.jpg";
import invTiktokPlat from "../../public/media/guests/invite-tiktok-plat.jpg";
import invCadreFacebook from "../../public/media/guests/invite-cadre-facebook.jpg";
import invCadreTiktok from "../../public/media/guests/invite-cadre-tiktok.jpg";
import invCarte from "../../public/media/guests/invite-carte.jpg";
import invCadreFacebook2 from "../../public/media/guests/invite-cadre-facebook-2.jpg";
import invTable from "../../public/media/guests/invitees-table.jpg";
import invCadreTiktok2 from "../../public/media/guests/invite-cadre-tiktok-2.jpg";
import invCadreInstagram from "../../public/media/guests/invite-cadre-instagram.jpg";
import invCadreTiktok3 from "../../public/media/guests/invite-cadre-tiktok-3.jpg";
import invBar from "../../public/media/guests/invite-bar.jpg";

export const POSTERS = { heroSalle, etageNuit, salleRdc, rooftopSoir, gomboPoster };
export const TT_POSTERS = { ttAerial, ttDecor, ttConcert, ttRoute };
export const PHOTOS = {
  neonChezChiro,
  salleArches,
  neonHarmonie,
  goodVibes,
  table12,
  plateauJus,
  terrasseJour,
  barEtageres,
  suspensionDoree,
  neonBonAppetit,
  terrasseNuit,
  gomboAkassa,
  sauceIgname,
  sauceMouton,
  rizGras,
  pouletBicyclette,
  ouvertureRuban,
  ouvertureAerienne,
  ouvertureBanquet,
  ouvertureArche,
};

export const CLIPS = {
  heroSalle: "/media/clips/hero-salle.mp4",
  etageNuit: "/media/clips/etage-nuit.mp4",
  salleRdc: "/media/clips/salle-rdc.mp4",
  rooftopSoir: "/media/clips/rooftop-soir.mp4",
  gombo: "/media/clips/gombo.mp4",
  ignamePilee: "/media/clips/igname-pilee.mp4",
  rizRouge: "/media/clips/riz-rouge.mp4",
};

/** Two rows of guests, drifting in opposite directions (« Ils sont passés chez Chiro »). */
export const GUESTS = {
  a: [
    { src: invJauneTable, alt: "Une cliente en jaune à sa table, dans la grande salle" },
    { src: invJus, alt: "Une cliente boit un jus, à table" },
    { src: invMurFleurs, alt: "Une cliente en bleu devant le mur de fleurs" },
    { src: invService, alt: "Des clients servis à leur table" },
    { src: invTiktokPlat, alt: "Un client mange, le cadre photo TikTok de Chez Chiro entre les mains" },
    { src: invCadreFacebook, alt: "Une cliente pose dans le cadre photo Facebook" },
    { src: invCadreTiktok, alt: "Une cliente pose dans le cadre photo TikTok" },
  ],
  b: [
    { src: invCarte, alt: "Un client en rouge lit la carte" },
    { src: invCadreFacebook2, alt: "Un client sourit dans le cadre photo Facebook" },
    { src: invTable, alt: "Des clientes rient autour d'une table" },
    { src: invCadreTiktok2, alt: "Un client sourit dans le cadre photo TikTok, des boissons devant lui" },
    { src: invCadreInstagram, alt: "Une cliente rit dans le cadre photo Instagram" },
    { src: invCadreTiktok3, alt: "Un client fait le V de la victoire dans le cadre photo TikTok" },
    { src: invBar, alt: "Un client en tenue bleu ciel, dans la salle" },
  ],
};
