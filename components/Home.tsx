"use client";

import { useState } from "react";
import { useLang } from "@/lib/lang";
import { products } from "@/lib/products";
import { siteConfig } from "@/lib/config";
import ProductCard from "./ProductCard";
import BouquetBuilder from "./BouquetBuilder";
import PriceListModal from "./PriceListModal";
import LiveGallery from "./LiveGallery";
import VideoModal from "./VideoModal";

function instagramUrl(handle: string) {
  return `https://instagram.com/${handle.replace(/^@/, "")}`;
}

function lineUrl(value: string) {
  return value.startsWith("http") ? value : `https://line.me/R/ti/p/${encodeURIComponent(value)}`;
}

export default function Home() {
  const { t } = useLang();
  const [showPrices, setShowPrices] = useState(false);
  const [showPaintVideo, setShowPaintVideo] = useState(false);
  const { email, instagram, line } = siteConfig.contact;
  const hasContact = Boolean(email || instagram || line);

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-text">
            {/* LOGO: public/logo/seal-dusty-rose.svg. For the blush version use /logo/seal-blush.svg */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hero-seal" src="/logo/seal-botanical.svg" alt="A Little Joy Studio" width="150" height="150" />
            <p className="eyebrow">{t("tagline")}</p>
            <h1>
              {(() => {
                const [first, ...rest] = t("heroTitle").split(", ");
                return rest.length ? (
                  <>
                    {first},<br />
                    {rest.join(", ")}
                  </>
                ) : (
                  first
                );
              })()}
            </h1>
            <p className="lead">{t("heroText")}</p>
            <a href="#bead-garden" className="btn">
              {t("shopNow")}
            </a>
          </div>
          <div className="hero-art">
            {/* PHOTO TO REPLACE (top of the page): public/bead-garden.jpg
                Keep the same file name to swap it without touching this code.
                Portrait 4:5, about 1000 x 1275 px, JPG, under 300 KB.
                Update the description (alt text) in lib/i18n.ts > beadGardenAlt. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/bead-garden.jpg" alt={t("beadGardenAlt")} />
          </div>
        </div>
      </section>

      <section id="bead-garden" className="section">
        <div className="container">
          <div className="section-head">
            <h2>{t("beadGardenTitle")}</h2>
            <p>{t("beadGardenSub")}</p>
          </div>
          <div className="grid">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          {/* BUILD YOUR OWN BOUQUET (shop by stem): stems and prices live in lib/products.ts */}
          <BouquetBuilder />
        </div>
      </section>

      <section id="bouquet-booth" className="section tint-blush">
        <div className="container split split-reverse">
          <div className="split-art">
            {/* ILLUSTRATION TO REPLACE with a real photo (Bouquet Booth section):
                save your photo as public/booth.jpg (portrait 4:5, about 1000 x 1250 px, under 300 KB)
                and change the src below from "/booth.svg" to "/booth.jpg".
                Update the description (alt text) in lib/i18n.ts > boothAlt. */}
            <div className="booth-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/booth.svg" alt={t("boothAlt")} loading="lazy" />
              {/* Numbered badges sit on top of the picture. If you change the picture, move them with
                  the left / top values (in %) in app/globals.css (.booth-badge.b1, .b2, .b3). */}
              <span className="booth-badge b1" aria-hidden="true">1</span>
              <span className="booth-badge b2" aria-hidden="true">2</span>
              <span className="booth-badge b3" aria-hidden="true">3</span>
            </div>
            <ol className="booth-legend">
              {(["1", "2", "3"] as const).map((n) => (
                <li key={n}>
                  <span className="step-num">{n}</span>
                  <strong>{t(`boothStep${n}Title` as "boothStep1Title")}</strong>
                  <span>{t(`boothStep${n}Text` as "boothStep1Text")}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="split-text">
            <p className="eyebrow">{t("boothEyebrow")}</p>
            <h2>{t("boothTitle")}</h2>
            <ul className="tag-row left">
              <li>{t("boothTag1")}</li>
              <li>{t("boothTag2")}</li>
            </ul>
            <p className="lead">{t("boothText")}</p>
            {hasContact && (
              <>
                <p className="price-ask">{t("boothCta")}</p>
                <div className="btn-row">
                  {instagram && (
                    <a className="btn" href={instagramUrl(instagram)} target="_blank" rel="noopener noreferrer">
                      {t("contactInstagram")}
                    </a>
                  )}
                  {email && (
                    <a className="btn alt" href={`mailto:${email}`}>
                      {t("contactEmail")}
                    </a>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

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

      <section id="live-event-artist" className="section">
        <div className="container split live-split">
          <div className="split-art live-art">
            {/* VIDEO TO REPLACE (Live Event Artist section): public/live-event.mp4 with cover image public/live-event.jpg.
                Keep the same file names to swap them without touching this code.
                Portrait (vertical) video, about 720 px wide, under 5 MB. */}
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
          <div className="split-text">
            <p className="eyebrow">{t("liveEyebrow")}</p>
            <h2>{t("liveTitle")}</h2>
            <ul className="tag-row">
              {(["liveTag2", "liveTag1"] as const).map((k) => (
                <li key={k}>{t(k)}</li>
              ))}
              <li className="tag-break" aria-hidden="true" />
              {(["liveTag3", "liveTag4"] as const).map((k) => (
                <li key={k}>{t(k)}</li>
              ))}
            </ul>
            <p className="lead">{t("liveText")}</p>
            <p className="live-brand">{t("liveBrand")}</p>
            {hasContact && (
              <>
                <p className="price-ask">{t("liveCta")}</p>
                <div className="btn-row">
                  {instagram && (
                    <a className="btn" href={instagramUrl(instagram)} target="_blank" rel="noopener noreferrer">
                      {t("contactInstagram")}
                    </a>
                  )}
                  {email && (
                    <a className="btn alt" href={`mailto:${email}`}>
                      {t("contactEmail")}
                    </a>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      <section id="crafting-club" className="section">
        <div className="container">
          <div className="banner">
            <span className="chip">{t("comingSoon")}</span>
            <h2>{t("craftTitle")}</h2>
            <p>{t("craftText")}</p>
          </div>
        </div>
      </section>

      <section id="shipping" className="section">
        <div className="container narrow center">
          <h2>{t("shipTitle")}</h2>
          <p className="lead">{t("shipThanks")}</p>
          <p>{t("shipIntro")}</p>
          <div className="ship-card">
            <h3>{t("shipInfoTitle")}</h3>
            <ul>
              <li>{t("shipItem1")}</li>
              <li>{t("shipItem2")}</li>
              <li>{t("shipItem3")}</li>
            </ul>
            <p className="ship-note">{t("shipDuties")}</p>
          </div>
          <p className="ship-closing">{t("shipClosing")}</p>
        </div>
      </section>

      <section id="custom" className="section tint-sage">
        <div className="container narrow center">
          <h2>{t("customTitle")}</h2>
          <p className="lead">{t("customText")}</p>
          {hasContact && (
            <div className="contact-row">
              {instagram && (
                <a className="btn" href={instagramUrl(instagram)} target="_blank" rel="noopener noreferrer">
                  {t("contactInstagram")}
                </a>
              )}
              {email && (
                <a className="btn alt" href={`mailto:${email}`}>
                  {t("contactEmail")}
                </a>
              )}
              {line && (
                <a className="btn ghost" href={lineUrl(line)} target="_blank" rel="noopener noreferrer">
                  {t("contactLine")}
                </a>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
