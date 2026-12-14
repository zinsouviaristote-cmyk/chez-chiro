#!/usr/bin/env bash
# Chez Chiro R1 — prepares every photo, loop and poster of the homepage from
# research/media/ (kept out of git) into public/media/.
# One colour grade for everything (photos, stills, clips), so the orange and
# the neons carry the page and the media sit well on white and on near-black.
# Usage: bash research/tools/prepare-media.sh   (from the project root)
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
SRC="$ROOT/research/media"
OUT="$ROOT/public/media"
mkdir -p "$OUT/photos" "$OUT/clips" "$OUT/posters"

# The grade: a little contrast and saturation, slightly deeper mids, warm
# midtones (red up, blue down), and a light sharpen for the phone sources.
GRADE="eq=contrast=1.06:saturation=1.10:gamma=0.97,colorbalance=rm=0.03:bm=-0.03,unsharp=5:5:0.35:5:5:0"

photo() { # photo <source> <crop or -> <out name> [max width]
  local src="$1" crop="$2" name="$3" maxw="${4:-1800}" vf
  if [ "$crop" = "-" ]; then vf="$GRADE"; else vf="crop=$crop,$GRADE"; fi
  ffmpeg -loglevel error -y -i "$SRC/$src" -vf "$vf,scale='min($maxw,iw)':-2" -q:v 2 "$OUT/photos/$name.jpg"
}

# --- Photographer's pictures (1620 × 1080): the event logos sit in the top
# 185 px; every crop starts below them.
P=photos/tiktok-carrousels/tiktok_photo_7717393746748394770
photo ${P}_14.jpg 1620:895:0:185      salle-arches
photo ${P}_08.jpg 1620:895:0:185      neon-chez-chiro
photo ${P}_09.jpg 1620:895:0:185      neon-harmonie
photo ${P}_07.jpg 1620:895:0:185      good-vibes
photo ${P}_13.jpg 1620:895:0:185      table-12
photo ${P}_04.jpg 1320:895:300:185    terrasse-jour        # balloons on the left cropped out
photo ${P}_02.jpg 1620:895:0:185      ouverture-arche      # event dressing: La Manifestation only
photo photos/tiktok-carrousels/tiktok_photo_7717653403857456392_01.jpg 1000:800:420:280 pizzas-table

# --- Video stills (phone frames)
photo stills/fb-sauce-gombo-marmite-1152.jpg - gombo-marmite
photo stills/sauce-igname-pilee.jpg        - sauce-igname-pilee
photo stills/sauce-mouton-akassa.jpg       - sauce-mouton-akassa
photo stills/riz-gras-ailerons.jpg         - riz-gras-ailerons
photo stills/assiette-gombo-akassa.jpg     - gombo-akassa
photo stills/igname-pilee-pilon.jpg        - igname-pilon
photo stills/marmite-gombo-crabe.jpg       - gombo-crabe
photo stills/fb-suspension-rotin-1080.jpg  - suspension-rotin
photo stills/fb-mur-vegetal-eclaire-1080.jpg - mur-vegetal
photo stills/fb-palmier-fauteuil-1080.jpg  - palmier-fauteuil
photo stills/fb-terrasse-jour-1080.jpg     - terrasse-pergola
photo stills/fb-bar-etageres-eclairees-1080.jpg 1080:760:0:240 bar-etageres
photo stills/mur-fleurs-neon-bon-appetit.jpg - neon-bon-appetit
photo stills/terrasse-nuit-pergola.jpg     - terrasse-nuit
photo stills/suspension-doree.jpg          - suspension-doree
photo stills/facade-jour-enseigne-posee.jpg - facade-jour
photo stills/plateau-jus.jpg               - plateau-jus
photo stills/cocktail-pizza.jpg            - cocktail-pizza
photo stills/fb-ruban-inauguration-1440.jpg 1440:1600:0:600 ouverture-ruban
photo stills/vue-aerienne-nuit-tapis-rouge.jpg 720:980:0:140 ouverture-vue-aerienne
photo stills/banquet-table-dressee.jpg     720:1040:0:120 ouverture-banquet

# --- Posters of the TikTok videos (tap to load). The event frame (logos on
# top, dates at the bottom) is cropped away.
ttposter() { # ttposter <id> <time> <crop>
  local f; f=$(ls "$SRC"/videos/*_"$1".mp4)
  ffmpeg -loglevel error -y -ss "$2" -i "$f" -frames:v 1 -vf "crop=$3,$GRADE" -q:v 2 "$OUT/posters/tiktok-$1.jpg"
}
ttposter 7715416773402660114 2  720:1000:0:140
ttposter 7715373014048574738 8  720:1000:0:140
ttposter 7715922524663500050 8  720:1000:0:140
ttposter 7714761801778416903 2  720:1000:0:140

# --- Loops: H.264 MP4, no audio, faststart, ~1–2 MB. The poster is the
# first frame of the encoded loop, so the swap from poster to video is seamless.
clip() { # clip <name> <input args...> -- <filter> <crf>
  local name="$1"; shift
  local args=(); while [ "$1" != "--" ]; do args+=("$1"); shift; done; shift
  local vf="$1" crf="$2"
  ffmpeg -loglevel error -y "${args[@]}" -filter_complex "$vf" -map "[v]" -an -c:v libx264 -preset slow -profile:v high \
    -pix_fmt yuv420p -crf "$crf" -maxrate "${MAXRATE:-2M}" -bufsize 4M -r 30 -movflags +faststart "$OUT/clips/$name.mp4"
  ffmpeg -loglevel error -y -i "$OUT/clips/$name.mp4" -frames:v 1 -q:v 2 "$OUT/posters/$name.jpg"
}
NIGHT=$(ls "$SRC"/videos/*_7715550185274871048.mp4)
# Ping-pong (forward then reversed) on the two slow night shots: a seamless loop.
# R2: the R1 hero triptych is retired; the façade and marmite loops are no longer used.
# clip hero-facade-nuit -ss 1.2 -t 5.5 -i "$NIGHT" -- "[0:v]crop=560:1000:60:140,$GRADE,split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1[v]" 24
clip etage-nuit -ss 25.0 -t 5.5 -i "$NIGHT" -- "[0:v]crop=720:1000:0:140,$GRADE,split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1[v]" 24
# clip hero-marmite-feu -i "$SRC/clips/clip-01-marmite-feu-poulet.mp4" -- "[0:v]$GRADE[v]" 28
clip hero-salle -i "$SRC/clips/clip-06-salle-visite.mp4" -- "[0:v]$GRADE[v]" 28
MAXRATE=1.4M clip gombo -i "$SRC/clips/clip-19-sauce-gombo-mijote.mp4" -- "[0:v]scale=720:900,$GRADE[v]" 30
clip igname-pilee -i "$SRC/clips/clip-04-igname-pilee.mp4" -- "[0:v]$GRADE[v]" 29
clip riz-rouge -i "$SRC/clips/clip-02-marmite-riz-rouge.mp4" -- "[0:v]$GRADE[v]" 28
echo done
