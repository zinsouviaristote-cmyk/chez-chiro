"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * A TikTok video as a poster (a frame of the video itself). The TikTok
 * player and its scripts load only after a tap, in place.
 */
export function TikTokTile({
  id,
  poster,
  title,
  date,
  views,
  alt,
  sizes,
  className,
}: {
  id: string;
  poster: StaticImageData;
  title: string;
  date: string;
  views: string;
  alt: string;
  sizes: string;
  className?: string;
}) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className={cn("tt-tile", className)}>
      <div className="tt-tile__frame frame">
        {playing ? (
          <iframe
            src={`https://www.tiktok.com/player/v1/${id}?autoplay=1&music_info=0&description=0&rel=0&native_context_menu=0`}
            title={`${title} : vidéo TikTok de Chez Chiro`}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="tt-tile__btn"
            aria-label={`Lire la vidéo « ${title} » (${views} vues sur TikTok)`}
          >
            <Image src={poster} alt={alt} fill sizes={sizes} quality={60} className="frame__img object-cover" />
            <span className="tt-tile__shade" aria-hidden />
            <span className="tt-tile__views mono" aria-hidden>
              {views} vues
            </span>
            <span className="tt-tile__play" aria-hidden>
              <svg viewBox="0 0 24 24" width="22" height="22">
                <path d="M8 5.5v13l10.5-6.5L8 5.5Z" fill="currentColor" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3">
        <span className="block text-[1rem] font-semibold leading-snug tracking-[-0.01em]">{title}</span>
        <span className="mono mt-1 block opacity-60">{date}</span>
      </figcaption>
    </figure>
  );
}
