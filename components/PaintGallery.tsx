"use client";

import { useState } from "react";
import { useLang } from "@/lib/lang";
import VideoModal from "./VideoModal";
import { PhotoModal } from "./LiveGallery";

// THE GRID under the Paint Me Pretty section. Each entry is one square in the grid.
// To change one: replace its file in public/ (keep the same name) or edit the paths below.
// To add one: add a line below.
//   type "video": `src` is the .mp4 and `poster` is its cover picture (portrait).
//   type "image": `src` is the photo (portrait JPG, about 900 px wide, under 300 KB).
//   `focus` (optional) picks which part of the picture stays visible, e.g. "50% 70%" = a bit lower.
type Item =
  | { type: "video"; src: string; poster: string; focus?: string }
  | { type: "image"; src: string; focus?: string };

const items: Item[] = [
  { type: "video", src: "/live-event.mp4", poster: "/live-event.jpg" },
  { type: "image", src: "/live-event-photo-1.jpg", focus: "50% 72%" },
  { type: "video", src: "/live-event-2.mp4", poster: "/live-event-2.jpg" },
  { type: "video", src: "/live-event-3.mp4", poster: "/live-event-3.jpg" },
  { type: "image", src: "/live-event-photo-2.jpg" },
  { type: "video", src: "/live-event-4.mp4", poster: "/live-event-4.jpg" },
];

export default function PaintGallery() {
  const { t } = useLang();
  const [open, setOpen] = useState<number | null>(null);
  const current = open === null ? null : items[open];

  return (
    <>
      <div className="works-grid">
        {items.map((it, i) => {
          const cover = it.type === "video" ? it.poster : it.src;
          const label = it.type === "video" ? `${t("watchVideo")}: ${t("liveThumbAlt")}` : t("liveThumbAlt");
          return (
            <button key={it.src} type="button" className="works-tile" onClick={() => setOpen(i)} aria-label={label}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={cover} alt="" loading="lazy" style={it.focus ? { objectPosition: it.focus } : undefined} />
              {it.type === "video" && (
                <span className="works-play" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" fill="currentColor" /></svg>
                </span>
              )}
            </button>
          );
        })}
      </div>
      {current?.type === "video" && (
        <VideoModal src={current.src} poster={current.poster} title={t("liveThumbAlt")} onClose={() => setOpen(null)} />
      )}
      {current?.type === "image" && (
        <PhotoModal src={current.src} alt={t("liveThumbAlt")} onClose={() => setOpen(null)} />
      )}
    </>
  );
}
