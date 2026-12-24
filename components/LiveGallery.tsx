"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/lib/lang";
import VideoModal from "./VideoModal";

// THE SMALL BOXES next to the main live-event video. About 3 and a half show at once;
// the rest appear when the visitor scrolls the boxes. Add more entries below to add more boxes.
// To change one: replace its file in public/ (keep the same name) or edit the paths below.
//   type "video": `src` is the .mp4 and `poster` is its cover picture (portrait, about 540 px wide).
//   type "image": `src` is the photo (portrait JPG, about 900 px wide, under 300 KB).
//   `focus` (optional) picks which part of the picture stays visible in the small box, e.g. "50% 70%" = a bit lower.
type Item =
  | { type: "video"; src: string; poster: string; focus?: string }
  | { type: "image"; src: string; focus?: string };

const items: Item[] = [
  { type: "video", src: "/live-event-2.mp4", poster: "/live-event-2.jpg" },
  { type: "image", src: "/live-event-photo-1.jpg", focus: "50% 72%" },
  { type: "video", src: "/live-event-3.mp4", poster: "/live-event-3.jpg" },
  { type: "image", src: "/live-event-photo-2.jpg" },
  { type: "video", src: "/live-event-4.mp4", poster: "/live-event-4.jpg" },
];

export function PhotoModal({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  const { t } = useLang();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  return (
    <div className="video-modal" role="dialog" aria-modal="true" aria-label={alt} onClick={onClose}>
      <div className="video-box" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="video-close" onClick={onClose} aria-label={t("close")}>
          ✕
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="photo-full" src={src} alt={alt} />
      </div>
    </div>
  );
}

export default function LiveGallery() {
  const { t } = useLang();
  const [open, setOpen] = useState<number | null>(null);
  const current = open === null ? null : items[open];
  const alt = t("liveThumbAlt");

  return (
    <>
      <div className="live-thumbs">
        <div className="live-thumbs-scroll">
        {items.map((it, i) => (
          <button
            key={it.src}
            type="button"
            className="live-thumb"
            onClick={() => setOpen(i)}
            aria-label={it.type === "video" ? `${t("watchVideo")}: ${alt}` : alt}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={it.type === "video" ? it.poster : it.src}
              alt=""
              loading="lazy"
              style={it.focus ? { objectPosition: it.focus } : undefined}
            />
            {it.type === "video" && (
              <span className="live-thumb-play" aria-hidden="true">
                ▶
              </span>
            )}
          </button>
        ))}
        </div>
      </div>
      {current?.type === "video" && (
        <VideoModal src={current.src} poster={current.poster} title={alt} onClose={() => setOpen(null)} />
      )}
      {current?.type === "image" && <PhotoModal src={current.src} alt={alt} onClose={() => setOpen(null)} />}
    </>
  );
}
