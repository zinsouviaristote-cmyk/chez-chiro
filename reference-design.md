# Chez Chiro — Design system (R3 /menu and R2, 15 Dec 2026; R1, 14 Dec 2026)

> « Du virtuel au réel » : the restaurant that two million people watched on their phones now has a room. The site carries that move from the vertical phone screen to the real place, night and day, dark bands and white rooms.

**R2 in one paragraph.** Aristote kept six R1 sections as they are (L'histoire, la galerie, Réserver, L'ouverture, « Nous trouver » and, lightly adjusted, La cuisine) and asked for the rest anew: a header that never hides, one full-bleed hero, **orange used as a surface** (three bands), a new guests section, side-by-side levels, wider reviews, an orange closing band and a simpler footer. The tokens, type and components below are unchanged unless marked R2.

**Case 2.** The logo and the two colours of the brand are kept: orange `#E7641B` and anthracite `#272928`, measured on the façade, the velvet chairs and the uniforms (research/BRIEF.md §8). The October cream and brown were ours, taken from an event poster: dropped. Typography and structure come from the four references below. The neon script « Chez Chiro » is not rebuilt as a font: it appears only in their photos and clips.

**References** (`reference-design/`, used as inspiration, never as templates; none of their names, logos, imagery or colours):

| Reference | What we take | What we leave |
|---|---|---|
| **Krea** | Centred hero headline over full-bleed media, tight negative tracking, pill buttons, hovers as clean colour shifts | Uppercase eyebrows, its blue/violet accents, gradient tiles |
| **Morphic** | Two-tone headlines (line 1 full colour, line 2 muted), the borderless two-row media showcase, horizontal card rows with round arrow buttons, ~96px section gaps, ~10px media radius | Its 7px buttons (we use pills), its two-column hero (our hero is centred, as Krea's), its violet |
| **Wonder** | The rhythm of full-bleed dark bands against light sections; small mono labels for practical facts only (hours, levels, dates, prices), never as eyebrows | Its bone ground #F7F6F5 (we use pure white), its 64px section gap, Martian Mono, its 4px images |
| **Circle** | A clean white UI panel with 1px hairlines, pill controls (tabs, inputs, chips) and a whisper shadow, crisp against the page: our booking panel | Its 32px panels on dark, product screenshots, its blue |

**Corrections to the brief's reference lock** (read in the files): Morphic's buttons are 7px rectangles, not pills, and its hero is two-column; Krea's cards are 8px; Wonder's light ground is bone #F7F6F5 and its gap 64px; Circle's panel radius is 24px with a 1px #E4E7EB border and `rgba(169,169,169,.08)` shadow. We keep: pills everywhere for actions and controls (Krea + Circle), 10px media and 16px cards (Morphic), 24px panel (Circle), 96px desktop gaps (Morphic + Krea), pure white light sections.

**Rejected outright:** violet, plum, blue, pastels; gradient buttons; aurora or radial glows; meshes; glowing hovers; squiggles; device frames; screenshots; uppercase eyebrows above headings; serif + italic accent words. Nothing from the retired October « Uber » look (Figtree, cream/brown, rotating orange word, proof bar, WhatsApp chat card, timeline).

---

## 1. Typography

**Instrument Sans** (Google Fonts, OFL, variable wght 400–700, via `next/font`), for everything. **Azeret Mono** 500 for facts only.

Compared on `screenshots/r1/fonts.png` against Inter as the baseline:

| Candidate | Verdict |
|---|---|
| **Instrument Sans** ✔ | Close to Inter / Suisse in proportion, with more character: a narrower, sharper « a », « t » and « f » with angled terminals, a tall x-height that stays crisp at 96px with −0.045em. Never used in this campaign. One variable file (wght axis only; the wdth axis is not loaded, −40 KB). |
| Onest | Friendly and rounded; at display size it reads like an app UI, closer to Inter than we want. |
| Host Grotesk | Plainer, its display weights feel generic next to the neon photos. |
| (excluded) | Hanken Grotesk, Schibsted Grotesk, Inter Tight, Albert Sans, Geist, Figtree, Plus Jakarta Sans, Outfit, Work Sans: already used in the campaign. |

**Mono:** Azeret Mono 500 (Google, OFL), a wide Swiss-style mono like Wonder's labels, never used before; JetBrains Mono (too technical) and IBM Plex Mono (too narrow) compared. Loaded with `preload: false` (labels are never the LCP).

| Role | Size (390 → 1440) | Weight | Tracking | Leading |
|---|---|---|---|---|
| H1 (hero) | 44 → 104px, `clamp(2.75rem, 1.6rem + 5.2vw, 6.5rem)` | 600 | −0.045em | 0.98 |
| H2 (section, two-tone) | 34 → 64px, `clamp(2.125rem, 1.5rem + 2.8vw, 4rem)` | 600 | −0.04em | 1.02 |
| H3 (card, step) | 22 → 28px | 600 | −0.025em | 1.15 |
| Lead | 18 → 20px | 400 | −0.005em | 1.5 |
| Body | 16 → 17px | 400 | 0 | 1.55 |
| Button label | 19px | 700 | −0.01em | 1 |
| Mono fact label | 12px | 500 | +0.06em, uppercase | 1.4 |

Two-tone headings: every H2 is two set lines, the first in full colour, the second muted (`#878A88` on white, `#6E7270` on night, both ≥ 3:1 as large text). Line 2 fills to full colour as the heading crosses the screen (§6).

---

## 2. Colour roles

| Token | Hex | Role |
|---|---|---|
| `--night` | `#101211` | Dark bands (hero, Le lieu, la galerie, l'ouverture), mobile panel. Anthracite deepened (same hue, lightness 7 %) |
| `--char` | `#1B1D1C` | Raised dark surfaces: venue index, TikTok frames |
| `--anthracite` | `#272928` | Text on white; the footer ground; dark pills on white |
| `--white` | `#FFFFFF` | Light sections, the booking panel |
| `--mist` | `#F4F4F3` | Inputs, chips and segmented tracks on white; /menu soft surface |
| `--line` | `#E6E7E6` | Hairlines on white |
| `--line-night` | `rgb(255 255 255 / .12)` | Hairlines on night |
| `--muted` | `#5E6260` | Secondary text on white |
| `--muted-night` | `#A3A6A4` | Secondary text on night |
| `--tone2` / `--tone2-night` | `#878A88` / `#6E7270` | Line 2 of the two-tone headings (large text only) |
| `--orange` | `#E7641B` | The one accent: filled buttons, active states, the venue progress line, the map pin, large orange text on night |
| `--orange-press` | `#C9531A` | The circle that fills a pressed / hovered orange button |
| `--orange-light` (R2) | `#F07A35` | The current link in the anthracite header and mobile panel; footer link hover |
| Orange as a surface (R2) | `#E7641B` | Three full-width grounds: the hero's proof band, « Ils sont passés chez Chiro », the closing band. Text on them is `--night` #101211; white only for bold text ≥ 18.7px (the second line of the two-tone titles); anthracite only for large text |

**Contrast (WCAG 2.x, computed):**

| Pair | Ratio | Use |
|---|---|---|
| Anthracite on white | 14.6:1 | Text |
| `#5E6260` on white | 6.2:1 | Secondary text |
| `#878A88` on white | 3.5:1 | Two-tone line 2 (≥ 34px only) |
| White on night | 18.8:1 | Text |
| `#A3A6A4` on night | 7.7:1 | Secondary text |
| `#6E7270` on night | 3.9:1 | Two-tone line 2 (≥ 34px only) |
| White on orange | 3.4:1 | Button labels only, bold 19px (WCAG large text) |
| White on `#C9531A` | 4.4:1 | Hover / pressed fill |
| Orange on night | 5.6:1 | Small orange text allowed on night only |
| Orange on white | 3.4:1 | Never small text: on white, orange only for buttons and large text; prices and links stay anthracite |
| `#101211` on orange (R2) | 5.6:1 | All text on the orange grounds |
| Anthracite on orange (R2) | 4.3:1 | Large text only |
| White on orange (R2) | 3.4:1 | Bold ≥ 18.7px only (title line 2) |
| `#F07A35` on anthracite (R2) | 5.3:1 | Current header link |
| White on `#101211` pill (R2) | 18.8:1 | The WhatsApp pill on the closing band |
| White hero text over the loops under a 62 % night tint | ≥ 5.5:1 against the 95th-percentile pixel of the brightest frame (the lit façade sign), ≥ 7.4:1 on the kitchen and room loops (`research/tools/` measurement, 3 frames a second) | H1, lead, proof |

No gradient except the hero tint's slight bottom deepening; no shadow except Circle's whisper on the booking panel and floating sheets.

---

## 3. Grid and spacing

- One 12-column grid, content ≤ 1280px, side margins 20 / 32 / 48px (phone / tablet / ≥ 1024), gaps 16 / 24 / 32px.
- Sections padded 64px (phone) / 96px (≥ 1024px); 32 / 48px from a section header to its content.
- **One section header everywhere:** the two-tone H2 across columns 1–8; the lead under it in columns 1–6 (18–20px, muted); the section's control (round arrows, a link) at the right end of the lead's line, columns 9–12. Phones: stacked, lead 16px under the H2, controls under the lead.
- Every section starts on the same left edge; full-bleed media (hero, venue stage on phones) is the only thing that crosses the margins.

## 4. Shape

| Element | Radius |
|---|---|
| Media (photos, loops, posters, map) | 10px |
| Cards (dish cards, review cards) | 16px |
| Booking panel, sheets | 24px |
| Buttons, inputs, chips, tabs, segmented controls | pill (textarea 20px) |
| Full-bleed bands | square |

Button height 52px (44px for small controls), inputs 52px with 16px text.

## 5. Components

**Buttons (two levels + text link).**
- Primary: orange pill, white bold 19px label, arrow or icon at the right end. Hover / press: « le point chaud », a `#C9531A` circle grows from the arrow's position to fill the pill (clip-path circle, 260ms) while the arrow moves 3px forward; on touch the same circle runs on press.
- Secondary on night: white 1px outline pill, white label; hover fills white with a night label (colour shift, 200ms).
- Secondary on white: anthracite 1px outline pill; hover fills anthracite with a white label.
- Text link: anthracite (white on night), arrow 4px forward on hover, no underline at rest, a 1px underline drawn from the left on hover.

**Round arrow buttons** (card rows): 48px circles, 1px hairline, ink arrow; hover fills ink. Disabled at the row's ends (30 % opacity).

**Dish card** (white section): borderless, 4:5 media at 10px, name (H3), one line of accompaniments, the price in anthracite tabular figures (« à partir de 3 000 FCFA »), the whole card a link to /menu. Media still at rest; hover (pointer) or centred (touch) plays its loop and zooms 1.04.

**Booking panel** (Circle): white, 1px `--line` border, 24px radius, whisper shadow `0 1px 2px rgb(16 18 17 / .04), 0 12px 32px rgb(16 18 17 / .06)`; a pill segmented control « Sur place · À emporter · Livraison » with a sliding white thumb on a mist track; pill inputs on mist; chips (mist, chosen = anthracite with white text); people stepper with 44px round buttons.

**Mono fact label:** Azeret Mono 12px uppercase +0.06em, muted; used for hours, levels (« 01 · Rez-de-chaussée »), dates (« 4 déc. »), view counts, the proof line. Never above a heading.

**Dark vs white versions:** every component has both; on night the text is white and hairlines 12 % white; on white the text is anthracite and hairlines `#E6E7E6`. Orange is the same on both, filled.

## 6. Motion tokens

- One easing: `cubic-bezier(0.22, 1, 0.36, 1)`; hovers 200–260ms; reveals 500–700ms; stagger 70ms (word wipe) / 60ms (lines and cards).
- Only transform, opacity, clip-path and colour change.
- Scroll-linked effects: CSS scroll-driven animations (`animation-timeline: view()`) of registered custom properties (`@property`), so one set of styles serves both drivers; where the browser has no scroll timelines, Motion's `scroll()` writes the same properties (module fetched after the first paint). Static and complete under `prefers-reduced-motion`, without JS and on an anchor.
- Video: muted, inline, looping, poster first, paused off screen, at most three playing with a pointer and one on touch screens (R2), poster only under reduced motion or Save-Data.

## 7. Signatures of this site (R2; see CLAUDE.md)

1. **R2 header that stays**: always visible, transparent over the hero, then solid anthracite with an 8 % white hairline (64 / 56px), state set before the first paint; logo and links only, the current link in orange-light (`aria-current`), no bar under it.
2. **R2 hero, one medium**: the room loop on portrait screens, the room photo on landscape screens (art direction: the 720px portrait loop would be upscaled 2× on a wide screen), 100svh, a plain dark tint; the H1's two lines rise out of masks on load; the proof as an orange band on the hero's bottom edge, one ruled row on desktop, two rows on phones (type sized from the width so each fact stays whole at 360px); on exit the medium scales to 1.08 and dims (view timeline, Motion fallback).
3. **« Les portes s'ouvrent »** (R1, kept): every band's ground opens from its centre line as it enters; the R2 orange bands open the same way.
4. **Two-tone headings that fill** (R1, kept); R2 titles of the redone sections also rise line by line out of masks (90ms apart); on orange, line 2 is static white.
5. **R2 « Trois niveaux »**: three tall media side by side (a 1.15-card snap row on phones); hover or the middle of the screen zooms 1.05, plays the level's clip and turns the name orange.
6. **Loops that wake up** (R1, kept) in the dish row, now bleeding to the right edge with equal card heights.
7. **« Les lumières s'allument »** (R1, kept) in the gallery.
8. **R2 « Ils sont passés chez Chiro »**: two rows of guest photos drifting in opposite directions with the scroll, on orange (Aristote's decision: Iced Drink's gallery movement).
9. **R2 reviews across the width**: a featured quote in columns 1–7 beside a ruled list in 8–12, both on the same hairlines; a snap row with an orange-ringed centred card on phones.
10. **« Le point chaud »** (R1, kept): pills fill with a darker circle from their arrow; the R2 near-black pill on orange does the same in anthracite.
11. **The pin's label unfolds** (R1, kept).

**Touch (R2):** the element crossing the middle of the screen takes the hover state (`[data-centre-line] [data-centre-item]`, an IntersectionObserver watching the middle 20 % of the screen's height), a tap does it too; one loop at a time on touch screens.

**Retired in R2 (not to reuse):** the three-loop hero with door leaves, the words wiping in from the left, the « Du virtuel au réel » exit with side loops, the pinned « Trois niveaux » stage with wipes, index and progress line, the header that takes each band's colour and hides on scroll down.

## 8. Decisions

1. Case 2; orange and anthracite only, plus neutrals derived from anthracite.
2. Instrument Sans (one family) + Azeret Mono for facts.
3. R2 rhythm: hero (photo / loop + orange band) · white (L'histoire) · night (Le lieu) · white (La cuisine) · night (la galerie) · white (Réserver) · night (L'ouverture) · **orange** (Ils sont passés) · white (avis + Nous trouver) · **orange** (closing) · anthracite footer. No two neighbours share a ground.
4. Pills for every action and control; 10 / 16 / 24px for media / cards / panels.
5. Short muted loops allowed (Aristote's exception for this site), with the video rules above.
6. Real media only: the October AI hero is gone from the homepage and from /menu.
7. The app stays at the repo root (Vercel's Root Directory is empty: checked on the live project, 14 Dec 2026).
8. R2: orange becomes a surface in three places, with near-black text; it stays the only accent.
9. R2: the kept sections render exactly as in R1 (pixel comparison in `screenshots/r2/avant` / `apres`); shared code was changed only where it leaves them identical.

## 9. /menu in the R2 system (R3, 15 Dec 2026)

A functional page: the R2 tokens, type and components, fewer effects than the homepage, the same header and footer.

- **R3 header lock-up (both pages):** the white emblem cut from the logo (40 / 44px tall) beside « Chez Chiro » set in Instrument Sans 600 (20 / 22px, −0.025em), so the name reads at 390px and 1440px; the same row in the mobile panel. The full logo stays in the footer.
- **Top band** (night, under the header, no cover photo): the H1 « La carte » (rising out of its mask on load), one line « Les prix de la carte en ligne. La carte complète vous attend aussi au restaurant. », the search as a 52px pill field on night (beside the title from 1024px), then under a hairline the three ways with orange line icons (Sur place à Calavi Tankpè · À emporter · Livraison à partir de 500 FCFA), the hours in mono and « Paiement à la livraison ».
- **Sticky category bar** (white, under the header, a hairline): a 44px search circle (opening a full-width field in place of the tabs), the six categories as 44px pill tabs (short labels on phones and tablets, full names from 1280px), the current one an orange pill with a near-black label that slides to the next category with the scroll (a clipped orange copy of the row, 340ms), a 20px fade at the end of the scrolling row; at the end, once a dish is added, the anthracite order button (a 44px circle with an orange count badge on phones, « Ma commande » + count from 768px) whose count pops once per addition.
- **« Les signatures de la maison »**: the homepage's dish row and card (4:5 media at 10px, H3, one line, the price; the two-tone title rising line by line; round arrows from 1024px), six dishes with a real photo of that exact dish, each card linking to its row and carrying its own « + »; hover (pointer) or the card centred in the row (touch) zooms the photo and plays its loop.
- **Categories**: one section header per category (the two-tone title, the lead under it, as `.sh`), then a ruled list (hairlines, two columns from 1024px; douceurs and juices as a compact list, two columns from 640px): name (+ a smaller second part), one short description, the price in anthracite tabular figures (« à partir de » small before it, an outlined « N formats » tag), a 44px outlined « + » that fills orange on hover and grows into a pill stepper (« − N + ») once the dish is in the order, « × N dans la commande » in #B3411A under the price. A row tints mist on hover and on press.
- **Chooser** (a dish with options or several prices): a bottom sheet on phones, a centred 34rem dialog from 768px, 24px corners; option groups as mist pill chips (anthracite when chosen, the extra's minimum price beside it), « Le prix du plat » as outlined pills (anthracite when chosen, the prices below an option's minimum disabled), a quantity stepper, the orange « Ajouter · X FCFA » pinned.
- **Order panel**: a 30rem side panel from the right with a 24px left radius (desktop), a full-height sheet on phones; the lines with small steppers, « Vider la commande » (with « Annuler »), the required « Comment ? » segmented control (Sur place / À emporter / Livraison, sliding anthracite thumb, no thumb until chosen), each mode's fields (arrival time and people / pick-up time / « Votre quartier » with the zone search, standard or premium fee, « frais à confirmer » for an unlisted area), « Précisions », and the foot pinned: delivery line, « Total indicatif à partir de X FCFA », the orange WhatsApp send.
- **Closing band** on orange: « Besoin d'un conseil / pour choisir ? » (near-black and white two-tone), one line, a near-black « Demander conseil » pill to WhatsApp.
- **Motion** (light): the R2 reveals and title masks, the bar's sliding pill, the « + » → stepper growth and the count roll, the panel and sheets sliding in (≈340ms) and out (220ms), the mode fields fading in 12px; on phones the signature card centred in its row takes the hover state; everything still under reduced motion.

