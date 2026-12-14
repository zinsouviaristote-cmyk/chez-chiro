#!/usr/bin/env bash
# Chez Chiro R2 — the new media of the homepage, from research/media/ (kept
# out of git) into public/media/:
#   - 14 guest photos of the opening day (Facebook, 4 Dec 2026) for « Ils sont
#     passés chez Chiro », cropped above the event logos and the date banner;
#   - two loops for « Trois niveaux » (the ground-floor room, the rooftop at dusk).
# Sources and crops: IMAGES.md and research/MEDIA.md.
# Usage: bash research/tools/prepare-media-r2.sh   (from the project root)
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
SRC="$ROOT/research/media"
OUT="$ROOT/public/media"
mkdir -p "$OUT/guests" "$OUT/clips" "$OUT/posters"

# The R1 grade for the phone clips; a lighter one for the photographer's shots.
GRADE="eq=contrast=1.06:saturation=1.10:gamma=0.97,colorbalance=rm=0.03:bm=-0.03,unsharp=5:5:0.35:5:5:0"
LIGHT="eq=contrast=1.03:saturation=1.04,unsharp=5:5:0.25:5:5:0"

# guest <file prefix> <crop w:h:x:y> <out name>
# Portraits are 912 × 1368 with the logos on the top 150 px and the banner on
# the bottom 150 px; landscapes 1368 × 912 with the logos on the top 150 px.
guest() {
  local f; f=$(ls "$SRC"/guests/"$1"_*.jpg)
  ffmpeg -loglevel error -y -i "$f" -vf "crop=$2,$LIGHT" -q:v 2 "$OUT/guests/$3.jpg"
}
P="854:1068:29:150"     # portrait → 4:5
L="1143:762:112:150"    # landscape → 3:2
guest 916265660 "$P" invite-jaune-table
guest 917001341 "$L" invite-jus
guest 917333073 "$P" invite-mur-fleurs
guest 923665550 "$L" invites-service
guest 925123041 "854:1068:58:150" invite-tiktok-plat
guest 920474404 "1143:762:225:150" invite-cadre-facebook
guest 929688720 "$P" invite-cadre-tiktok
guest 924001582 "1143:762:150:150" invite-carte
guest 933665720 "$P" invite-cadre-facebook-2
guest 921468350 "1080:720:120:150" invitees-table
guest 930379287 "$P" invite-cadre-tiktok-2
guest 925804455 "1143:762:0:150" invite-cadre-instagram
guest 928195322 "$P" invite-cadre-tiktok-3
guest 939649646 "1259:1574:300:250" invite-bar

# Loops: H.264, no audio, faststart; the poster is the loop's first frame.
clip() { # clip <name> <input args...> -- <filter> <crf>
  local name="$1"; shift
  local args=(); while [ "$1" != "--" ]; do args+=("$1"); shift; done; shift
  local vf="$1" crf="$2"
  ffmpeg -loglevel error -y "${args[@]}" -filter_complex "$vf" -map "[v]" -an -c:v libx264 -preset slow -profile:v high \
    -pix_fmt yuv420p -crf "$crf" -maxrate "${MAXRATE:-2M}" -bufsize 4M -r 30 -movflags +faststart "$OUT/clips/$name.mp4"
  ffmpeg -loglevel error -y -i "$OUT/clips/$name.mp4" -frames:v 1 -q:v 2 "$OUT/posters/$name.jpg"
}
REELS="$SRC/facebook/reels"
# The orange velvet room, panned (reel 1568231978660570, 5 Dec, 52–57.5 s), ping-pong.
clip salle-rdc -ss 52.0 -t 5.5 -i "$REELS/facebook_20261205_1568231978660570.mp4" -- \
  "[0:v]crop=720:960:0:160,$GRADE,split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1[v]" 27
# The rooftop at dusk, set for the Banquet royal (reel 2218135272413235, 5 Dec, 39.5–45.5 s), ping-pong.
clip rooftop-soir -ss 39.5 -t 6.0 -i "$REELS/facebook_20261205_2218135272413235.mp4" -- \
  "[0:v]crop=720:960:0:60,$GRADE,split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1[v]" 27
echo done
