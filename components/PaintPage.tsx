"use client";

import { useState } from "react";
import { useLang } from "@/lib/lang";
import PriceListModal from "./PriceListModal";
import VideoModal from "./VideoModal";
import LiveGallery from "./LiveGallery";
import ContactSection from "./ContactSection";

export default function PaintPage() {
  const { t } = useLang();
  const [showPrices, setShowPrices] = useState(false);
  const [showPaintVideo, setShowPaintVideo] = useState(false);

  return (
    <>
      <section id="paint-me-pretty" className="section tint-lav">
        <div className="container split">
          <div className="split-art">
            {/* PHOTO TO REPLACE (Paint Me Pretty section): public/paint-me-pretty.jpg
                Keep the same file name to swap it without touching this code.
                Portrait 4:5, about 1000 x 1250 px, JPG, under 300 KB.
                Update the description (alt text) in lib/i18n.ts > paintAlt. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/paint-me-pretty.jpg" alt={t("paintAlt")} loading="lazy" />
            <button
              type="button"
              className="play-btn play-big"
              onClick={() => setShowPaintVideo(true)}
              aria-label={`${t("watchVideo")}: ${t("paintAlt")}`}
              title={t("watchVideo")}
            >
              <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" style={{ display: "block" }}><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" fill="currentColor"/></svg>
            </button>
            {showPaintVideo && (
              <VideoModal
                src="/paint-me-pretty.mp4"
                poster="/paint-me-pretty.jpg"
                title={t("paintAlt")}
                onClose={() => setShowPaintVideo(false)}
              />
            )}
          </div>
          <div className="split-text">
            <p className="eyebrow">{t("navPaintMePretty")}</p>
            <h2>{t("paintTitle")}</h2>
            <p className="lead">{t("paintText")}</p>
            <div className="btn-row">
              <button type="button" className="btn" onClick={() => setShowPrices(true)}>
                {t("priceListBtn")}
              </button>
            </div>
            {showPrices && <PriceListModal onClose={() => setShowPrices(false)} />}
          </div>
        </div>
      </section>

      <section id="my-works" className="section">
        <div className="container">
          <div className="section-head">
            <h2>{t("paintWorksTitle")}</h2>
          </div>
          {/* MY WORKS: the small boxes come from components/LiveGallery.tsx, the main video is public/live-event.mp4 */}
          <div className="split-art live-art">
            <LiveGallery />
            <video
              src="/live-event.mp4"
              poster="/live-event.jpg"
              controls
              playsInline
              preload="metadata"
              aria-label={t("liveVideoAlt")}
            />
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
