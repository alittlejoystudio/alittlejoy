"use client";

import { useEffect, useRef } from "react";
import { useLang } from "@/lib/lang";

// Full-screen video player shown when a customer taps "Watch video" on a product.
export default function VideoModal({
  src,
  poster,
  title,
  onClose,
}: {
  src?: string;
  poster: string;
  title: string;
  onClose: () => void;
}) {
  const { t } = useLang();
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCloseRef.current();
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, []);

  return (
    <div className="video-modal" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className="video-box" onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} type="button" className="video-close" onClick={onClose} aria-label={t("close")}>
          ✕
        </button>
        {src ? (
          <video src={src} poster={poster} controls autoPlay playsInline preload="metadata" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={poster} alt={title} className="video-photo" />
        )}
        <p className="video-title">{title}</p>
      </div>
    </div>
  );
}
