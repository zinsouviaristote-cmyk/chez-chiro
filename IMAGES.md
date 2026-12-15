# Chez Chiro — Image and video slots (R3, 15 Dec 2026)

Every file comes from Chez Chiro's own public channels (TikTok @restauchezchiro, Facebook « Restau Chez Chiro », chezchiro.com). **No stock, no AI image on the site** (the October AI hero was removed from the homepage and from /menu).

All media are made by two scripts, `research/tools/prepare-media.sh` (R1) and `research/tools/prepare-media-r2.sh` (R2: guests and the two new loops), from `research/media/` (not in git; see `research/MEDIA.md` for each source). One colour grade for everything: `eq=contrast=1.06:saturation=1.10:gamma=0.97, colorbalance rm=+0.03 bm=−0.03, unsharp 0.35`. Photos are served through `next/image` (AVIF / WebP). Loops are H.264 MP4, no audio, 30 fps, `+faststart`, 0.8–1.8 MB; WebM was tested on the gombo loop (4.3 MB against 1.7 MB) and dropped.

**Crops:** the event photographer's carousel (TikTok 7717393746748394770, 1620 × 1080) carries the event's logos in its top 185 px: every crop starts under them (`1620:895:0:185`). Balloons, banners and the red carpet appear only in « La Manifestation ».

Priority 1 = shows on the first screens or carries a section; 2 = supporting. Plan: keep / replace (with the owner's originals or a shoot) / missing.

## Homepage

| Slot | File (public/media/…) | Source | Crop / treatment | Size, quality | Prio | Plan |
|---|---|---|---|---|---|---|
| Hero, portrait screens (phones): full-bleed loop, **LCP poster** | `clips/hero-salle.mp4` + `posters/hero-salle.jpg` | research clip-06 (tour of the ground-floor room) | Graded; 100svh, dark tint | 720 × 1280, 1.5 MB, 10 s; soft at full size, fine under the tint | 1 | Keep; a steady, sharper room shot would be better |
| Hero, landscape screens (desktop, tablets): full-bleed photo, **LCP** | `photos/salle-arches.jpg` | Photographer carousel _14 (the room, orange velvet chairs, flower arches) | Logos cropped; art-directed `<picture>` (the portrait loop would be upscaled 2× on a 1440 screen) | 1620 × 894, good; slightly soft at 1920 | 1 | **Upgrade:** the clean original, or a landscape shot / loop of the room |
| L'histoire, main photo (kept) | `photos/neon-chez-chiro.jpg` | Carousel _08 | Logos cropped | 1620 × 894, good | 1 | Clean original |
| Trois niveaux, 01 Le rez-de-chaussée | `clips/salle-rdc.mp4` + poster | Facebook reel 1568231978660570 (5 Dec), 52–57.5 s: the orange velvet room, panned | `720:960:0:160` (4:5 → 3:4), graded, ping-pong | 720 × 960, 1.4 MB | 1 | Keep |
| Trois niveaux, 02 L'étage | `clips/etage-nuit.mp4` + poster | TikTok aerial 7715550185274871048 at 25 s: the lit upper floor from outside | `720:1000:0:140`, ping-pong | 720 × 1000, 1.0 MB | 1 | **Floor to confirm**; an inside shot of the étage is missing |
| Trois niveaux, 03 Le rooftop | `clips/rooftop-soir.mp4` + poster | Facebook reel 2218135272413235 (5 Dec), 39.5–45.5 s: the rooftop at dusk, set for the Grand Banquet royal | `720:960:0:60`, graded, ping-pong; captioned « Le soir du Banquet royal, 5 déc. » | 720 × 960, 2.4 MB | 1 | Keep; an ordinary evening on the rooftop would be better (event set-up visible) |
| La cuisine (kept, 5 cards) | `photos/gombo-akassa.jpg`, `sauce-igname-pilee.jpg`, `sauce-mouton-akassa.jpg`, `riz-gras-ailerons.jpg` + `clips/gombo.mp4`, `igname-pilee.mp4`, `riz-rouge.mp4`; `src/assets/images/poulet-bicyclette-detail.jpg` | TikTok frames and clips; chezchiro.com | As in R1 | 720 × 1280 frames; 1200 × 1200 | 1 | Plated photos in the room |
| La galerie (kept, 8 tiles) | as in R1 | Carousel; Facebook tour frames; TikTok frames | as in R1 | 720–1620 px | 2 | Clean originals |
| Sur place (kept) | `photos/table-12.jpg` | Carousel _13 | Logos cropped | 1620 × 894 | 2 | Keep |
| La Manifestation (kept) | `photos/ouverture-*.jpg`, TikTok posters | as in R1 | as in R1 | 720–1620 px | 2 | Faces: **consent to confirm** |
| **Ils sont passés chez Chiro** (14 tiles, two drifting rows) | `guests/invite-jaune-table.jpg`, `invite-jus`, `invite-mur-fleurs`, `invites-service`, `invite-tiktok-plat`, `invite-cadre-facebook`, `invite-cadre-tiktok` (row A); `invite-carte`, `invite-cadre-facebook-2`, `invitees-table`, `invite-cadre-tiktok-2`, `invite-cadre-instagram`, `invite-cadre-tiktok-3`, `invite-bar` (row B) | Facebook, the Page's 4 Dec 2026 opening-day post (photographer's set; fbids in `research/MEDIA.md`) | Event logos (top ~150 px) and the date banner (bottom ~150 px) cropped; portraits 4:5 (854 × 1068), landscapes 3:2 (1143 × 762); a lighter grade (`contrast 1.03, saturation 1.04, unsharp 0.25`) | Good light, sharp; shown 200 px (phones) / 320 px (desktop) tall, sharp at 2× | 1 | **Consent of the guests to confirm**; the photographer's clean originals would allow larger tiles |
| Infos, « Comment venir » (kept) | `posters/tiktok-7714761801778416903.jpg` | Frame at 2 s of the drive | as in R1 | 720 × 1000 | 2 | Keep |
| Open Graph | `src/app/opengraph-image.jpg` | `salle-arches.jpg` + white logo + the hero H1 word for word + the hero's orange proof band (`research/tools/og-image.py`) | 1200 × 630 | — | 1 | Keep |
| Logo on dark grounds (footer) | `src/assets/images/logo-white.png` | `logo.png` with its charcoal turned white (`research/tools/logo-white.py`), specks removed (`logo-despeckle.py`) | 711 × 380 | — | 1 | **Ask for the vector logo** |
| Header and mobile panel lock-up (R3) | `src/assets/images/logo-emblem-white.png` + « Chez Chiro » set in Instrument Sans 600 | The emblem cut from `logo-white.png` (the orange « C » and the « Restaurant » script removed, stray pixels near the spoon cleaned) | 390 × 380, shown 40 / 44 px tall (sharp at 2×) | — | 1 | The vector logo would give a cleaner emblem |

Retired in R2 (moved out of `public/`, no longer made by `prepare-media.sh`): `clips/hero-facade-nuit.mp4` and `clips/hero-marmite-feu.mp4` with their posters (the R1 hero triptych).

Prepared but not placed (kept for /menu and the next round): `gombo-marmite.jpg` (1152 × 1440, the best dish frame), `gombo-crabe.jpg`, `igname-pilon.jpg`, `mur-vegetal.jpg`, `palmier-fauteuil.jpg`, `suspension-rotin.jpg`, `terrasse-pergola.jpg`, `facade-jour.jpg`, `plateau-jus.jpg`, `cocktail-pizza.jpg`, `pizzas-table.jpg` (pizzas and cocktails are not on the online menu yet).

## /menu (R3, 15 Dec 2026)

The category lists are **text only** (name, description, price, « + »): no row thumbnails, so no list mixes rows with and without a photo. Photos appear in one place, the signature row « Les signatures de la maison » at the top of the page: six cards, each photo used once on /menu, the same files as the homepage's « La cuisine » where they exist (two of them with their loop, played on hover or when the card is centred on a phone). Every photo was checked against the dish name.

| Card (dish on /menu) | File | Source | Check | Size, quality | Prio | Plan |
|---|---|---|---|---|---|---|
| Sauce gombo fretri gboman | `public/media/photos/gombo-akassa.jpg` + `clips/gombo.mp4` | TikTok frame and clip (as on the homepage) | Gombo with akassa: matches | 720 × 1280, sharp | 1 | Keep; a plated shot in the room would be better |
| Igname pilée | `photos/sauce-igname-pilee.jpg` + `clips/igname-pilee.mp4` | TikTok frame and clip | Igname pilée with its sauce: matches | 720 × 1280 | 1 | Keep |
| Télibo avec sauce mouton | `photos/sauce-mouton-akassa.jpg` | TikTok frame | Sauce mouton with its pâte (the dish comes with télibo or akassa): matches | 720 × 1280 | 1 | Keep |
| Riz gras avec cassoulet | `photos/riz-gras-ailerons.jpg` (no loop: `riz-rouge.mp4` only shows rice cooking in a pot) | TikTok frame | Riz au gras, a bowl of cassoulet (beans and meat) and braised ailerons: this is the cassoulet dish. **The homepage card (validated, unchanged) labels the same photo « Riz au gras »**: to align next round | 720 × 1280 | 1 | Keep; rename the homepage card |
| Poulet bicyclette braisé, complet | `src/assets/images/poulet-bicyclette-detail.jpg` | chezchiro.com menu photo (`IMG_20221123_105350_519.jpg`, 2976 × 3968, no watermark) | Whole braised chicken with tomato, onion, green chili: matches | 1200 × 1200, sharp | 1 | Keep |
| Attiéké | `src/assets/images/attieke-poisson-aloco.jpg` | TikTok 7634944240405056786 (« Food Challenge Chez Chiro Partie 1 ») at 1.0 s | Attiéké, aloco, braised fish, crudités, recognised by eye: **to confirm** | 720 × 720, a hand holds the plate | 1 | Confirm the dish; a clean plated shot |

**Removed from /menu in R3** (files deleted from `src/assets/images/`, still in git history):

| File | Was shown for | Why removed |
|---|---|---|
| `menu/yaourt.jpg` | Yaourt | Bottle on fake grass: a packaging shot, not a dish |
| `menu/degue-couscous.jpg` | Dèguè couscous | Same bottles-on-grass shoot, and the same picture as the yoghurt |
| `menu/jus-bissap.jpg`, `jus-gingembre.jpg`, `jus-tamarin.jpg`, `jus-ananas.jpg` | The four juices | Bottles on fake grass: packaging shots |
| `menu/assrokouin.jpg` | Sauce assrokouin bien garnie | A strange orange dome; the dish can't be read |
| `menu/tapioriz.jpg` (and `tapioriz-au-lait.jpg`, the same close-up) | Tapioriz au lait | Blurry close-up |
| `menu/telibo.jpg` | Télibo | Shows a leaf sauce, while the dish comes with sauce graine or arachide: another dish |
| `menu/telibo-sauce-mouton.jpg` | Télibo avec sauce mouton | Messy, unclear close-up (the homepage photo of this dish is used instead) |
| `menu/chawarma-standard.jpg` | Both chawarmas | 297 px and soft, and one picture for two dishes |
| `menu/gbota-royal.jpg` | Sauce gbota royal | 307 px, too small to be sharp |
| `menu/riz-au-gras.jpg` | Riz au gras | 381 px, too small |
| `menu/cassoulet.jpg` | Cassoulet avec pain ou gari | Looks like a European stock picture, not their plate |
| `menu/entree-resistant.jpg` | Entrée + résistant | Shows only the hors-d'œuvre half of the dish |
| `menu/pack-banger.jpg` | Pack Banger | A partial view of the pack |
| `menu/hors-doeuvre.jpg`, `menu/riz-petit-pois.jpg`, `riz-petit-pois-crop.jpg` | — | Dishes no longer on the online menu |
| `menu/frites-aloco.jpg`, `menu/poulet-bicyclette.jpg`, `menu/attieke.jpg` | Row thumbnails | The lists are text only now (the poulet and the attiéké keep their better photo in the signature row) |
| `hero-poulet-desktop.jpg`, `hero-poulet-mobile.jpg` | The October /menu cover banner | The cover is replaced by the dark « La carte » band |

Image slots to upgrade on /menu: a sharp plated photo of **Sauce gbota royal**, **Chawarma du chef**, **Pack Banger** and **Spécial Pack**, **Tapioriz au lait**, and the **juices poured in a glass** (not bottles), taken in the room; any of them could join the signature row.

## What is missing (ask the owner, or plan a shoot)

1. **The photographer's clean originals** of the opening carousel and of the 4 Dec guest set (no logos, no banner), with the right to use them.
2. **The rooftop** on an ordinary evening (the only clip is the Banquet royal set-up at dusk).
3. **The étage** seen from inside, and confirmation that the lit floor in `etage-nuit` is the étage.
4. **A landscape hero**: a slow, steady shot of the façade or the room at night (all their video is vertical, 720 px on TikTok).
5. **Plated dishes** photographed on a table in the room (gombo, igname pilée, télibo sauce mouton, riz au gras and riz gras avec cassoulet, poulet bicyclette, gbota royal, chawarma du chef, the packs, tapioriz, the juices in a glass, the grills of the dine-in carte).
6. **Consent** for recognisable faces (hostesses, guests, artists) in the opening photos and videos, first of all the 14 guests of « Ils sont passés chez Chiro ».
