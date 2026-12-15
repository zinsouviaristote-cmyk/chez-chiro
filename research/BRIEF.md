# Chez Chiro — Research Brief (redesign, round 0)

Captured 11 Dec 2026, one week after the new restaurant opened. Research only: nothing in the app was changed.

Sources: chezchiro.com (read in the browser; it blocks scripts), the Google Maps listing (signed-in Chrome), TikTok @restauchezchiro (public), Facebook « Restau Chez Chiro » (public reels and header; photo pages need a login), Instagram (public header), wa.me checks, and the October research (archived in `research/archive-2026-10/`, reused only where checked again).

Files from this round:
- `research/menu.json`: the online menu (30 items, each compared with October) and the printed dine-in booklet (read from video).
- `research/data/google-reviews.json`: all 58 Google reviews, word for word.
- `research/MEDIA.md`: one row per media file, the top 10 photos and top 5 clips, what's behind a login, what's missing.
- `research/media/`: the downloaded photos, videos, stills and clips (out of git).
- `research/audit.md`: the audit in French (online problems, and what is outdated in our demo).
- `research/screenshots/other-sites/`: the other « Chez Chiro » site found on Vercel.

---

## 0. At a glance

- **What changed:** Chez Chiro is no longer only a « restaurant en ligne ». On **4 Dec 2026** they opened a restaurant at **Calavi Tankpè, after the Parana bar, towards the Bakhita school**, with a three-day launch, « La Manifestation — Du virtuel au réel » (4–6 Dec: ribbon cutting, a ticketed « Grand Banquet Royal » on the 5th, a live concert).
- **The place:** three levels, as they describe it: « Au rez-de-chaussée, ça bouge ! À l'étage, on profite d'une ambiance cosy et tranquille. Et sur le rooftop, la musique prend une autre dimension ! » Orange velvet chairs, black marble tables, flower walls with neon signs, a green wall, a bar with lit shelves, a terrace under a planted pergola.
- **Hours they now publish:** « Ouvert de 8h à 02h en semaine et jusqu'à 05h le week-end » (Facebook, 10 Dec). Every other source is out of date (site 9h–20h, Google 24h/24).
- **Delivery continues:** same online menu, same delivery-fee poster as October, the same two numbers; the printed bag reads « Livraison rapide ».
- **Online, nothing has caught up:** chezchiro.com, the TikTok bio and the Facebook page still say « restaurant en ligne »; Google shows a P.O. box in Godomey and « Ouvert 24h/24 »; no address, map, photos, dine-in menu or booking anywhere official.
- **Audience:** TikTok 2.8M followers and 24.2M likes; Facebook 573K followers. The opening videos reached up to 129.6K views on TikTok and 87K on Facebook.
- **Media:** a lot of material, little of it website-grade: phone video at 720px, and the event photographer's good photos all carry the event's logos. See §7.

---

## 1. Other sites

| Site | Whose | What it is |
|---|---|---|
| https://www.chezchiro.com | Theirs (built by OWO EMPIRE) | Unchanged template site: « Nous sommes un restaurant en ligne… », footer « Abomey calavi Godomey », « Tous les jours 09H - 20H ». The menu is fed from logiciel.chezchiro.com. `/banquet` redirects to a Faevent ticket page that now reads « Cet événement n'existe pas ». |
| https://chez-chiro.vercel.app | Ours (October demo) | Outdated in every practical fact: see `audit.md` part B. |
| https://chezchiro.vercel.app | **Unknown author** | « Chez Chiro — Restaurant & lounge à Cotonou », « Nouvelle adresse à Cotonou », « Le vrai goût du Bénin, servi avec élégance »; its WhatsApp button points to a placeholder (`wa.me/22900000000`). Screenshots in `research/screenshots/other-sites/`. Probably another agency's pitch. |

No other domain or listing found for the new place.

---

## 2. Identity and positioning

**Names in use:** « Restaurant Chez Chiro » (sign, bag, logo), « Restau Chez Chiro » (Facebook, TikTok), « Restaurant chez chiro » (Google), « Chez Chiro » (spoken, neon).

**Their own story, in their words (captions, Dec 2026):**
- « Du virtuel au réel » (the event's line, now a fact).
- « Pendant des années, on vous a livré nos plats sans avoir le plaisir de vous voir les savourer. Aujourd'hui, pouvoir lire cette satisfaction sur vos visages nous fait tellement chaud au cœur ! »
- « CE RESTAURANT, ON L'A OUVERT POUR VOUS ! … Pour vos repas, vos retrouvailles, vos moments de détente… »
- « En famille, entre amis ou même en solo, venez vous régaler chez nous. »
- « LA MANIFESTATION EST TERMINÉE, MAIS NOTRE BELLE AVENTURE NE FAIT QUE COMMENCER. »
- « Du virtuel au réel, une belle histoire, un cadre magnifique et de nombreuses spécialités à découvrir. »

**Cuisine:** unchanged at its core (Beninese home cooking: sauces gbota, assrokouin, mouton, gombo, arachide; télibo, akassa, igname pilée, foutou banane, riz gras, attiéké; braised poulet bicyclette, lapin, mouton, ailerons, choukouya; chawarmas, tapioriz, local juices). The restaurant adds a dine-in carte: grills (steak, filet and tongue of beef, mouton, choukouya), skewers, gambas and a « Trésor des Mers », burgers, subs and plates, plus pizzas and cocktails seen in their videos.

**Price position:** Google « 2 000–4 000 F CFA par personne » (6 reports). Online mains from 3 000 FCFA; dine-in grills 6 000–8 000 FCFA, gambas 10 000, Trésor des Mers 13 000 (read from video, to confirm).

**Credentials still claimed:** Barbecue d'Or 2022 (their posts, checked in October). « Près de 10 ans » (pinned TikTok, unverified).

**Positioning proposal (for discussion, not a decision):** the kitchen two million people watched on TikTok, now a place to sit down. Beninese home cooking and grills in a warm, colourful room, three moods (lively ground floor, cosy upstairs, rooftop with music), open late, and still delivering across Cotonou and Calavi on WhatsApp.

---

## 3. Clientele (hypotheses with evidence)

1. **The TikTok and Facebook community, now able to come in person.** The captions speak to them directly (« vous », « on vous attend »); the opening videos are their most viewed of the month.
2. **Families and groups.** « En famille, entre amis ou solo »; the only recent review comes from a weekend group of « 9 personnes ou plus »; Google: « Convient aux enfants », « Réservations acceptées », « Clientèle : étudiants, groupes, touristes ».
3. **Evening and night-out guests.** Rooftop music, a bar, open until 2h on weekdays and 5h at weekends; Google highlights « Excellents cocktails », « Grand choix de bières », « Grand choix de vins ».
4. **Students and young workers in Abomey-Calavi** (Google's « étudiants »; Tankpè is in Calavi). Price-aware: 2 000–4 000 FCFA per person.
5. **Delivery customers across Cotonou and Calavi**, as before: the online menu, zones and bag are unchanged.
6. **Event clients.** A ticketed banquet on the 2nd floor, celebrity guests, partners (Great Yaourt, FAFA Décoratrice, SCD Groupe). Private events are plausible but not announced.

---

## 4. What customers say (Google)

**Rating:** 4,4 · **58 reviews** (39 × 5★, 13 × 4★, 2 × 3★, 0 × 2★, 4 × 1★). Four reviews are new since 19 Oct; three have no text. **The owner has answered none.**

**Reviews of the new place: very few.** None mentions the restaurant at Tankpè explicitly. The only plausible one is Dorisse SOSSOU's (4★, two days ago, « Visité : Week-end », « Taille de groupe : 9 personnes ou plus »), and its text is about delivery. A reviews section about the dining experience cannot be written yet.

**The best reviews, word for word** (spelling untouched; all but the first concern delivery or are undated as to place):

1. « La cuisine chez chiro est de qualité et la livraison est rapide.. » — Dorisse SOSSOU, 4★, il y a 2 jours (Cuisine 5, Service 4, Ambiance 4)
2. « Trop top. Livraison très rapide, livreur courtois, repas très esquis. C'était de la sauce gbota. Je me suis bien régalée avec les miens. Je recommande » — Fely N, 5★, il y a 2 ans
3. « Restaurant chez chiro c'est la meilleure j'ai vraiment aimé » — Carolle Soukpon, 5★, il y a un an (Livraison)
4. « un très bon restaurant bon manger des bon mets je vous le conseille vivement » — ESPOIR, 4★, il y a 8 mois (Déjeuner)
5. « Très bonne nourriture
Je recommande » — Fidélien FAGNIHOUN, 5★, il y a 8 mois (Dîner)
6. « Vraiment magnifique, et les livreurs sont très courtois » — Korib Laye Daouda, 5★, il y a un an
7. « Des mets au goût très succulent » — Fagnon guylandry, 5★, il y a un an
8. « C'était bien. Le cadre agréable et le service aussi » — Anderson Gnamy, 4★, il y a 2 ans

**Themes:** taste and quality of the food, fast delivery, courteous riders. **The negative:** « J'ai dû attendre trois heures pour être livrer c'était décevant » (1★, il y a 2 ans).

**Facebook:** « Recommandé par 90 % (9 avis) » (October: 4,5/5 on 16 reviews; Facebook changed its display).

---

## 5. Structured content

### 5.1 Business details (checked 11 Dec 2026)

| Field | Value | Source / note |
|---|---|---|
| Address (as they write it) | « Calavi Tankpè, après Parana en allant vers Bakhita » · « après le bar Parana en allant vers l'école Bakhita » | Facebook and TikTok captions, 8–10 Dec. ⚠️ Confirm the wording for the site |
| Route | A 91 s drive from the Carrefour Tankpè to the door, past « Boutique GMP » and « Pharmacie Shilo », « C'est ici » | TikTok 7714761801778416903 (98.1K views) |
| Google listing | https://www.google.com/maps/place/Restaurant+chez+chiro/@6.4339144,2.3351678,17z · place `0x1024a981122ea0db:0xf77eb52336f28e94` | Same listing as October; **the pin has moved** |
| Coordinates | **6.4339144, 2.3351678** (plus code C8MP+H3) | Pin checked against Parana and Bakhita on the map. ⚠️ Owner-confirm |
| Old data still on Google | Address « 01bp 5412, Godomey » (a P.O. box), « Ouvert 24h/24 », phone « 60408324 », category « Restaurant » only | ⚠️ To fix on the listing |
| Google attributes | Livraison, Repas sur place · Excellents cocktails, Grand choix de bières, Grand choix de vins · Ambiance décontractée, branché, cadre agréable, calme · Clientèle étudiants, groupes, touristes · Réservations acceptées · Convient aux enfants · Parking gratuit dans la rue · Toilettes accessibles en fauteuil roulant | Google listing |
| Hours (published) | « Ouvert de 8h à 02h en semaine et jusqu'à 05h le week-end » | Facebook reel 2130753397549356, 10 Dec. ⚠️ Kitchen hours and delivery hours not stated |
| Hours (outdated) | Site « Tous les jours 09H - 20H · Démarrage des livraisons à partir de 12h »; Google « Ouvert 24h/24 » | |
| Phone / WhatsApp | 01 56 49 99 82 and 01 60 40 83 24 (10-digit, on the bag and in recent captions); TikTok bio: « Whatsapp 56 49 99 82 », « Appel 60 40 83 24 » | ⚠️ See §5.3 |
| Events line | +229 01 97 25 96 23 (Partenariats / Accréditations) | Event poster; no WhatsApp profile behind it |
| Email | info@chezchiro.com (site) | Unchanged |
| Website | chezchiro.com (unchanged, « restaurant en ligne ») | |
| Legal | RCCM RB/ABC/21 B 4666, Directrice Générale Chirelle ASSONGBA | Mentions légales (October). ⚠️ Comments call the owner « Tata Chiro »; confirm she is the face |

### 5.2 The venue

| Part | What the media show | Best media |
|---|---|---|
| Façade | Two storeys, orange and anthracite, black window frames; a lit white script « Chez Chiro » sign with the logo's mark and « Restaurant » above it (installed 10–11 Dec); a totem with the numbers; a temporary banner before that | stills facade-jour-enseigne-posee, enseigne-neon-nuit-2 |
| Ground floor room | Orange velvet chairs, black marble tables, three arched flower walls (pink and peach) with neons « bon appétit », « Chez Chiro », « L'harmonie du goût »; gold and rattan pendants; banquettes | carousel 7717393746748394770 _08 to _14 |
| Bar | Black counter, lit shelves of spirits and wine, a juice fridge | fb-bar-etageres-eclairees-1080, bar-comptoir |
| Terrace | Lounge armchairs on grass joints, palms, a planted pergola; lit at night | _04, _05, fb-terrasse-jour-1080, clip-07 |
| Entrance | Glass doors, green walls, « Good vibes only » neon, social-network « zones » (Insta zone, LinkedIn zone, Facebook zone, Snapchat) as photo spots | _07, fb-entree-insta-zone-1440 |
| Upper floors | « À l'étage… cosy et tranquille »; « sur le rooftop, la musique… »; the banquet and the concert were « au deuxième étage » | Event videos only (banquet hall, stage) |
| Kitchen | Big pots on wood fires (chicken, ailerons, riz rouge, gombo with crab), igname pilée pounded in a mortar | clip-01 to 05, 17–19 |
| Team | Hostesses in black dresses with orange scarves and name badges; waiters in black; security | carousel 7718009198344162568 (event banner) |
| Washrooms | Modern washbasins (shown in the tours) | clip-06 source |

Not published anywhere: capacity, parking beyond Google's attribute, how to book, privatisation of a floor, whether music is every night.

### 5.3 WhatsApp and phone (tested 11 Dec, no message sent)

| Link | Result |
|---|---|
| wa.me/22956499982 (8 digits) | Opens the WhatsApp **Business** account « Chez Chiro » |
| wa.me/22960408324 (8 digits) | Opens the WhatsApp **Business** account « Chez Chiro » |
| wa.me/2290156499982 (10 digits) | No profile shown |
| wa.me/2290160408324 (10 digits) | No profile shown |
| wa.me/2290197259623 (events) | No profile shown |

Both Business accounts still use the « La Manifestation arrive » poster as their profile picture. **Calls:** the TikTok bio gives 60 40 83 24 for calls and 56 49 99 82 for WhatsApp; the Google listing shows 60408324. The CLAUDE.md format (`wa.me/229` + 10 digits) does not reach the Business profile today: decision in §10.

### 5.4 Menu

Full detail in `research/menu.json`. Summary:

- **Online menu (chezchiro.com, delivery): 30 items** (25 repas, 2 desserts, 3 jus). Compared with 19 Oct:
  - unchanged: 24;
  - **new: 5** — Spécial Pack de 10000f (10 000 FCFA; its picture is a WhatsApp screenshot from Aug 2025), Foutou Banane (à partir de 3 000 FCFA), Choukouya de mouton (à partir de 3 000 FCFA), Sauce Gombo Fretri gboman (à partir de 3 000 FCFA; odd tiers 3 000 / 3 500 / 4 500 / 5 000 / 6 000), Igname Pilée (à partir de 3 000 FCFA);
  - **price changed: 1** — « Riz gras avec cassoulet » (à partir de 4 500 FCFA, tiers up to 8 000) replaces « Mélange riz au gras et cassoulet » (à partir de 4 000 FCFA); its raw price has a typo and its note says tilapia « à partir de 3500 »;
  - **removed: 5** — Croupion de dinde (as a dish), Mélange riz au gras et cassoulet, Riz au gras au petit pois, Hors d'oeuvres à Chaud, Jus d'ananas (as a separate item).
- **Dine-in booklet « Menu spécial ouverture »**, read from TikTok 7717655004986871047 (720p, a guest leafing through it): grills (red meats 7 000 FCFA; skewers by two; white meats 4 500–8 000; gambas 10 000; Trésor des Mers 13 000), fast food (burgers, shawarmas, subs, plates: names only), starters (unreadable). **Every price is « lu sur vidéo, à confirmer ».**
- **Conflicts:** Poulet bicyclette complet 6 000 FCFA online vs 7 000 on the booklet; Choukouya de mouton « à partir de 3 000 » online vs 7 000 on the booklet.
- **Seen in their videos, on no menu:** pizza, cocktails, poisson braisé, sauce arachide with pâte, amiwo, gombo (a « 3500f » sticker), beer and wine.
- **Price display** follows the standing rule: « à partir de X FCFA » for several prices, « X FCFA » for one.

### 5.5 Delivery

- The delivery-fee poster on chezchiro.com is the same file as in October (same hash): zones A–E, standard and premium fees and times (October brief §4.2).
- **Not known:** whether deliveries now leave from Tankpè, and whether the zones or times changed with the move. Payment: « Paiement à la livraison » (site); no Mobile Money mention found.

### 5.6 Events

- **La Manifestation, 4–6 Dec 2026: over.** Ribbon cut on the 4th, « Grand Banquet Royal » on the 5th (ticketed through Faevent, link now dead), live concert (« Concert Live au deuxième étage »), celebrity guests. Their closing line: « LA MANIFESTATION EST TERMINÉE, MAIS NOTRE BELLE AVENTURE NE FAIT QUE COMMENCER. »
- **No upcoming event announced.** The homepage must not show the Manifestation as upcoming.

---

## 6. Social and reputation (11 Dec 2026)

| Platform | Numbers | Bio / state |
|---|---|---|
| TikTok @restauchezchiro | **2,8 M followers · 24,2 M likes** · 4 519 following (October: 22,9 M likes) | Bio unchanged: « Restau en Ligne. Livraison Rapide 🚚 Whatsapp 56 49 99 82 Appel 60 40 83 24 », link chezchiro.com. Several posts a day since mid-November |
| Facebook « Restau Chez Chiro » | **573 K followers** (October: 562 523) · « Recommandé par 90 % (9 avis) » | Intro still « Restaurant en ligne, commandez vos repas au téléphone… », address « En ligne, Cotonou, Benin », services Dine-in, Outdoor seating, In-store pickup. WhatsApp channel 1,9 K members |
| Instagram @restauchezchiro | 216 followers · 9 posts | Dormant since March 2025 |
| Google | 4,4 · 58 avis | See §4 |

**Top videos since the opening build-up (TikTok views):**
1. 129,6 K — aerial of the façade, crowd and red carpet, 4 Dec (7715416773402660114)
2. 125,2 K — igname pilée being pounded, 2 Dec (7714669044808371464)
3. 98,1 K — the drive from Carrefour Tankpè to the door, 2 Dec (7714761801778416903)
4. 84,6 K — cassoulet pot, 26 Nov (7712391612659256583)
5. 78,4 K each — the artist on stage at the banquet, 5 Dec (7715922524663500050), and a guest in pink on the rooftop, 6 Dec (7716125150982278408)

On Facebook: the ribbon-cutting reel of 4 Dec (87 K views) and, from October, « Préparation de la sauce Gombo » (129 K views).

**Tone:** warm, emotional, grateful and faith-tinged (« ACTION DE GRÂCE », 🙏🏽); Facebook headlines in capitals with emoji (« CE RESTAURANT, ON L'A OUVERT POUR VOUS ! 🥹🧡 »); direct address (« On vous attend ! »); constant thanks to partners. Kitchen videos are raw and close; the venue videos are handheld tours.

---

## 7. Media inventory (summary of `research/MEDIA.md`)

- **Downloaded:** 78 TikTok videos (18 Nov – 11 Dec), 17 Facebook reels (up to 1440 × 2560), 41 photos from six TikTok photo posts (1620 × 1080 and 1080 × 1620), 2 WhatsApp profile pictures.
- **Made:** 63 stills (sharpest frames) and 19 muted loop clips (5–10 s).
- **Best photos:** the photographer's room shots (orange chairs and flower arches, the « Chez Chiro » neon, the terrace by day), the 1152px gombo frame, a few clean 1080p venue frames from a Facebook tour.
- **Best clips:** gombo bubbling (1152 × 1440, the only one with a usable 16:9 crop), the pot on the wood fire, the terrace at night, the igname pilée, the aerial at night.
- **Hard limits:**
  - all videos are vertical, and TikTok copies are 720 × 1280;
  - every photographer photo has the event's logos burned in at the top (the portrait ones also the banner at the bottom);
  - dish photography is weak (phone frames, 720px);
  - almost everything shows the opening weekend (balloons, red carpet, banners, celebrities), not an ordinary service;
  - recognisable faces in most venue footage.
- **Behind a login:** Facebook photo pages (the photographer's full sets). **Not public:** the photographer's clean originals.

---

## 8. Brand check

**Logo: unchanged.** The same lock-up (steam over three peaks, a plate swoosh ending in a fork and a spoon, an orange arc, « Restaurant » in charcoal condensed sans over « Chez Chiro » in orange) is on the delivery bag, the event poster, the WhatsApp profile and the TikTok avatar.
- **Best file:** `research/archive-2026-10/raw-images/logo/logo-master-color-transparent.png` (800 × 800, transparent), with `logo-master-color-trimmed.png` (711 × 380) and the orange mono `logo-orange-mono-navbar.png` (300 × 160). **Still no vector.**
- **New at the venue:** the façade sign and the flower-wall neon set « Chez Chiro » in a **connected script** (white on the façade, warm orange neon inside), with the logo's mark and « Restaurant » above it on the sign. This script appears nowhere online. Ask whether it is now part of the brand, and for the sign maker's vector file.

**Colours, measured on photos (light and camera shift the values):**

| Token | Hex | Where | Verdict |
|---|---|---|---|
| Brand orange | **#E7641B** (hue 21°) | Logo | **Confirmed:** façade walls measure #B0643C–#D78A3B (hue 21–30°), velvet chairs #C24C08 (22°), hostess scarves #EA8444 (23°) |
| Anthracite | **#272928** | Logo | **Confirmed:** façade grey measures #434141 in daylight; black window frames and black marble tables |
| Cream | (#FDFBF1 in October) | The October event poster and our demo | **Not in the venue.** No cream surface: the walls are a warm ochre (#CC8D4A measured) |
| Brown | (#311408 / #512B17 in October) | The October event poster and our demo | **Not in the venue's palette;** dark brown and oxblood belong to the event's banner (#400B07, red #EE2223) |
| Venue accents | blush flower walls (#C18287 / #B6715E), deep greenery (#2A431C), black marble, gold and rattan pendants, warm white light | Interior | New material from the room, not brand colours |

**Fonts:** no brand typeface. The logo's condensed sans is unidentified; the sign's script is unidentified; chezchiro.com uses template fonts (Nunito, Heebo, Pacifico); the event used a high-contrast black serif (« LA MANIFESTATION ») that belongs to the event.

**Conclusion:** the brand is the logo plus the orange and anthracite pair, now physically confirmed on the façade, the chairs and the uniforms. Cream and brown were our October choices (taken from the event poster), not the restaurant's. With no consistent typography, this reads as **case 2** (logo and colours kept, typography from the Refero reference): Aristote's decision, §10.

---

## 9. To confirm with the owner

1. **Address wording** for the site and the map: « Calavi Tankpè, après le bar Parana, en allant vers l'école Bakhita »; and the **pin** (6.4339144, 2.3351678).
2. **Hours:** dining room 8h–2h weekdays and until 5h at weekends? Kitchen hours? Rooftop hours? Delivery hours from the new place?
3. **Phones:** which number for calls, which for WhatsApp orders; whether the Business accounts can be reached on the 10-digit format; a new profile picture.
4. **Delivery:** do orders now leave from Tankpè? Are zones, fees and times unchanged? Payment methods (cash only, or Mobile Money)?
5. **Menus:** the full dine-in booklet as a photo or PDF; which price applies where (poulet bicyclette complet 6 000 vs 7 000, choukouya 3 000 vs 7 000); burgers, shawarmas, subs, plates, starters, pizzas, cocktails, beers and wines with prices; what the price tiers mean; the gaps (« .. ») and the typo; whether the Spécial Pack de 10000f is still sold.
6. **Reservations:** how to book (WhatsApp, call), groups, privatising a floor or the rooftop, banquets and events; capacity of each level.
7. **The three levels:** their names and what happens on each; live music nights.
8. **Parking and access** (Google says « Parking gratuit dans la rue »).
9. **The founder:** is Chirelle ASSONGBA « Chiro » (« Tata Chiro » in comments), and will she be the face of the site? A portrait?
10. **Photos:** the photographer's clean originals (no logos) and the right to use them; consent for any recognisable face (hostesses, guests, celebrities).
11. **Logo vector** (SVG/AI/PDF) and the **sign's script** file.
12. **Claims:** Barbecue d'Or 2022, « près de 10 ans ».
13. **The grill video** (beef and onions, 22 Nov): is it at the new place?
14. **Google listing:** may we help fix the address, hours, phone, categories and photos?
15. **The other site** chezchiro.vercel.app: do they know who made it?
16. **Instagram:** keep it in the footer or not?

### 9.1 Added by the site rounds R1 and R2 (15 Dec 2026)

17. **WhatsApp and call links used on the site:** `wa.me/22956499982` (displayed +229 01 56 49 99 82) and `tel:+2290160408324` (+229 01 60 40 83 24). A **third number, 01 97 25 96 23**, appears on the Facebook cover and the opening flyer: whose is it, and should it be on the site?
18. **Consent of the 14 guests** shown in « Ils sont passés chez Chiro » (the photographer's opening-day set, Facebook post of 4 Dec 2026), and the photographer's clean originals (no logos, no date banner).
19. **L'étage:** the clip shows the lit upper floor seen from outside at night: is it the étage? An inside shot?
20. **The rooftop clip** shows the rooftop at dusk set up for the Grand Banquet royal (5 Dec; captioned so on the site): fine to show, or wait for an ordinary evening?
21. **The ground-floor loop** (reel of 5 Dec, the orange velvet room): confirm it is the rez-de-chaussée.
22. **The riz rouge clip** in La cuisine: is it the riz au gras?
23. **« Près de dix ans »** of delivery (L'histoire) and the 6 Dec line of the opening programme.
24. **Facebook « À propos »:** the address still reads « En ligne, Cotonou, Benin », no hours, the phone in 8 digits (56 49 99 82): may the owner update it (Calavi Tankpè address, 8h–2h / 5h le week-end, 10-digit numbers)?
25. **The pin** (6.4339144, 2.3351678), unchanged since round 0.

### 9.2 Added by the /menu round R3 (15 Dec 2026)

26. **What the price tiers mean.** Most dishes have several prices online (gombo 3 000 / 3 500 / 4 500 / 5 000 / 6 000, riz gras avec cassoulet 4 500 → 8 000…) with no label. /menu shows « à partir de X FCFA » + « N formats », and the chooser lists every price under « Le prix du plat » with « Chez Chiro vous confirme le plat sur WhatsApp ». With the meaning (portion? the meat chosen?), the prices could be named.
27. **The gaps (« .. ») in the online lists**: télibo (3 000, 3 500 .. 5 000, 6 000), igname pilée (3 000, 3 500 .. 6 000), foutou banane, riz au gras (.. 6 000), cassoulet. /menu shows only the printed prices: which are missing?
28. **Gombo tiers**: 3 000 / 3 500 / 4 500 / 5 000 / 6 000, with no 4 000: a typo?
29. **Riz gras avec cassoulet**: its note says tilapia « à partir de 3 500 » while the dish starts at 4 500 (and the raw price has a typo). /menu leaves the note out: what is the tilapia price?
30. **Game options of the igname pilée and foutou banane** (« perdrix fromage, lapin de brousse fromage » from 5 000, « agouti fromage » 7 000; /menu raises the price list to match): what does « fromage » mean here, and are the minimums right?
31. **The combined online items split per product on /menu**: « Jus d'ananas, Bissap, gingembre ou tamarin » → four juices at 500 FCFA (0,5 L for bissap, gingembre and tamarin; the ananas size is not given) and « Yaourt ou Dèguè mil ou Dèguè couscous » → three items at 600 FCFA (33 cl for the yaourt and the dèguè couscous; the dèguè mil size is not given). Same prices for each? (The separate « dessert » and « jus » entries of the online menu are the same products, shown once.)
32. **The Spécial Pack de 10000f** (its picture is a WhatsApp screenshot from Aug 2025): still sold? (see item 5)
33. **Online prices and dine-in**: /menu says « Les prix de la carte en ligne. La carte complète vous attend aussi au restaurant. » and offers « Sur place » in the order panel. Is a « sur place » order charged at the online price (poulet bicyclette complet 6 000 online, 7 000 in the booklet; choukouya 3 000 vs 7 000)?
34. **« Paiement à la livraison »** (chezchiro.com), shown in the /menu top band, and **« Livraison à partir de 500 FCFA »** (the zone poster): still true from Tankpè? Mobile Money?
35. **The attiéké photo** of the signature row (a frame of the TikTok « Food Challenge Chez Chiro Partie 1 »): is it their attiéké aloco poisson?
36. **The rice photo** (`riz-gras-ailerons`): it shows riz au gras, a bowl of cassoulet and braised ailerons. /menu names it « Riz gras avec cassoulet »; the validated homepage card names it « Riz au gras » (unchanged in R3). Which dish is it? The homepage card is then aligned.
37. **Sur place orders by WhatsApp**: does the team want table orders ahead of arrival (time and number of people), or only bookings?

---

## 10. Decisions for Aristote

1. **Design-system case:** case 2 proposed (keep the logo, orange #E7641B and anthracite #272928; typography and structure from the Refero reference). Should the sign's script « Chez Chiro » be used as a drawn element (from a vector, never as a web font)?
2. **Autoplay video:** the brief wants a site « carried by real photos and videos »; CLAUDE.md forbids autoplay video. Muted, short, inline loops (poster first, paused off screen, off under reduced motion) need your explicit exception, or the motion must come from stills.
3. **Which menu online:** the delivery menu only, the dine-in booklet only, or both (for example « Livraison » and « Au restaurant » tabs, each with its own prices). The booklet needs the owner's file before it can go online.
4. **Order modes:** « Sur place / À emporter / Livraison » in the order drawer now that there is a dining room, plus a table-booking message.
5. **WhatsApp link format:** `wa.me/22956499982` works today; the CLAUDE.md format `wa.me/2290156499982` does not open the Business profile. Use the working one until the owner confirms, or ask them to fix it first?
6. **Media plan:** ask for the photographer's originals, plan a short photo and video shoot (landscape room shots, dishes, an ordinary evening), and/or run the Higgsfield round for a landscape hero. No landscape hero exists today.
7. **Folder:** the brief said « site/ », but the app lives at the repo root (per CLAUDE.md); nothing in it was touched this round.
8. **The demo URL:** rebuild on chez-chiro.vercel.app or start a new project, given that chezchiro.vercel.app (not ours) is one dash away.

---

## 11. Launch checklist (unchanged rules, new facts)

- Remove `noindex` (root metadata in `src/app/layout.tsx`), restore the sitemap line in `src/app/robots.ts`, set `SITE_URL` (`src/lib/site.ts`, today `https://chez-chiro.vercel.app`) to the real domain, then regenerate the Open Graph image if the headline changes (`research/tools/og-image.py`).
- New address, pin, hours and phones in one config file, the JSON-LD (`Restaurant`, `Menu`), the footer and the map.
- WhatsApp links tested on a phone with the format chosen in §10.
- Owner fixes on Google: address, hours, phone (10 digits), categories, photos of the room; replies to reviews.
- Owner fixes elsewhere: TikTok bio, Facebook intro and address, WhatsApp profile pictures, the chezchiro.com/banquet link.

---

## 12. Not accessed / limits

- Facebook photo pages: login wall in round 0; read in R2 (15 Dec 2026) through Aristote's logged-in Chrome, read-only (MEDIA.md, « R2 Facebook round »). The WhatsApp channel's content and Instagram posts: not opened.
- chezchiro.com blocks scripted requests (Cloudflare): read in the browser only.
- The dine-in booklet is read from a moving 720p video: names reliable where printed large, prices to confirm, several pages unreadable.
- Ten lower-priority Facebook reels were not downloaded (listed in MEDIA.md).
- No message was sent on WhatsApp; the wa.me checks only read the public profile page.
