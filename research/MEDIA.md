# Chez Chiro — media inventory (research round, 11 Dec 2026; Facebook round R2, 15 Dec 2026)

Everything below was downloaded from the restaurant's public accounts (TikTok @restauchezchiro, Facebook Restau Chez Chiro) without logging in. The files live in `research/media/`, which is kept out of git (`.gitignore`): copy the folder by hand if you need it on another machine.

- `videos/`: 78 TikTok videos and 17 Facebook reels at the best quality offered, with each post's metadata in `videos/meta/*.info.json` (caption, date, views, URL).
- `photos/tiktok-carrousels/`: 41 photos from six TikTok photo posts (the event photographer's pictures, re-posted by the restaurant). `photos/whatsapp/`: the two WhatsApp Business profile pictures.
- `stills/`: 63 frames taken from the videos (the sharpest frame within ±1.2 s, overlay bands ignored), named by subject.
- `clips/`: 19 muted H.264 loops of 5–10 s, cut from the cleanest videos, cropped to 4:5 when the source had an overlay.

**Quality scale (strict):** 5 = usable large on a premium site as is; 4 = good, usable after a crop or at medium size; 3 = usable small or as a thumbnail; 2 = weak (blur, darkness, low resolution, people in the way, text); 1 = unusable.

**Read this first:**
- Nothing here is shot for a website. The videos are phone footage, mostly 720 × 1280 (TikTok's cap); the Facebook copies of the same reels go up to 1440 × 2560.
- Every one of the event photographer's photos carries the event's logos burned in at the top (« Restaurant Chez Chiro » and « LA MANIFESTATION », about the top 15–18 % of the frame); the portrait ones also have the event banner at the bottom. They crop to about 1620 × 880 in landscape. The clean originals exist only with the photographer: ask the owner for them (decision in BRIEF.md).
- No video is landscape. A landscape hero loop cannot be cut from a 720-wide source (720 × 405); only the Facebook 1080p–1440p reels allow a 16:9 crop, and only clip-19 is clean enough for it.
- Faces: guests, celebrities and hostesses appear in many files. Use a recognisable face only with the owner's written OK.

## R2 Facebook round (15 Dec 2026, logged-in Chrome, read-only)

Collected through Aristote's logged-in Chrome (Claude in Chrome), read-only: no reaction, comment, share, follow or message, Messenger never opened, nothing changed on the account. Photos were saved with Facebook's own « Télécharger » in the photo viewer (the extension refuses URLs with query strings, so the CDN URLs could not be passed to curl); no cookie or session was exported or reused. Reels with yt-dlp on the public reel URL, without cookies. Everything stays in `research/media/` (out of git).

### Guest photos (`research/media/guests/`, 22 files)

All from the Page's 4 Dec 2026 opening-day post (the event photographer's set). Facebook serves them at 1368 px on the long side at most (912 × 1368 portraits, 1368 × 912 landscapes; one at 1285 × 907 and one at 1956 × 1824). Every file carries the event logos on the top ~150 px; the portraits also the date banner on the bottom ~150 px. Source of each: `https://www.facebook.com/photo/?fbid=<fbid>` (the fbid is the second number of the file name).

| fbid | Size | Subject | Used on the site (public/media/guests/) |
|---|---|---|---|
| 1617288556864956 | 912 × 1368 | guest in yellow at a table | invite-jaune-table (4:5, 854 × 1068) |
| 1617289463531532 | 1368 × 912 | guest with a fresh juice | invite-jus (3:2, 1143 × 762) |
| 1617288653531613 | 912 × 1368 | guest at the flower wall | invite-mur-fleurs |
| 1617289846864827 | 1368 × 912 | the service at a table | invites-service |
| 1617288880198257 | 912 × 1368 | guest with the TikTok frame and a plate | invite-tiktok-plat |
| 1617288750198270 | 1368 × 912 | guests in the Facebook frame | invite-cadre-facebook |
| 1617288840198261 | 912 × 1368 | guest in the TikTok frame | invite-cadre-tiktok |
| 1617289563531522 | 1368 × 912 | guest reading the menu booklet | invite-carte |
| 1617289150198230 | 912 × 1368 | guest in the Facebook frame | invite-cadre-facebook-2 |
| 1617288323531646 | 1285 × 907 | women at a table | invitees-table (1080 × 720) |
| 1617289003531578 | 912 × 1368 | guest in the TikTok frame | invite-cadre-tiktok-2 |
| 1617288786864933 | 1368 × 912 | guests in the Instagram frame | invite-cadre-instagram |
| 1617289373531541 | 912 × 1368 | guest in the TikTok frame | invite-cadre-tiktok-3 |
| 1617290606864751 | 1956 × 1824 | guest in sky blue in the room | invite-bar (1259 × 1574) |
| 1617288433531635, 1617288470198298 | 912 × 1368 | two speeches at the microphone at the entrance | not used (speeches, not guests at table) |
| 1617288510198294, 1617288603531618, 1617289710198174 | 1368 × 912 | guests at tables, a hostess serving | not used (heads under the logos: no clean crop) |
| 1617288703531608, 1617289260198219 | 912 × 1368 | Instagram frame, TikTok frame | not used (repeats of frames already shown) |
| 1617289083531570 | 912 × 1368 | guest with a handbag | not used (no table, no frame) |

**Honest note on size:** once the logos and the banner are cropped out, the portraits are 854 × 1068 and the landscapes 1143 × 762, under the 1080 px long-side bar for the portraits. They are shown at 200–320 px tall on the site (sharp at 2×), never large. The clean originals are with the photographer (owner-confirm list).

### Venue, team and dish photos (`research/media/facebook/`)

Nothing new: since 1 Dec 2026 the Page posted no venue-only, team or dish photo (only the opening-day guest set above, flyers and the reels below). **No menu booklet photo** was found (`facebook/menu/` stays empty); the booklet appears only in passing in reels and in invite-carte.

### Reels (`research/media/facebook/reels/`, 33 files, info JSON in `reels/meta/`)

URL: `https://www.facebook.com/reel/<id>`. Sizes are what Facebook served without login.

| Date | Reel id | Size | Length | Subject (from the caption) | Use |
|---|---|---|---|---|---|
| 2026-12-02 | 1181520258144274 | 1088 × 1936 | 29 s | the Azétor Gbèdé announced for the opening | none (event, past) |
| 2026-12-03 | 1710342033957255 | 1088 × 1936 | 47 s | Bobo Wê announces his concert | none (event, past) |
| 2026-12-04 | 2034640794122744 | 576 × 1024 | 60 s | « Il y a des choses qu'on ne peut pas vous faire ressentir à travers un écran » | none |
| 2026-12-04 | 2444228406326589 | 720 × 1280 | 33 s | the hostesses ready at the entrance | none (faces) |
| 2026-12-05 | 1568231978660570 | 720 × 1280 | 65 s | « Ce restaurant, on l'a ouvert pour vous » : pergola lounge (« Facebook zone »), « Instagram zone » door, the orange velvet room at 50–64 s, no overlay | **salle-rdc loop** (52–57.5 s) |
| 2026-12-05 | 2218135272413235 | 720 × 1280 | 52 s | the rooftop at dusk set for the Grand Banquet royal (« TikTok zone ») | **rooftop-soir loop** (39.5–45.5 s) |
| 2026-12-05 | 1704035114846067 | 576 × 1024 | 67 s | Banquet royal, guests in costume | none |
| 2026-12-05 | 1869080874289402 | 720 × 1280 | 47 s | « Vous nous avez déjà offert de si beaux moments » | none |
| 2026-12-05 | 2647267635791491 | 720 × 1280 | 36 s | « En famille, entre amis ou solo » | reserve |
| 2026-12-05 | 30450618954538702 | 720 × 1280 | 44 s | Saturday-night atmosphere | none |
| 2026-12-05 | 3126872264328826 | 576 × 1024 | 249 s | Banquet royal opening | none |
| 2026-12-06 | 1029741499472024, 1177562658554391, 1491221719601802, 1667946908406806, 1678881327117155, 1730015245380691, 1885019069583992, 2284731678756665, 29382976581329490, 29488062274178499, 3012678232429542, 3026313701037978, 930414680060627 | 576–720 wide | 22–174 s | the Banquet royal and its thank-yous (crowd, costumes, show, tables) | none (event, faces, 576 px) |
| 2026-12-07 | 1131107969540754, 1150988264566389, 1189232790311531, 1303298715331586, 2936888916692280 | 576–720 wide | 23–104 s | Bobo Wê's concert, Vano Baby, recap | none (event) |
| 2026-12-08 | 1171559912237026 | 720 × 1280 | 59 s | recap of the weekend | none |
| 2026-12-11 | 4738055166409760 | 720 × 1280 | 79 s | « On vous attend ! » : brochettes and the address line | reserve (dish frames) |
| 2026-12-14 | 1174356471598200 | 720 × 1280 | 56 s | « Du déjeuner au dîner » : a creamy dish, the room by day | reserve (dish frames) |
| 2026-12-14 | 1496562915955903 | 720 × 1280 | 30 s | guests in blue celebrating in the orange room | none (faces) |

Five reels found on the Page's Reels tab were **not** Chez Chiro's (other uploaders) and were deleted after download: 1737874921237736, 3022927178060566, 1333111608953405, 4549431561945282, 995131643662242.

### « À propos » vs research/BRIEF.md

| Field | Facebook « À propos » | BRIEF / captions | Action |
|---|---|---|---|
| Address | « En ligne, Cotonou, Benin » | Calavi Tankpè, après le bar Parana en allant vers l'école Bakhita (reel captions, 11 Dec) | FB field is outdated: owner to update it |
| Hours | none listed | « 8h à 02h en semaine, jusqu'à 05h le week-end » (captions) | owner to add them on FB |
| Phone | 56 49 99 82 (8 digits) | +229 01 56 49 99 82 (WhatsApp), +229 01 60 40 83 24 (calls) | unchanged on the site |
| Third number | 01 97 25 96 23 on the cover and the opening flyer | not on the site | owner-confirm |
| Services | dine-in, outdoor seating, pickup | + delivery | consistent |
| Links | chezchiro.com, a WhatsApp channel | — | — |
| Recommendations | 90 % recommend (9 reviews) | Google 4,4 / 58 avis on the site | not shown (Google is the reference) |

## Clips (`research/media/clips/`)

| File | Source | Start | Size | Length | Quality | Text | Subject | Orientation |
|---|---|---|---|---|---|---|---|---|
| clip-01-marmite-feu-poulet.mp4 | [tiktok 7716872301534252296](https://www.tiktok.com/@restauchezchiro/video/7716872301534252296) | 2 s | 720 × 900 | 10.0 s | 4 | no | pot on a wood fire, chicken simmering | portrait 4:5 only |
| clip-02-marmite-riz-rouge.mp4 | [tiktok 7716871501693144326](https://www.tiktok.com/@restauchezchiro/video/7716871501693144326) | 0 s | 576 × 1024 | 5.0 s | 4 | no | pot of riz rouge, spoon | portrait only (576 wide) |
| clip-03-marmite-sauce-vapeur.mp4 | [tiktok 7716871415563111698](https://www.tiktok.com/@restauchezchiro/video/7716871415563111698) | 0 s | 576 × 1024 | 9.0 s | 4 | no | sauce pot, rising steam | portrait only (576 wide) |
| clip-04-igname-pilee.mp4 | [tiktok 7718022982408359176](https://www.tiktok.com/@restauchezchiro/video/7718022982408359176) | 0 s | 720 × 1280 | 8.0 s | 4 | no | igname pilée pounded in the mortar | portrait only |
| clip-05-marmite-gombo.mp4 | [tiktok 7717698282692070663](https://www.tiktok.com/@restauchezchiro/video/7717698282692070663) | 0 s | 720 × 1280 | 8.0 s | 4 | no | gombo pot, close | portrait only |
| clip-06-salle-visite.mp4 | [tiktok 7717420954757991681](https://www.tiktok.com/@restauchezchiro/video/7717420954757991681) | 8 s | 720 × 1280 | 10.0 s | 3 | no | walk through the orange room (has cuts) | portrait only |
| clip-07-terrasse-nuit.mp4 | [tiktok 7715813998729465089](https://www.tiktok.com/@restauchezchiro/video/7715813998729465089) | 0 s | 720 × 1280 | 9.0 s | 4 | no | terrace at night under the pergola | portrait only |
| clip-08-salle-clients-soir.mp4 | [tiktok 7717024276284460296](https://www.tiktok.com/@restauchezchiro/video/7717024276284460296) | 0 s | 720 × 1280 | 8.0 s | 3 | no | diners in the orange room (faces) | portrait only |
| clip-09-enseigne-neon-nuit.mp4 | [tiktok 7716678967259974920](https://www.tiktok.com/@restauchezchiro/video/7716678967259974920) | 0 s | 576 × 720 | 9.0 s | 3 | no | lit sign at night (576 × 720) | portrait only, low resolution |
| clip-10-vue-aerienne-nuit.mp4 | [tiktok 7716687265061178631](https://www.tiktok.com/@restauchezchiro/video/7716687265061178631) | 0 s | 720 × 900 | 10.0 s | 4 | no | aerial at night, building and street | portrait 4:5 only |
| clip-11-banquet-salle.mp4 | [tiktok 7716887136208702738](https://www.tiktok.com/@restauchezchiro/video/7716887136208702738) | 0 s | 720 × 900 | 7.5 s | 3 | no | banquet hall (event dressing) | portrait 4:5 only; event, not daily life |
| clip-12-pizza-mur-fleurs.mp4 | [tiktok 7717954553995398418](https://www.tiktok.com/@restauchezchiro/video/7717954553995398418) | 1 s | 720 × 1280 | 10.0 s | 3 | no | pizza in front of the flower wall | portrait only |
| clip-13-plateau-jus.mp4 | [tiktok 7716127298994375954](https://www.tiktok.com/@restauchezchiro/video/7716127298994375954) | 0 s | 720 × 1280 | 5.0 s | 3 | no | tray of juices carried (5 s) | portrait only |
| clip-14-grill-viande-oignons.mp4 | [tiktok 7710955053426789650](https://www.tiktok.com/@restauchezchiro/video/7710955053426789650) | 2 s | 720 × 1280 | 10.0 s | 3 | no | beef and onions on an outdoor grill (place unconfirmed) | portrait only |
| clip-15-service-poisson.mp4 | [tiktok 7716559356040432904](https://www.tiktok.com/@restauchezchiro/video/7716559356040432904) | 0 s | 720 × 1280 | 10.0 s | 4 | no | waiter brings a grilled fish (face) | portrait only |
| clip-16-facade-jour.mp4 | [tiktok 7714989855821827346](https://www.tiktok.com/@restauchezchiro/video/7714989855821827346) | 0 s | 720 × 1280 | 8.0 s | 3 | no | façade by day, a pick-up parked | portrait only |
| clip-17-marmite-feu-ailerons.mp4 | [tiktok 7717285013082983681](https://www.tiktok.com/@restauchezchiro/video/7717285013082983681) | 5 s | 576 × 720 | 10.0 s | 3 | no | pot on the fire, ailerons (576 × 720) | portrait only, low resolution |
| clip-18-marmite-gombo-crabe.mp4 | [tiktok 7714341279622089992](https://www.tiktok.com/@restauchezchiro/video/7714341279622089992) | 0 s | 720 × 1280 | 9.0 s | 4 | no | gombo with crab, bubbling | portrait only |
| clip-19-sauce-gombo-mijote.mp4 | [facebook 1626599929135737](https://www.facebook.com/reel/1626599929135737) | 120 s | 1152 × 1440 | 9.0 s | 5 | no | gombo sauce bubbling with okra and crab (1152 × 1440) | portrait 4:5; a 1152 × 648 landscape crop is possible |

## Photos — TikTok photo posts (`research/media/photos/tiktok-carrousels/`)

Source of every row: the restaurant's TikTok photo post given in the second column (the event photographer's pictures). Burned-in text: « event logos top » unless stated.

| File | Post (date) | Size | Quality | Burned-in text | Close-up faces | Subject | Suggested use |
|---|---|---|---|---|---|---|---|
| tiktok_photo_7717393746748394770_01.jpg | [7717393746748394770](https://www.tiktok.com/@restauchezchiro/photo/7717393746748394770) (2026-12-09) | 1080 × 1620 | 3 | yes: event frame (logos top, Manifestation banner bottom) | no | balloon arch at the entrance, red carpet | none (event dressing) |
| tiktok_photo_7717393746748394770_02.jpg | [7717393746748394770](https://www.tiktok.com/@restauchezchiro/photo/7717393746748394770) (2026-12-09) | 1620 × 1080 | 2 | yes: event logos top only | no | balloon arch, 'Grande ouverture' banner | none |
| tiktok_photo_7717393746748394770_03.jpg | [7717393746748394770](https://www.tiktok.com/@restauchezchiro/photo/7717393746748394770) (2026-12-09) | 1620 × 1080 | 2 | yes: event logos top only | yes (small) | entrance with banners, security, car | none |
| tiktok_photo_7717393746748394770_04.jpg | [7717393746748394770](https://www.tiktok.com/@restauchezchiro/photo/7717393746748394770) (2026-12-09) | 1620 × 1080 | 4 | yes: event logos top only | no | terrace by day, lounge chairs, palms (orange balloons) | terrace (crop top) |
| tiktok_photo_7717393746748394770_05.jpg | [7717393746748394770](https://www.tiktok.com/@restauchezchiro/photo/7717393746748394770) (2026-12-09) | 1620 × 1080 | 4 | yes: event logos top only | yes (small) | terrace by day, wider, two staff | terrace (crop top) |
| tiktok_photo_7717393746748394770_06.jpg | [7717393746748394770](https://www.tiktok.com/@restauchezchiro/photo/7717393746748394770) (2026-12-09) | 1620 × 1080 | 3 | yes: event logos top only | no | terrace towards the glass doors, red carpet | entrance |
| tiktok_photo_7717393746748394770_07.jpg | [7717393746748394770](https://www.tiktok.com/@restauchezchiro/photo/7717393746748394770) (2026-12-09) | 1620 × 1080 | 4 | yes: event logos top only | no | 'Good vibes only' neon on the green wall | detail / divider |
| tiktok_photo_7717393746748394770_08.jpg | [7717393746748394770](https://www.tiktok.com/@restauchezchiro/photo/7717393746748394770) (2026-12-09) | 1620 × 1080 | 4 | yes: event logos top only | no | 'Chez Chiro' neon on the flower wall | brand detail / divider |
| tiktok_photo_7717393746748394770_09.jpg | [7717393746748394770](https://www.tiktok.com/@restauchezchiro/photo/7717393746748394770) (2026-12-09) | 1620 × 1080 | 4 | yes: event logos top only | no | 'L'harmonie du goût' neon on the flower wall | detail / their line |
| tiktok_photo_7717393746748394770_10.jpg | [7717393746748394770](https://www.tiktok.com/@restauchezchiro/photo/7717393746748394770) (2026-12-09) | 1620 × 1080 | 4 | yes: event logos top only | yes | three flower arches with neons, guests seated | room (landscape) |
| tiktok_photo_7717393746748394770_11.jpg | [7717393746748394770](https://www.tiktok.com/@restauchezchiro/photo/7717393746748394770) (2026-12-09) | 1620 × 1080 | 3 | yes: event logos top only | no | window corner, orange chairs, plant, washbasin | room |
| tiktok_photo_7717393746748394770_12.jpg | [7717393746748394770](https://www.tiktok.com/@restauchezchiro/photo/7717393746748394770) (2026-12-09) | 1620 × 1080 | 4 | yes: event logos top only | yes (small) | orange room, flower arches, one staff member | room (landscape) |
| tiktok_photo_7717393746748394770_13.jpg | [7717393746748394770](https://www.tiktok.com/@restauchezchiro/photo/7717393746748394770) (2026-12-09) | 1620 × 1080 | 4 | yes: event logos top only | no | table 12, orange chairs, close | detail / booking |
| tiktok_photo_7717393746748394770_14.jpg | [7717393746748394770](https://www.tiktok.com/@restauchezchiro/photo/7717393746748394770) (2026-12-09) | 1620 × 1080 | 5 | yes: event logos top only | no | orange velvet chairs, marble tables, flower arches, no people | room hero (landscape) |
| tiktok_photo_7717588403805555986_01.jpg | [7717588403805555986](https://www.tiktok.com/@restauchezchiro/photo/7717588403805555986) (2026-12-10) | 1620 × 1080 | 3 | yes: event logos top only | yes | guests eating at the flower wall | ambiance only with consent |
| tiktok_photo_7717588403805555986_02.jpg | [7717588403805555986](https://www.tiktok.com/@restauchezchiro/photo/7717588403805555986) (2026-12-10) | 1620 × 1080 | 3 | yes: event logos top only | yes | guests eating at the flower wall | ambiance only with consent |
| tiktok_photo_7717588403805555986_03.jpg | [7717588403805555986](https://www.tiktok.com/@restauchezchiro/photo/7717588403805555986) (2026-12-10) | 1620 × 1080 | 3 | yes: event logos top only | yes | guests eating at the flower wall | ambiance only with consent |
| tiktok_photo_7717588403805555986_04.jpg | [7717588403805555986](https://www.tiktok.com/@restauchezchiro/photo/7717588403805555986) (2026-12-10) | 1620 × 1080 | 3 | yes: event logos top only | yes | guests eating at the flower wall | ambiance only with consent |
| tiktok_photo_7717588403805555986_05.jpg | [7717588403805555986](https://www.tiktok.com/@restauchezchiro/photo/7717588403805555986) (2026-12-10) | 1620 × 1080 | 3 | yes: event logos top only | yes | guests eating at the flower wall | ambiance only with consent |
| tiktok_photo_7717588403805555986_06.jpg | [7717588403805555986](https://www.tiktok.com/@restauchezchiro/photo/7717588403805555986) (2026-12-10) | 1620 × 1080 | 3 | yes: event logos top only | yes | guests eating at the flower wall | ambiance only with consent |
| tiktok_photo_7717588403805555986_07.jpg | [7717588403805555986](https://www.tiktok.com/@restauchezchiro/photo/7717588403805555986) (2026-12-10) | 1620 × 1080 | 3 | yes: event logos top only | yes | guests eating at the flower wall | ambiance only with consent |
| tiktok_photo_7717588403805555986_08.jpg | [7717588403805555986](https://www.tiktok.com/@restauchezchiro/photo/7717588403805555986) (2026-12-10) | 1080 × 1620 | 3 | yes: event logos top only | yes | guests eating at the flower wall | ambiance only with consent |
| tiktok_photo_7717588403805555986_09.jpg | [7717588403805555986](https://www.tiktok.com/@restauchezchiro/photo/7717588403805555986) (2026-12-10) | 1620 × 1080 | 3 | yes: event logos top only | yes | guests eating at the flower wall | ambiance only with consent |
| tiktok_photo_7717596767520345352_01.jpg | [7717596767520345352](https://www.tiktok.com/@restauchezchiro/photo/7717596767520345352) (2026-12-10) | 1158 × 1080 | 3 | yes: event logos top only | no | juice fridge (sponsor) beside the green wall | none |
| tiktok_photo_7717596767520345352_02.jpg | [7717596767520345352](https://www.tiktok.com/@restauchezchiro/photo/7717596767520345352) (2026-12-10) | 1158 × 1080 | 3 | yes: event logos top only | no | juice fridge (sponsor) beside the green wall | none |
| tiktok_photo_7717653403857456392_01.jpg | [7717653403857456392](https://www.tiktok.com/@restauchezchiro/photo/7717653403857456392) (2026-12-10) | 1620 × 1080 | 4 | yes: event logos top only | no (bodies cut) | two pizzas and four juices on marble, hands | pizza / drinks (crop to the table) |
| tiktok_photo_7717653403857456392_02.jpg | [7717653403857456392](https://www.tiktok.com/@restauchezchiro/photo/7717653403857456392) (2026-12-10) | 1620 × 1080 | 4 | yes: event logos top only | no (bodies cut) | two pizzas and four juices on marble, hands | pizza / drinks (crop to the table) |
| tiktok_photo_7717743495946980626_01.jpg | [7717743495946980626](https://www.tiktok.com/@restauchezchiro/photo/7717743495946980626) (2026-12-10) | 1080 × 1620 | 3 | yes: event frame (logos top, Manifestation banner bottom) | yes | MC in blue with a microphone | none |
| tiktok_photo_7717743495946980626_02.jpg | [7717743495946980626](https://www.tiktok.com/@restauchezchiro/photo/7717743495946980626) (2026-12-10) | 1080 × 1620 | 3 | yes: event frame (logos top, Manifestation banner bottom) | yes | MC in blue with a microphone | none |
| tiktok_photo_7717743495946980626_03.jpg | [7717743495946980626](https://www.tiktok.com/@restauchezchiro/photo/7717743495946980626) (2026-12-10) | 1080 × 1620 | 3 | yes: event frame (logos top, Manifestation banner bottom) | yes | MC in blue with a microphone | none |
| tiktok_photo_7717743495946980626_04.jpg | [7717743495946980626](https://www.tiktok.com/@restauchezchiro/photo/7717743495946980626) (2026-12-10) | 1080 × 1620 | 3 | yes: event frame (logos top, Manifestation banner bottom) | yes | MC in blue with a microphone | none |
| tiktok_photo_7717743495946980626_05.jpg | [7717743495946980626](https://www.tiktok.com/@restauchezchiro/photo/7717743495946980626) (2026-12-10) | 1080 × 1620 | 3 | yes: event frame (logos top, Manifestation banner bottom) | yes | MC in blue with a microphone | none |
| tiktok_photo_7717743495946980626_06.jpg | [7717743495946980626](https://www.tiktok.com/@restauchezchiro/photo/7717743495946980626) (2026-12-10) | 1080 × 1620 | 3 | yes: event frame (logos top, Manifestation banner bottom) | yes | MC in blue with a microphone | none |
| tiktok_photo_7718009198344162568_01.jpg | [7718009198344162568](https://www.tiktok.com/@restauchezchiro/photo/7718009198344162568) (2026-12-11) | 1080 × 1620 | 4 | yes: event frame (logos top, Manifestation banner bottom) | yes | hostess in uniform (black dress, orange scarf) | team section with consent |
| tiktok_photo_7718009198344162568_02.jpg | [7718009198344162568](https://www.tiktok.com/@restauchezchiro/photo/7718009198344162568) (2026-12-11) | 1620 × 1080 | 4 | yes: event frame (logos top, Manifestation banner bottom) | yes | hostess in uniform (black dress, orange scarf) | team section with consent |
| tiktok_photo_7718009198344162568_03.jpg | [7718009198344162568](https://www.tiktok.com/@restauchezchiro/photo/7718009198344162568) (2026-12-11) | 1080 × 1620 | 4 | yes: event frame (logos top, Manifestation banner bottom) | yes | hostess in uniform (black dress, orange scarf) | team section with consent |
| tiktok_photo_7718009198344162568_04.jpg | [7718009198344162568](https://www.tiktok.com/@restauchezchiro/photo/7718009198344162568) (2026-12-11) | 1080 × 1620 | 4 | yes: event frame (logos top, Manifestation banner bottom) | yes | hostess in uniform (black dress, orange scarf) | team section with consent |
| tiktok_photo_7718009198344162568_05.jpg | [7718009198344162568](https://www.tiktok.com/@restauchezchiro/photo/7718009198344162568) (2026-12-11) | 1080 × 1620 | 4 | yes: event frame (logos top, Manifestation banner bottom) | yes | hostess in uniform (black dress, orange scarf) | team section with consent |
| tiktok_photo_7718009198344162568_06.jpg | [7718009198344162568](https://www.tiktok.com/@restauchezchiro/photo/7718009198344162568) (2026-12-11) | 1080 × 1620 | 4 | yes: event frame (logos top, Manifestation banner bottom) | yes | hostess in uniform (black dress, orange scarf) | team section with consent |
| tiktok_photo_7718009198344162568_07.jpg | [7718009198344162568](https://www.tiktok.com/@restauchezchiro/photo/7718009198344162568) (2026-12-11) | 1080 × 1620 | 4 | yes: event frame (logos top, Manifestation banner bottom) | yes | hostess in uniform (black dress, orange scarf) | team section with consent |
| tiktok_photo_7718009198344162568_08.jpg | [7718009198344162568](https://www.tiktok.com/@restauchezchiro/photo/7718009198344162568) (2026-12-11) | 1080 × 1620 | 4 | yes: event frame (logos top, Manifestation banner bottom) | yes | hostess in uniform (black dress, orange scarf) | team section with consent |

## Photos — WhatsApp (`research/media/photos/whatsapp/`)

| File | Source | Size | Quality | Burned-in text | Close-up faces | Subject | Suggested use |
|---|---|---|---|---|---|---|---|
| profile_22956499982.jpg | WhatsApp Business profile « Chez Chiro » of 56 49 99 82 ([wa.me/22956499982](https://wa.me/22956499982)) | 640 × 640 | 1 | yes (poster) | no | the « La Manifestation arrive » poster (illustration, 4–6 Dec): outdated profile picture | none |
| profile_22960408324.jpg | WhatsApp Business profile « Chez Chiro » of 60 40 83 24 ([wa.me/22960408324](https://wa.me/22960408324)) | 640 × 640 | 1 | yes (poster) | no | the same poster | none |

## Stills (`research/media/stills/`)

| File | Source (time) | Size | Quality | Burned-in text | Close-up faces | Subject | Suggested use |
|---|---|---|---|---|---|---|---|
| artiste-scene.jpg | [tiktok 7715922524663500050](https://www.tiktok.com/@restauchezchiro/video/7715922524663500050) (109 s) | 720 × 1280 | 2 | yes: event frame (logos top, Manifestation banner bottom) | yes | artist on stage | none |
| assiette-gombo-akassa.jpg | [tiktok 7717032675873262866](https://www.tiktok.com/@restauchezchiro/video/7717032675873262866) (4 s) | 720 × 1280 | 4 | no | no | gombo plate with akassa | /menu thumbnail; dish section |
| banquet-salle-large.jpg | [tiktok 7716887136208702738](https://www.tiktok.com/@restauchezchiro/video/7716887136208702738) (1 s) | 720 × 1280 | 3 | no | yes (small) | banquet hall, long tables | events / privatisation |
| banquet-table-dressee.jpg | [tiktok 7715901183424056583](https://www.tiktok.com/@restauchezchiro/video/7715901183424056583) (23 s) | 720 × 1280 | 4 | no | no | banquet table setting, red cloths | events / privatisation |
| bar-comptoir.jpg | [tiktok 7717420954757991681](https://www.tiktok.com/@restauchezchiro/video/7717420954757991681) (12 s) | 720 × 1280 | 3 | no | no | bar shelves with bottles | bar detail |
| cocktail-bar.jpg | [tiktok 7715549198229245192](https://www.tiktok.com/@restauchezchiro/video/7715549198229245192) (1 s) | 720 × 1280 | 2 | yes: event frame (logos top, Manifestation banner bottom) | yes | guest drinking a cocktail at the bar | none |
| cocktail-pizza.jpg | [tiktok 7717637857862618420](https://www.tiktok.com/@restauchezchiro/video/7717637857862618420) (69 s) | 720 × 1280 | 3 | no | no | red cocktail and pizza | drinks detail |
| cour-facade-jour.jpg | [tiktok 7713980817663528210](https://www.tiktok.com/@restauchezchiro/video/7713980817663528210) (13 s) | 576 × 1024 | 2 | yes: TikTok reply bubble | no | courtyard and façade by day (576 wide) | none |
| enseigne-neon-nuit-2.jpg | [tiktok 7715550185274871048](https://www.tiktok.com/@restauchezchiro/video/7715550185274871048) (4 s) | 720 × 1280 | 3 | yes: event frame (logos top, Manifestation banner bottom) | no | lit sign at night | night façade (crop the frame) |
| enseigne-neon-nuit.jpg | [tiktok 7716678967259974920](https://www.tiktok.com/@restauchezchiro/video/7716678967259974920) (4 s) | 576 × 1024 | 3 | yes: event frame (logos top, Manifestation banner bottom) | no | lit sign at night (576 wide) | night façade (crop the frame) |
| entree-nuit-mur-vert.jpg | [tiktok 7715813998729465089](https://www.tiktok.com/@restauchezchiro/video/7715813998729465089) (13 s) | 720 × 1280 | 3 | no | no | terrace entrance at night, green wall | terrace |
| facade-jour-angle-voiture.jpg | [tiktok 7714989855821827346](https://www.tiktok.com/@restauchezchiro/video/7714989855821827346) (2 s) | 720 × 1280 | 3 | no | no | façade by day, pick-up in front | 'Comment venir' |
| facade-jour-banniere-provisoire.jpg | [tiktok 7717040818502077703](https://www.tiktok.com/@restauchezchiro/video/7717040818502077703) (21 s) | 720 × 1280 | 2 | no | no | façade with the temporary banner | none (outdated sign) |
| facade-jour-enseigne-pose-echelle.jpg | [tiktok 7718016260277030162](https://www.tiktok.com/@restauchezchiro/video/7718016260277030162) (58 s) | 720 × 1280 | 2 | no | no | façade, sign being fixed, ladder | none |
| facade-jour-enseigne-posee.jpg | [tiktok 7718016260277030162](https://www.tiktok.com/@restauchezchiro/video/7718016260277030162) (97 s) | 720 × 1280 | 3 | no | no (small figures) | façade by day with the white script sign | 'Comment venir' (current sign) |
| fb-bar-etageres-eclairees-1080.jpg | [facebook 2048057355892620](https://www.facebook.com/reel/2048057355892620) (16 s) | 1080 × 1920 | 3 | no | no | lit bar shelves, staff and a guest from behind | bar |
| fb-client-plat-1440.jpg | [facebook 1917118402965371](https://www.facebook.com/reel/1917118402965371) (38 s) | 1440 × 2560 | 3 | yes: event frame (logos top, Manifestation banner bottom) | yes | guest eating at the table | none |
| fb-cliente-sac-livraison-1080.jpg | [facebook 2048057355892620](https://www.facebook.com/reel/2048057355892620) (23 s) | 1080 × 1920 | 3 | no | yes | customer holding the printed kraft delivery bag | delivery (with consent) |
| fb-entree-insta-zone-1440.jpg | [facebook 1602247071669954](https://www.facebook.com/reel/1602247071669954) (8 s) | 1440 × 2560 | 3 | yes: event frame (logos top, Manifestation banner bottom) | no | glass doors, 'Insta zone' sign | none |
| fb-fenetre-vegetale-couverts-1080.jpg | [facebook 2048057355892620](https://www.facebook.com/reel/2048057355892620) (9 s) | 1080 × 1920 | 4 | no | no | green window, napkins and cutlery | texture / detail |
| fb-mur-vegetal-eclaire-1080.jpg | [facebook 2048057355892620](https://www.facebook.com/reel/2048057355892620) (15.6 s) | 1080 × 1920 | 4 | no | no | lit vertical garden | texture / detail |
| fb-palmier-fauteuil-1080.jpg | [facebook 2048057355892620](https://www.facebook.com/reel/2048057355892620) (26 s) | 1080 × 1920 | 4 | no | no | palm beside an orange armchair | detail |
| fb-ruban-inauguration-1440.jpg | [facebook 1009894208854930](https://www.facebook.com/reel/1009894208854930) (22 s) | 1440 × 2560 | 3 | yes: event frame (logos top, Manifestation banner bottom) | no | ribbon with an orange bow | story ('4 décembre 2026') |
| fb-sauce-gombo-marmite-1152.jpg | [facebook 1626599929135737](https://www.facebook.com/reel/1626599929135737) (125 s) | 1152 × 1440 | 5 | no | no | gombo sauce bubbling, okra and crab (1152 × 1440) | kitchen / signature dish |
| fb-suspension-rotin-1080.jpg | [facebook 2048057355892620](https://www.facebook.com/reel/2048057355892620) (5 s) | 1080 × 1920 | 4 | no | no | rattan pendant lamp, lit | detail |
| fb-table-plats-mur-fleurs-1440.jpg | [facebook 1153431260918669](https://www.facebook.com/reel/1153431260918669) (3 s) | 1440 × 2560 | 3 | yes: event frame (logos top, Manifestation banner bottom) | yes | table of dishes at the flower wall | none |
| fb-terrasse-jour-1080.jpg | [facebook 2048057355892620](https://www.facebook.com/reel/2048057355892620) (2 s) | 1080 × 1920 | 4 | no | no | terrace by day under the pergola | terrace (portrait) |
| grill-viande-oignons.jpg | [tiktok 7710955053426789650](https://www.tiktok.com/@restauchezchiro/video/7710955053426789650) (10 s) | 720 × 1280 | 3 | no | no | beef and onions on a grill | grill (place to confirm) |
| hotesse-accueil.jpg | [tiktok 7716230227822660870](https://www.tiktok.com/@restauchezchiro/video/7716230227822660870) (5 s) | 720 × 1280 | 3 | yes: event frame (logos top, Manifestation banner bottom) | yes | hostess in uniform | team (consent) |
| igname-pilee-2.jpg | [tiktok 7718022982408359176](https://www.tiktok.com/@restauchezchiro/video/7718022982408359176) (5 s) | 720 × 1280 | 4 | no | no | igname pilée in the mortar | kitchen |
| igname-pilee-pilon.jpg | [tiktok 7714669044808371464](https://www.tiktok.com/@restauchezchiro/video/7714669044808371464) (9 s) | 720 × 1280 | 4 | no | no | pestle in the igname pilée | kitchen |
| itineraire-cest-ici.jpg | [tiktok 7714761801778416903](https://www.tiktok.com/@restauchezchiro/video/7714761801778416903) (63 s) | 720 × 1280 | 2 | yes: place labels ('C'est ici') | no | street at the turn, 'C'est ici' label | 'Comment venir' reference only |
| marmite-feu-ailerons.jpg | [tiktok 7717285013082983681](https://www.tiktok.com/@restauchezchiro/video/7717285013082983681) (20 s) | 576 × 1024 | 3 | yes: 'Restaurant Chez Chiro' label top | no | pot on the fire, ailerons (576 wide) | none (label) |
| marmite-feu-poulet.jpg | [tiktok 7716872301534252296](https://www.tiktok.com/@restauchezchiro/video/7716872301534252296) (14 s) | 720 × 1280 | 3 | yes: 'Restaurant Chez Chiro' label top | no | pot on the fire, chicken | crop under the label |
| marmite-gombo-crabe.jpg | [tiktok 7714341279622089992](https://www.tiktok.com/@restauchezchiro/video/7714341279622089992) (5 s) | 720 × 1280 | 4 | no | no | gombo with crab | kitchen |
| marmite-gombo.jpg | [tiktok 7717698282692070663](https://www.tiktok.com/@restauchezchiro/video/7717698282692070663) (7 s) | 720 × 1280 | 4 | no | no | gombo pot | kitchen |
| marmite-riz-rouge.jpg | [tiktok 7716871501693144326](https://www.tiktok.com/@restauchezchiro/video/7716871501693144326) (3 s) | 576 × 1024 | 3 | no | no | pot of riz rouge (576 wide) | kitchen |
| marmite-sauce-orange.jpg | [tiktok 7718023590901206280](https://www.tiktok.com/@restauchezchiro/video/7718023590901206280) (5 s) | 720 × 1280 | 3 | no | no | pot of orange sauce | kitchen |
| marmite-sauce-vapeur.jpg | [tiktok 7716871415563111698](https://www.tiktok.com/@restauchezchiro/video/7716871415563111698) (5 s) | 576 × 1024 | 3 | no | no | sauce pot with steam (576 wide) | kitchen |
| mur-fleurs-neon-bon-appetit.jpg | [tiktok 7717420954757991681](https://www.tiktok.com/@restauchezchiro/video/7717420954757991681) (2 s) | 720 × 1280 | 4 | no | no | flower wall with the 'bon appétit' neon | detail |
| pizza-mur-fleurs.jpg | [tiktok 7717954553995398418](https://www.tiktok.com/@restauchezchiro/video/7717954553995398418) (7 s) | 720 × 1280 | 3 | no | no | pizza in front of the flower wall | pizza (if on the menu) |
| plat-sauce-akassa.jpg | [tiktok 7715491702399716609](https://www.tiktok.com/@restauchezchiro/video/7715491702399716609) (30 s) | 720 × 1280 | 3 | yes: event frame (logos top, Manifestation banner bottom) | no | sauce with akassa | crop the banner |
| plateau-jus.jpg | [tiktok 7716127298994375954](https://www.tiktok.com/@restauchezchiro/video/7716127298994375954) (2 s) | 720 × 1280 | 3 | no | no | tray of juices | drinks |
| poisson-braise-assiette.jpg | [tiktok 7716559356040432904](https://www.tiktok.com/@restauchezchiro/video/7716559356040432904) (8 s) | 720 × 1280 | 3 | no | no | grilled fish plate | /menu thumbnail |
| poulet-friture.jpg | [tiktok 7713588667113016584](https://www.tiktok.com/@restauchezchiro/video/7713588667113016584) (9 s) | 576 × 1024 | 2 | yes: poster inset | no | chicken frying (576 wide) | none |
| riz-gras-ailerons.jpg | [tiktok 7712394134333541640](https://www.tiktok.com/@restauchezchiro/video/7712394134333541640) (7 s) | 720 × 1280 | 4 | no | no | riz gras with ailerons | /menu thumbnail |
| salle-chaises-orange.jpg | [tiktok 7717420954757991681](https://www.tiktok.com/@restauchezchiro/video/7717420954757991681) (9 s) | 720 × 1280 | 4 | no | no | orange room with chairs | room |
| salle-coin-fenetre.jpg | [tiktok 7717420954757991681](https://www.tiktok.com/@restauchezchiro/video/7717420954757991681) (16 s) | 720 × 1280 | 3 | no | no | room corner, flower panels | room |
| salle-jour-chaises-orange.jpg | [tiktok 7715800494828014866](https://www.tiktok.com/@restauchezchiro/video/7715800494828014866) (53 s) | 720 × 1280 | 3 | no | no | orange room by day | room |
| salle-soir-clients.jpg | [tiktok 7717024276284460296](https://www.tiktok.com/@restauchezchiro/video/7717024276284460296) (4 s) | 720 × 1280 | 3 | no | yes | diners in the evening | ambiance (consent) |
| salon-canapes.jpg | [tiktok 7717420954757991681](https://www.tiktok.com/@restauchezchiro/video/7717420954757991681) (23 s) | 720 × 1280 | 3 | no | no | lounge with sofas, plants | room |
| sauce-arachide-pate.jpg | [tiktok 7716316174094535943](https://www.tiktok.com/@restauchezchiro/video/7716316174094535943) (4 s) | 720 × 1280 | 3 | yes: event frame (logos top, Manifestation banner bottom) | no | sauce arachide and pâte jaune | crop the banner |
| sauce-igname-pilee.jpg | [tiktok 7717303812301769992](https://www.tiktok.com/@restauchezchiro/video/7717303812301769992) (20 s) | 720 × 1280 | 4 | no | no | sauce with igname pilée | /menu thumbnail |
| sauce-mouton-akassa.jpg | [tiktok 7712393640814906631](https://www.tiktok.com/@restauchezchiro/video/7712393640814906631) (5 s) | 720 × 1280 | 4 | no | no | sauce mouton with akassa | /menu thumbnail |
| serveur-plateau-poisson.jpg | [tiktok 7716559356040432904](https://www.tiktok.com/@restauchezchiro/video/7716559356040432904) (2 s) | 720 × 1280 | 3 | no | yes | waiter carrying a fish platter | service (consent) |
| suspension-doree.jpg | [tiktok 7717420954757991681](https://www.tiktok.com/@restauchezchiro/video/7717420954757991681) (5 s) | 720 × 1280 | 4 | no | no | gold pendant lamp | detail |
| tablee-clients-plats.jpg | [tiktok 7715868070387944711](https://www.tiktok.com/@restauchezchiro/video/7715868070387944711) (21 s) | 720 × 1280 | 2 | yes: event frame (logos top, Manifestation banner bottom) | yes | guests around a full table | none |
| terrasse-jour-fauteuils.jpg | [tiktok 7715800494828014866](https://www.tiktok.com/@restauchezchiro/video/7715800494828014866) (29 s) | 720 × 1280 | 3 | no | no | terrace armchairs by day | terrace |
| terrasse-jour-pergola.jpg | [tiktok 7715800494828014866](https://www.tiktok.com/@restauchezchiro/video/7715800494828014866) (45 s) | 720 × 1280 | 4 | no | no | terrace by day under the pergola | terrace |
| terrasse-nuit-clients.jpg | [tiktok 7717024276284460296](https://www.tiktok.com/@restauchezchiro/video/7717024276284460296) (12 s) | 720 × 1280 | 4 | no | yes (small) | terrace at night with guests | terrace at night |
| terrasse-nuit-pergola.jpg | [tiktok 7715813998729465089](https://www.tiktok.com/@restauchezchiro/video/7715813998729465089) (1 s) | 720 × 1280 | 4 | no | no | terrace at night, lit pergola | terrace at night |
| vue-aerienne-nuit-etages.jpg | [tiktok 7716676172762942727](https://www.tiktok.com/@restauchezchiro/video/7716676172762942727) (59 s) | 720 × 1280 | 3 | yes: event frame (logos top, Manifestation banner bottom) | no | building at night, floors seen from above | crop the frame |
| vue-aerienne-nuit-tapis-rouge.jpg | [tiktok 7716687265061178631](https://www.tiktok.com/@restauchezchiro/video/7716687265061178631) (3 s) | 720 × 1280 | 3 | yes: event frame (logos top, Manifestation banner bottom) | no | aerial at night, red carpet | event archive |

## TikTok videos (`research/media/videos/`)

| File | Source (date) | Size | Length | Views | Quality | Burned-in text | Close-up faces | Subject | Suggested use |
|---|---|---|---|---|---|---|---|---|---|
| tiktok_20261211_7717954553995398418.mp4 | [7717954553995398418](https://www.tiktok.com/@restauchezchiro/video/7717954553995398418) (2026-12-11) | 720 × 1280 | 16 s | 1 168 | 3 | no | no | pizza in front of the flower wall | clip-12; still pizza-mur-fleurs |
| tiktok_20261211_7718016260277030162.mp4 | [7718016260277030162](https://www.tiktok.com/@restauchezchiro/video/7718016260277030162) (2026-12-11) | 720 × 1280 | 103 s | 899 | 3 | no | no | façade by day, the sign being installed, 103 s | stills facade-jour-enseigne-* |
| tiktok_20261211_7718022982408359176.mp4 | [7718022982408359176](https://www.tiktok.com/@restauchezchiro/video/7718022982408359176) (2026-12-11) | 720 × 1280 | 15 s | 596 | 4 | no | no | igname pilée being pounded | clip-04; still igname-pilee-2 |
| tiktok_20261211_7718023590901206280.mp4 | [7718023590901206280](https://www.tiktok.com/@restauchezchiro/video/7718023590901206280) (2026-12-11) | 720 × 1280 | 17 s | 1 861 | 3 | no | no | pot of orange sauce | still marmite-sauce-orange |
| tiktok_20261211_7718024842330639634.mp4 | [7718024842330639634](https://www.tiktok.com/@restauchezchiro/video/7718024842330639634) (2026-12-11) | 720 × 1280 | 16 s | 1 557 | 3 | yes: caption / sticker | no | Tapioriz au lait (bouillie) | reference only (sticker); on the menu |
| tiktok_20261210_7717558789846748423.mp4 | [7717558789846748423](https://www.tiktok.com/@restauchezchiro/video/7717558789846748423) (2026-12-10) | 576 × 1024 | 13 s | 3 367 | 2 | yes: 'Restaurant Chez Chiro' label top | no | raw chickens | none |
| tiktok_20261210_7717616266588048648.mp4 | [7717616266588048648](https://www.tiktok.com/@restauchezchiro/video/7717616266588048648) (2026-12-10) | 720 × 1280 | 47 s | 1 871 | 2 | no | yes | guest arriving and sitting down | none |
| tiktok_20261210_7717618821913185544.mp4 | [7717618821913185544](https://www.tiktok.com/@restauchezchiro/video/7717618821913185544) (2026-12-10) | 576 × 1024 | 19 s | 1 999 | 2 | no | yes | guest in a hat at the table | none |
| tiktok_20261210_7717637857862618420.mp4 | [7717637857862618420](https://www.tiktok.com/@restauchezchiro/video/7717637857862618420) (2026-12-10) | 720 × 1280 | 101 s | 3 305 | 3 | no | no | pizza and cocktail | still cocktail-pizza |
| tiktok_20261210_7717655004986871047.mp4 | [7717655004986871047](https://www.tiktok.com/@restauchezchiro/video/7717655004986871047) (2026-12-10) | 720 × 1280 | 29 s | 2 442 | 3 | no | yes | guest reading the dine-in menu booklet | menu source (prices read from it); not for the site |
| tiktok_20261210_7717655096972053767.mp4 | [7717655096972053767](https://www.tiktok.com/@restauchezchiro/video/7717655096972053767) (2026-12-10) | 576 × 1024 | 22 s | 2 615 | 3 | no | no | pizza and cocktail | none |
| tiktok_20261210_7717676899144699143.mp4 | [7717676899144699143](https://www.tiktok.com/@restauchezchiro/video/7717676899144699143) (2026-12-10) | 720 × 1280 | 95 s | 22 700 | 3 | yes: caption / sticker | yes | décor reveal: façade, green walls, glass doors | none (handheld, red arrows drawn) |
| tiktok_20261210_7717698282692070663.mp4 | [7717698282692070663](https://www.tiktok.com/@restauchezchiro/video/7717698282692070663) (2026-12-10) | 720 × 1280 | 15 s | 4 671 | 4 | no | no | gombo pot | clip-05; still marmite-gombo |
| tiktok_20261210_7717715336593689863.mp4 | [7717715336593689863](https://www.tiktok.com/@restauchezchiro/video/7717715336593689863) (2026-12-10) | 720 × 1280 | 58 s | 36 500 | 2 | yes: TikTok reply bubble | no | sign installation | none |
| tiktok_20261209_7717285013082983681.mp4 | [7717285013082983681](https://www.tiktok.com/@restauchezchiro/video/7717285013082983681) (2026-12-09) | 576 × 1024 | 35 s | 4 335 | 3 | yes: 'Restaurant Chez Chiro' label top | no | pot on the fire with ailerons | clip-17 (label cropped) |
| tiktok_20261209_7717303812301769992.mp4 | [7717303812301769992](https://www.tiktok.com/@restauchezchiro/video/7717303812301769992) (2026-12-09) | 720 × 1280 | 47 s | 8 545 | 3 | no | no | sauce, igname pilée, cocktail | still sauce-igname-pilee |
| tiktok_20261209_7717420954757991681.mp4 | [7717420954757991681](https://www.tiktok.com/@restauchezchiro/video/7717420954757991681) (2026-12-09) | 720 × 1280 | 28 s | 41 800 | 4 | no | no | interior tour: flower wall 'bon appétit', gold pendant, room, bar, lounge, washbasins | clip-06; six interior stills |
| tiktok_20261208_7716871415563111698.mp4 | [7716871415563111698](https://www.tiktok.com/@restauchezchiro/video/7716871415563111698) (2026-12-08) | 576 × 1024 | 17 s | 3 152 | 4 | no | no | sauce pot with steam | clip-03; kitchen loop |
| tiktok_20261208_7716871501693144326.mp4 | [7716871501693144326](https://www.tiktok.com/@restauchezchiro/video/7716871501693144326) (2026-12-08) | 576 × 1024 | 5 s | 3 259 | 4 | no | no | pot of riz rouge | clip-02; kitchen loop |
| tiktok_20261208_7716872301534252296.mp4 | [7716872301534252296](https://www.tiktok.com/@restauchezchiro/video/7716872301534252296) (2026-12-08) | 720 × 1280 | 25 s | 19 700 | 4 | yes: 'Restaurant Chez Chiro' label top | no | pot on a wood fire with chicken | clip-01 (label cropped); kitchen loop |
| tiktok_20261208_7716882205519138066.mp4 | [7716882205519138066](https://www.tiktok.com/@restauchezchiro/video/7716882205519138066) (2026-12-08) | 720 × 1280 | 19 s | 2 484 | 3 | yes: event frame (logos top, Manifestation banner bottom) | no | terrace at night | none (clean version: 7715813998729465089) |
| tiktok_20261208_7716887136208702738.mp4 | [7716887136208702738](https://www.tiktok.com/@restauchezchiro/video/7716887136208702738) (2026-12-08) | 720 × 1280 | 8 s | 3 703 | 3 | yes: event frame (logos top, Manifestation banner bottom) | yes | banquet hall, wide | clip-11 (cropped); event archive |
| tiktok_20261208_7716912576659082514.mp4 | [7716912576659082514](https://www.tiktok.com/@restauchezchiro/video/7716912576659082514) (2026-12-08) | 720 × 1280 | 20 s | 14 300 | 3 | yes: event frame (logos top, Manifestation banner bottom) | yes | banquet buffet | none (1440p version on Facebook) |
| tiktok_20261208_7716925692474100999.mp4 | [7716925692474100999](https://www.tiktok.com/@restauchezchiro/video/7716925692474100999) (2026-12-08) | 720 × 1280 | 20 s | 3 508 | 2 | yes: event frame (logos top, Manifestation banner bottom) | yes | banquet montage | none |
| tiktok_20261208_7717024276284460296.mp4 | [7717024276284460296](https://www.tiktok.com/@restauchezchiro/video/7717024276284460296) (2026-12-08) | 720 × 1280 | 15 s | 6 673 | 4 | no | yes | diners in the orange room, terrace at night | clip-08; stills salle-soir-clients, terrasse-nuit-clients |
| tiktok_20261208_7717032264630111495.mp4 | [7717032264630111495](https://www.tiktok.com/@restauchezchiro/video/7717032264630111495) (2026-12-08) | 576 × 1024 | 15 s | 3 802 | 3 | yes: 'Restaurant Chez Chiro' label top | no | amiwo | none |
| tiktok_20261208_7717032675873262866.mp4 | [7717032675873262866](https://www.tiktok.com/@restauchezchiro/video/7717032675873262866) (2026-12-08) | 720 × 1280 | 10 s | 13 300 | 4 | no | no | gombo plate with akassa | still assiette-gombo-akassa; /menu thumbnail |
| tiktok_20261208_7717040818502077703.mp4 | [7717040818502077703](https://www.tiktok.com/@restauchezchiro/video/7717040818502077703) (2026-12-08) | 720 × 1280 | 47 s | 5 447 | 3 | no | no | façade with the temporary banner | still facade-jour-banniere-provisoire (outdated) |
| tiktok_20261207_7716559356040432904.mp4 | [7716559356040432904](https://www.tiktok.com/@restauchezchiro/video/7716559356040432904) (2026-12-07) | 720 × 1280 | 24 s | 23 100 | 4 | no | yes | waiter serves a grilled fish | clip-15; stills serveur-plateau-poisson, poisson-braise-assiette |
| tiktok_20261207_7716568400050294024.mp4 | [7716568400050294024](https://www.tiktok.com/@restauchezchiro/video/7716568400050294024) (2026-12-07) | 720 × 1280 | 32 s | 6 412 | 3 | yes: TikTok reply bubble | no | fish plate ('disponible au restaurant') | none |
| tiktok_20261207_7716676172762942727.mp4 | [7716676172762942727](https://www.tiktok.com/@restauchezchiro/video/7716676172762942727) (2026-12-07) | 720 × 1280 | 72 s | 2 286 | 4 | yes: event frame (logos top, Manifestation banner bottom) | yes | night tour of the building | still vue-aerienne-nuit-etages (banner) |
| tiktok_20261207_7716678967259974920.mp4 | [7716678967259974920](https://www.tiktok.com/@restauchezchiro/video/7716678967259974920) (2026-12-07) | 576 × 1024 | 19 s | 2 959 | 3 | yes: event frame (logos top, Manifestation banner bottom) | no | lit 'Chez Chiro' sign at night | clip-09 (cropped); still enseigne-neon-nuit |
| tiktok_20261207_7716687265061178631.mp4 | [7716687265061178631](https://www.tiktok.com/@restauchezchiro/video/7716687265061178631) (2026-12-07) | 720 × 1280 | 24 s | 2 275 | 4 | yes: event frame (logos top, Manifestation banner bottom) | no | aerial view at night | clip-10 (cropped); still vue-aerienne-nuit-tapis-rouge |
| tiktok_20261207_7716687588932848914.mp4 | [7716687588932848914](https://www.tiktok.com/@restauchezchiro/video/7716687588932848914) (2026-12-07) | 720 × 1280 | 41 s | 2 566 | 3 | yes: event frame (logos top, Manifestation banner bottom) | yes | band on stage | event archive |
| tiktok_20261206_7716125150982278408.mp4 | [7716125150982278408](https://www.tiktok.com/@restauchezchiro/video/7716125150982278408) (2026-12-06) | 720 × 1280 | 96 s | 78 400 | 2 | no | yes | guest in pink on the rooftop | none |
| tiktok_20261206_7716127298994375954.mp4 | [7716127298994375954](https://www.tiktok.com/@restauchezchiro/video/7716127298994375954) (2026-12-06) | 720 × 1280 | 5 s | 5 229 | 4 | no | no | tray of juices 'Le goût de la réussite' | clip-13; still plateau-jus |
| tiktok_20261206_7716136143942634759.mp4 | [7716136143942634759](https://www.tiktok.com/@restauchezchiro/video/7716136143942634759) (2026-12-06) | 720 × 1280 | 53 s | 14 100 | 2 | no | yes | banquet buffet, guests serving themselves | none |
| tiktok_20261206_7716230227822660870.mp4 | [7716230227822660870](https://www.tiktok.com/@restauchezchiro/video/7716230227822660870) (2026-12-06) | 720 × 1280 | 13 s | 5 737 | 3 | yes: event frame (logos top, Manifestation banner bottom) | yes | hostess portrait | team section only with consent |
| tiktok_20261206_7716316174094535943.mp4 | [7716316174094535943](https://www.tiktok.com/@restauchezchiro/video/7716316174094535943) (2026-12-06) | 720 × 1280 | 41 s | 3 490 | 3 | yes: event frame (logos top, Manifestation banner bottom) | no | sauce arachide with pâte jaune | still sauce-arachide-pate (banner) |
| tiktok_20261206_7716316478399712519.mp4 | [7716316478399712519](https://www.tiktok.com/@restauchezchiro/video/7716316478399712519) (2026-12-06) | 720 × 1280 | 24 s | 4 497 | 2 | yes: event frame (logos top, Manifestation banner bottom) | no | LED screen set-up | none |
| tiktok_20261206_7716326783733255442.mp4 | [7716326783733255442](https://www.tiktok.com/@restauchezchiro/video/7716326783733255442) (2026-12-06) | 720 × 1280 | 50 s | 5 595 | 2 | yes: event frame (logos top, Manifestation banner bottom) | yes | woman eating | none |
| tiktok_20261206_7716328122714492167.mp4 | [7716328122714492167](https://www.tiktok.com/@restauchezchiro/video/7716328122714492167) (2026-12-06) | 720 × 1280 | 74 s | 3 447 | 3 | yes: event frame (logos top, Manifestation banner bottom) | yes | terrace guests | none |
| tiktok_20261205_7715602913527074054.mp4 | [7715602913527074054](https://www.tiktok.com/@restauchezchiro/video/7715602913527074054) (2026-12-05) | 720 × 1280 | 47 s | 13 600 | 3 | yes: event frame (logos top, Manifestation banner bottom) | yes | rooftop concert seen from above | event archive |
| tiktok_20261205_7715800494828014866.mp4 | [7715800494828014866](https://www.tiktok.com/@restauchezchiro/video/7715800494828014866) (2026-12-05) | 720 × 1280 | 65 s | 6 792 | 4 | no | no | terrace and room by day | stills terrasse-jour-*, salle-jour-chaises-orange |
| tiktok_20261205_7715813998729465089.mp4 | [7715813998729465089](https://www.tiktok.com/@restauchezchiro/video/7715813998729465089) (2026-12-05) | 720 × 1280 | 22 s | 6 039 | 4 | no | no | terrace at night and the entrance | clip-07; stills terrasse-nuit-pergola, entree-nuit-mur-vert |
| tiktok_20261205_7715868070387944711.mp4 | [7715868070387944711](https://www.tiktok.com/@restauchezchiro/video/7715868070387944711) (2026-12-05) | 720 × 1280 | 38 s | 9 587 | 3 | yes: event frame (logos top, Manifestation banner bottom) | yes | table of guests eating | still tablee-clients-plats (banner) |
| tiktok_20261205_7715868990614113588.mp4 | [7715868990614113588](https://www.tiktok.com/@restauchezchiro/video/7715868990614113588) (2026-12-05) | 720 × 1280 | 36 s | 8 968 | 3 | yes: event frame (logos top, Manifestation banner bottom) | yes | room on opening day | none |
| tiktok_20261205_7715901183424056583.mp4 | [7715901183424056583](https://www.tiktok.com/@restauchezchiro/video/7715901183424056583) (2026-12-05) | 720 × 1280 | 52 s | 9 582 | 4 | yes: event frame (logos top, Manifestation banner bottom) | no | Banquet Royal table setting | still banquet-table-dressee (frame without banner) |
| tiktok_20261205_7715922524663500050.mp4 | [7715922524663500050](https://www.tiktok.com/@restauchezchiro/video/7715922524663500050) (2026-12-05) | 720 × 1280 | 249 s | 78 400 | 3 | yes: event frame (logos top, Manifestation banner bottom) | yes | artist on stage, 249 s | event archive |
| tiktok_20261204_7715373014048574738.mp4 | [7715373014048574738](https://www.tiktok.com/@restauchezchiro/video/7715373014048574738) (2026-12-04) | 720 × 1280 | 69 s | 72 600 | 4 | yes: event frame (logos top, Manifestation banner bottom) | yes | 'Action de grâce' décor reveal | event archive |
| tiktok_20261204_7715416773402660114.mp4 | [7715416773402660114](https://www.tiktok.com/@restauchezchiro/video/7715416773402660114) (2026-12-04) | 720 × 1280 | 52 s | 129 600 | 4 | yes: event frame (logos top, Manifestation banner bottom) | yes | aerial: façade, crowd, red carpet | event archive; aerial idea for a reshoot |
| tiktok_20261204_7715432639108254984.mp4 | [7715432639108254984](https://www.tiktok.com/@restauchezchiro/video/7715432639108254984) (2026-12-04) | 720 × 1280 | 33 s | 27 000 | 3 | yes: event frame (logos top, Manifestation banner bottom) | yes | hostess, façade by day | none |
| tiktok_20261204_7715462305567264001.mp4 | [7715462305567264001](https://www.tiktok.com/@restauchezchiro/video/7715462305567264001) (2026-12-04) | 720 × 1280 | 75 s | 73 800 | 2 | yes: event frame (logos top, Manifestation banner bottom) | yes | greetings at the door | none |
| tiktok_20261204_7715490674828709127.mp4 | [7715490674828709127](https://www.tiktok.com/@restauchezchiro/video/7715490674828709127) (2026-12-04) | 720 × 1280 | 47 s | 17 500 | 3 | yes: event frame (logos top, Manifestation banner bottom) | yes | walk past the flower wall and the bar | none (better clean tours exist) |
| tiktok_20261204_7715491030304328978.mp4 | [7715491030304328978](https://www.tiktok.com/@restauchezchiro/video/7715491030304328978) (2026-12-04) | 720 × 1280 | 16 s | 28 100 | 2 | yes: event frame (logos top, Manifestation banner bottom) | yes | guest celebrities | none |
| tiktok_20261204_7715491702399716609.mp4 | [7715491702399716609](https://www.tiktok.com/@restauchezchiro/video/7715491702399716609) (2026-12-04) | 720 × 1280 | 40 s | 16 800 | 3 | yes: event frame (logos top, Manifestation banner bottom) | no | plates on the table | still plat-sauce-akassa (banner) |
| tiktok_20261204_7715548469154434322.mp4 | [7715548469154434322](https://www.tiktok.com/@restauchezchiro/video/7715548469154434322) (2026-12-04) | 720 × 1280 | 15 s | 62 000 | 3 | yes: event frame (logos top, Manifestation banner bottom) | yes | celebrity arrival | none |
| tiktok_20261204_7715549198229245192.mp4 | [7715549198229245192](https://www.tiktok.com/@restauchezchiro/video/7715549198229245192) (2026-12-04) | 720 × 1280 | 20 s | 14 700 | 3 | yes: event frame (logos top, Manifestation banner bottom) | yes | cocktail, beer, menu at the bar | still cocktail-bar (banner) |
| tiktok_20261204_7715550185274871048.mp4 | [7715550185274871048](https://www.tiktok.com/@restauchezchiro/video/7715550185274871048) (2026-12-04) | 720 × 1280 | 60 s | 17 000 | 4 | yes: event frame (logos top, Manifestation banner bottom) | no | neon sign, totem, aerial at night | still enseigne-neon-nuit-2 (banner); night façade |
| tiktok_20261204_7715599370124676360.mp4 | [7715599370124676360](https://www.tiktok.com/@restauchezchiro/video/7715599370124676360) (2026-12-04) | 720 × 1280 | 44 s | 9 577 | 3 | yes: event frame (logos top, Manifestation banner bottom) | no | totem sign and the room | none |
| tiktok_20261203_7714989855821827346.mp4 | [7714989855821827346](https://www.tiktok.com/@restauchezchiro/video/7714989855821827346) (2026-12-03) | 720 × 1280 | 14 s | 15 200 | 3 | no | no | façade by day with a pick-up | clip-16; still facade-jour-angle-voiture |
| tiktok_20261202_7714669044808371464.mp4 | [7714669044808371464](https://www.tiktok.com/@restauchezchiro/video/7714669044808371464) (2026-12-02) | 720 × 1280 | 13 s | 125 200 | 4 | no | no | igname pilée being pounded | still igname-pilee-pilon; kitchen loop |
| tiktok_20261202_7714674395851017479.mp4 | [7714674395851017479](https://www.tiktok.com/@restauchezchiro/video/7714674395851017479) (2026-12-02) | 720 × 1280 | 69 s | 54 000 | 2 | no | yes | security team arrival, façade, courtyard | none |
| tiktok_20261202_7714677190020844801.mp4 | [7714677190020844801](https://www.tiktok.com/@restauchezchiro/video/7714677190020844801) (2026-12-02) | 720 × 1280 | 96 s | 24 800 | 2 | no | yes | security team in the courtyard | none |
| tiktok_20261202_7714761801778416903.mp4 | [7714761801778416903](https://www.tiktok.com/@restauchezchiro/video/7714761801778416903) (2026-12-02) | 720 × 1280 | 91 s | 98 100 | 3 | yes: place labels ('C'est ici') | no | drive from Carrefour Tankpè to the door (Boutique GMP, Pharmacie Shilo, 'C'est ici') | 'Comment venir' steps; still itineraire-cest-ici |
| tiktok_20261201_7714282254490553607.mp4 | [7714282254490553607](https://www.tiktok.com/@restauchezchiro/video/7714282254490553607) (2026-12-01) | 576 × 1024 | 11 s | 3 219 | 3 | yes: caption / sticker | no | gombo plate, '3500f' sticker | price reference only |
| tiktok_20261201_7714341279622089992.mp4 | [7714341279622089992](https://www.tiktok.com/@restauchezchiro/video/7714341279622089992) (2026-12-01) | 720 × 1280 | 10 s | 21 000 | 4 | no | no | gombo pot with crab | clip-18; kitchen loop |
| tiktok_20261130_7713980817663528210.mp4 | [7713980817663528210](https://www.tiktok.com/@restauchezchiro/video/7713980817663528210) (2026-11-30) | 576 × 1024 | 23 s | 4 039 | 3 | yes: TikTok reply bubble | no | courtyard and façade by day | still cour-facade-jour |
| tiktok_20261129_7713588667113016584.mp4 | [7713588667113016584](https://www.tiktok.com/@restauchezchiro/video/7713588667113016584) (2026-11-29) | 576 × 1024 | 16 s | 2 170 | 3 | yes: poster inset | no | frying chicken | still poulet-friture (poster inset, crop) |
| tiktok_20261129_7713588891827129607.mp4 | [7713588891827129607](https://www.tiktok.com/@restauchezchiro/video/7713588891827129607) (2026-11-29) | 576 × 1024 | 16 s | 1 794 | 2 | yes: poster inset | no | takeaway boxes | none |
| tiktok_20261126_7712391612659256583.mp4 | [7712391612659256583](https://www.tiktok.com/@restauchezchiro/video/7712391612659256583) (2026-11-26) | 720 × 1280 | 17 s | 84 600 | 3 | yes: caption / sticker | no | cassoulet pot with chezchiro.com label | none (text on image) |
| tiktok_20261126_7712393640814906631.mp4 | [7712393640814906631](https://www.tiktok.com/@restauchezchiro/video/7712393640814906631) (2026-11-26) | 720 × 1280 | 15 s | 3 808 | 4 | no | no | sauce mouton with akassa | still sauce-mouton-akassa; /menu thumbnail |
| tiktok_20261126_7712394134333541640.mp4 | [7712394134333541640](https://www.tiktok.com/@restauchezchiro/video/7712394134333541640) (2026-11-26) | 720 × 1280 | 16 s | 1 073 | 4 | no | no | riz gras with ailerons | still riz-gras-ailerons; /menu thumbnail |
| tiktok_20261126_7712400128623136018.mp4 | [7712400128623136018](https://www.tiktok.com/@restauchezchiro/video/7712400128623136018) (2026-11-26) | 576 × 1024 | 25 s | 1 717 | 2 | yes: TikTok reply bubble + yes: caption / sticker | no | ailerons and phone number | none |
| tiktok_20261125_7712047269926735112.mp4 | [7712047269926735112](https://www.tiktok.com/@restauchezchiro/video/7712047269926735112) (2026-11-25) | 720 × 1280 | 10 s | 2 599 | 2 | yes: TikTok reply bubble + yes: poster inset | no | fish on the grill | none |
| tiktok_20261122_7710923762069179700.mp4 | [7710923762069179700](https://www.tiktok.com/@restauchezchiro/video/7710923762069179700) (2026-11-22) | 720 × 1280 | 20 s | 967 | 2 | yes: caption / sticker | no | frying chicken, 'Bientôt 3M' sticker | none |
| tiktok_20261122_7710955053426789650.mp4 | [7710955053426789650](https://www.tiktok.com/@restauchezchiro/video/7710955053426789650) (2026-11-22) | 720 × 1280 | 19 s | 46 800 | 3 | no | no | outdoor grill, beef and onions (place unclear) | clip-14; grill loop if the place is confirmed |
| tiktok_20261118_7709461224324353298.mp4 | [7709461224324353298](https://www.tiktok.com/@restauchezchiro/video/7709461224324353298) (2026-11-18) | 576 × 1024 | 15 s | 5 868 | 3 | yes: caption / sticker | no | Tapioriz au lait (bouillie), pre-opening | reference only (sticker); on the menu |

## Facebook reels (`research/media/videos/`)

| File | Source (date) | Size | Length | Views | Quality | Burned-in text | Close-up faces | Subject | Suggested use |
|---|---|---|---|---|---|---|---|---|---|
| facebook_20261210_2048057355892620.mp4 | [2048057355892620](https://www.facebook.com/reel/2048057355892620) (2026-12-10) | 1080 × 1920 | 28 s | 30K | 4 | no | yes (one customer) | clean venue tour: terrace by day, rattan pendant, green window, washbasin, lit bar shelves, Snapchat zone, customer with a kraft delivery bag, palm | six fb-* stills at 1080 × 1920; best tour source |
| facebook_20261210_2130753397549356.mp4 | [2130753397549356](https://www.facebook.com/reel/2130753397549356) (2026-12-10) | 720 × 1280 | 28 s | 4K | 4 | no | no | interior tour '8h à 02h en semaine, 05h le week-end' (= TikTok 7717420954757991681) | same as clip-06 source |
| facebook_20261209_1828501335030251.mp4 | [1828501335030251](https://www.facebook.com/reel/1828501335030251) (2026-12-09) | 720 × 1280 | 15 s | 10K | 4 | no | yes | diners in the orange room, terrace at night (= TikTok 7717024276284460296) | same as clip-08 source |
| facebook_20261208_1142191291757187.mp4 | [1142191291757187](https://www.facebook.com/reel/1142191291757187) (2026-12-08) | 1440 × 2560 | 20 s | 12K | 3 | yes: event frame (logos top, Manifestation banner bottom) | yes | Banquet Royal buffet montage | none |
| facebook_20261208_1868710554549595.mp4 | [1868710554549595](https://www.facebook.com/reel/1868710554549595) (2026-12-08) | 576 × 1024 | 61 s | 4.3K | 2 | yes: videographer watermark | yes | 'La manifestation est terminée' recap, interviews, night façade | none |
| facebook_20261207_1740123741045784.mp4 | [1740123741045784](https://www.facebook.com/reel/1740123741045784) (2026-12-07) | 1152 × 2048 | 36 s | 10K | 2 | yes: videographer watermark | yes | artist arrival and stage | none |
| facebook_20261207_1747276763656622.mp4 | [1747276763656622](https://www.facebook.com/reel/1747276763656622) (2026-12-07) | 1088 × 1936 | 22 s | 7.2K | 2 | yes: event frame (logos top, Manifestation banner bottom) | yes | guests dancing | none |
| facebook_20261206_1174004105064548.mp4 | [1174004105064548](https://www.facebook.com/reel/1174004105064548) (2026-12-06) | 720 × 1280 | 9 s | 2.8K | 1 | no | yes | banquet table under stage lights | none (dark) |
| facebook_20261206_1602247071669954.mp4 | [1602247071669954](https://www.facebook.com/reel/1602247071669954) (2026-12-06) | 1440 × 2560 | 10 s | 8.5K | 3 | yes: event frame (logos top, Manifestation banner bottom) | no | guests entering through the glass doors, 'Insta zone' | still fb-entree-insta-zone-1440 (banner) |
| facebook_20261206_2252724242336407.mp4 | [2252724242336407](https://www.facebook.com/reel/2252724242336407) (2026-12-06) | 720 × 1280 | 45 s | 11K | 2 | no | yes | Banquet Royal buffet at night | none |
| facebook_20261205_1101537719585889.mp4 | [1101537719585889](https://www.facebook.com/reel/1101537719585889) (2026-12-05) | 720 × 1280 | 60 s | 3.9K | 3 | yes: event frame (logos top, Manifestation banner bottom) | yes | 'Trois ambiances' caption; band on stage at night | none |
| facebook_20261205_1153431260918669.mp4 | [1153431260918669](https://www.facebook.com/reel/1153431260918669) (2026-12-05) | 1440 × 2560 | 54 s | 30K | 3 | yes: event frame (logos top, Manifestation banner bottom) | yes | table at the flower wall: sauces, pâte, drinks; 'Tapez Chez Chiro sur Google Maps' | still fb-table-plats-mur-fleurs-1440 (banner) |
| facebook_20261205_1917118402965371.mp4 | [1917118402965371](https://www.facebook.com/reel/1917118402965371) (2026-12-05) | 1440 × 2560 | 47 s | 29K | 3 | yes: event frame (logos top, Manifestation banner bottom) | yes | guest arrives, orders from the booklet, eats | still fb-client-plat-1440 (banner) |
| facebook_20261204_1009894208854930.mp4 | [1009894208854930](https://www.facebook.com/reel/1009894208854930) (2026-12-04) | 1440 × 2560 | 50 s | 87K | 3 | yes: event frame (logos top, Manifestation banner bottom) | yes | ribbon cutting, speeches, crowd | still fb-ruban-inauguration-1440 (banner); story section only |
| facebook_20261204_1184674877314764.mp4 | [1184674877314764](https://www.facebook.com/reel/1184674877314764) (2026-12-04) | 1152 × 2048 | 75 s | 39K | 2 | yes: event frame (logos top, Manifestation banner bottom) | yes | arrivals inside, 'LinkedIn zone' sign | none |
| facebook_20261204_2021610655178423.mp4 | [2021610655178423](https://www.facebook.com/reel/2021610655178423) (2026-12-04) | 1440 × 2560 | 28 s | 41K | 2 | yes: event frame (logos top, Manifestation banner bottom) | yes | celebrity arrival on the red carpet | none |
| facebook_20261014_1626599929135737.mp4 | [1626599929135737](https://www.facebook.com/reel/1626599929135737) (2026-10-14) | 1152 × 2048 | 138 s | 129K | 4 | yes: caption / sticker | no | 'Préparation de la sauce gombo' (14 Oct, pre-opening kitchen) | clip-19 (caption cropped); still fb-sauce-gombo-marmite-1152 |

## Top 10 photos (ranked, strict)

Judged for a premium, photo-led site. Nothing scores 5 without a crop: the photographer's pictures carry the event logos, and the video frames stop at 720–1152px wide.

| Rank | File | Size | Why | What it needs |
|---|---|---|---|---|
| 1 | photos/tiktok-carrousels/tiktok_photo_7717393746748394770_14.jpg | 1620 × 1080 | The room at its best: orange velvet chairs, black marble, flower arches, warm light, nobody in frame | Crop the logos (top ~16 %), about 1620 × 880 left; ask for the clean original |
| 2 | photos/tiktok-carrousels/tiktok_photo_7717393746748394770_08.jpg | 1620 × 1080 | « Chez Chiro » neon on the flower wall: the brand inside the room | Crop the logos (top left) |
| 3 | stills/fb-sauce-gombo-marmite-1152.jpg | 1152 × 1440 | The sharpest food image: gombo bubbling with okra and crab, no text | None; medium size (half width on desktop) |
| 4 | photos/tiktok-carrousels/tiktok_photo_7717393746748394770_10.jpg | 1620 × 1080 | The three flower arches with their neons (« bon appétit », « Chez Chiro », « L'harmonie du goût ») | Crop the logos; three guests seated (faces, consent) |
| 5 | photos/tiktok-carrousels/tiktok_photo_7717393746748394770_04.jpg | 1620 × 1080 | Terrace by day: lounge chairs, palms, pergola | Crop the logos; orange balloons are event dressing |
| 6 | photos/tiktok-carrousels/tiktok_photo_7717653403857456392_01.jpg | 1620 × 1080 | Two pizzas and four juices on marble: the only good table shot | Crop tight to the table (guests' bodies at the edges) |
| 7 | photos/tiktok-carrousels/tiktok_photo_7717393746748394770_13.jpg | 1620 × 1080 | Table 12 between orange chairs: a calm detail for booking | Crop the logos |
| 8 | photos/tiktok-carrousels/tiktok_photo_7717393746748394770_09.jpg | 1620 × 1080 | « L'harmonie du goût » neon: their own line, ready for a section | Crop the logos |
| 9 | stills/fb-terrasse-jour-1080.jpg | 1080 × 1920 | Terrace under the pergola by day, clean, portrait | Portrait use only |
| 10 | stills/assiette-gombo-akassa.jpg | 720 × 1280 | The best plated dish (gombo with akassa), no text | Small only (≤ 360px wide at 2×) |

Next in line: tiktok_photo_7717393746748394770_07.jpg (« Good vibes only »), _12 (room with a staff member), fb-suspension-rotin-1080, fb-mur-vegetal-eclaire-1080, sauce-mouton-akassa, riz-gras-ailerons.

## Top 5 clips (ranked, strict)

| Rank | File | Size | Why | Use |
|---|---|---|---|---|
| 1 | clip-19-sauce-gombo-mijote.mp4 | 1152 × 1440, 9 s | Sharpest, cleanest food motion; loops well (bubbling) | Portrait / 4:5 panel; the only clip with a usable 16:9 crop (1152 × 648) |
| 2 | clip-01-marmite-feu-poulet.mp4 | 720 × 900, 10 s | Wood fire, flames, chicken simmering: « fait maison » in one shot | 4:5 panel, phone hero |
| 3 | clip-07-terrasse-nuit.mp4 | 720 × 1280, 9 s | The lit terrace at night: the new place as a place to go out | Portrait panel, phone hero |
| 4 | clip-04-igname-pilee.mp4 | 720 × 1280, 8 s | The pestle in the igname pilée: gesture, texture, local | Portrait panel |
| 5 | clip-10-vue-aerienne-nuit.mp4 | 720 × 900, 10 s | The building at night from above: the only aerial | 4:5 panel (event night: crowd and lights visible) |

All five are portrait. None works as a full-width landscape background on desktop (see « What's missing »).

## Behind a login, or not downloaded

- **Facebook photo posts** (the event photographer's full sets on the Page): every photo page sends a logged-out visitor to « Log into Facebook » (example: facebook.com/photo/?fbid=1623790722881406&set=a.1145607594033057). Not downloaded. The best of them reached TikTok as the six photo posts above, with the logos burned in.
- **The photographer's originals** (no logos, full resolution): not public. Ask the owner.
- **Instagram** (@restauchezchiro): 216 followers, 9 posts, nothing from the new place. Not downloaded.
- **Google Maps listing photos**: 5 items, none of the new place (two customer dish photos from June 2024 and January 2026, already in `research/archive-2026-10/raw-images/maps/`, plus three cartoon images or videos). Nothing new to download.
- **Ten Facebook reels skipped** (public, 576–720p, no better than the TikTok copies; the download hit its time limit and these were the lowest priority): 2218135272413235 (Banquet Royal décor), 2444228406326589 (hostesses at their post), 2034640794122744 (« Il y a des choses qu'on ne peut pas vous faire ressentir à travers un écran »), 1568231978660570 (« Ce restaurant, on l'a ouvert pour vous »), 2647267635791491 (« En famille, entre amis ou solo »), 1885019069583992 (« On a pensé à tout »), 1177562658554391 (« Ces sourires qu'on imaginait autrefois »), 1412478551040741 (kitchen equipment partner, 5 min), 2195763394680735 (the painter, 6 min), 1811663526831260 (cleaning partner, 5 min). All at facebook.com/reel/<id>.
- **Older TikTok videos** (before 18 Nov 2026: Food Challenges, festivals, « Chez Chiro Talk »): not downloaded this round; they show the delivery years, not the new place.

## What's missing (for an immersive, photo-led site)

- **A landscape hero.** No horizontal video exists, and every photo of the room carries the event logos. A desktop full-bleed hero needs either the photographer's clean originals or a new shoot (or the Higgsfield round, if Aristote decides so).
- **Dish photography.** The plates exist only as phone video frames (720px wide, handheld, mixed light). No studio or clean top-down photo of the signatures (gombo, sauce mouton, riz gras, poulet braisé, igname pilée, choukouya).
- **The new place in daily life.** Almost everything is the opening weekend: balloons, red carpet, banners, celebrities. Few shots of an ordinary lunch or evening.
- **Drinks.** A few cocktails and juices in passing; no drinks menu and no clean cocktail photo.
- **The three levels.** The caption names a ground floor, a cosy first floor and a rooftop; we have the ground floor and the terrace, the rooftop only at night during the concert, and no clear view of the first floor.
- **The team.** The hostess portraits are good but carry the event banner; no kitchen team, no portrait of the founder.
- **Night exterior without the event.** The lit sign at night exists only with the event frame or at 576px.
