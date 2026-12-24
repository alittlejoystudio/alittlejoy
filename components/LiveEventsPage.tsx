"use client";

import { useLang } from "@/lib/lang";
import { siteConfig } from "@/lib/config";
import { instagramUrl } from "@/lib/contact";
import LiveGallery from "./LiveGallery";
import ContactSection from "./ContactSection";

export default function LiveEventsPage() {
  const { t } = useLang();
  const { email, instagram, line } = siteConfig.contact;
  const hasContact = Boolean(email || instagram || line);

  return (
    <>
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

      <ContactSection />
    </>
  );
}
