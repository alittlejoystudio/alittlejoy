"use client";

import { useState } from "react";
import Link from "next/link";
import { useLang, pick } from "@/lib/lang";
import { siteConfig } from "@/lib/config";
import { instagramUrl } from "@/lib/contact";
import type { BeadCanvas } from "@/lib/canvases";

export default function BeadCanvasDetail({ canvas }: { canvas: BeadCanvas }) {
  const { lang, t } = useLang();
  const [active, setActive] = useState(0);
  const { email, instagram } = siteConfig.contact;
  const title = pick(canvas.title, lang);

  return (
    <section className="section canvas-page">
      <div className="container">
        <Link href="/" className="canvas-back">
          ← {t("canvasBack")}
        </Link>
        <div className="canvas-detail">
          <div className="canvas-gallery">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="canvas-main" src={canvas.images[active]} alt={pick(canvas.imageAlts[active], lang)} />
            {canvas.images.length > 1 && (
              <div className="canvas-thumbs">
                {canvas.images.slice(1).map((src, i) => {
                  const idx = i + 1;
                  return (
                    <button
                      key={src}
                      type="button"
                      className={idx === active ? "on" : ""}
                      onClick={() => setActive(idx)}
                      aria-label={pick(canvas.imageAlts[idx], lang)}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={src} alt="" loading="lazy" />
                    </button>
                  );
                })}
                {active !== 0 && (
                  <button type="button" onClick={() => setActive(0)} aria-label={pick(canvas.imageAlts[0], lang)}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={canvas.images[0]} alt="" loading="lazy" />
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="canvas-info">
            <h1>{title}</h1>
            {canvas.price !== undefined && <p className="canvas-price">${canvas.price}</p>}
            <p className={`canvas-status ${canvas.status === "sold" ? "sold" : ""}`}>
              {canvas.status === "sold" ? t("canvasSold") : t("canvasAvailable")}
            </p>
            <div className="canvas-desc">
              {pick(canvas.description, lang)
                .split("\n\n")
                .map((para) => (
                  <p key={para}>{para}</p>
                ))}
            </div>
            <h2 className="canvas-sub">{t("canvasDetailsTitle")}</h2>
            <dl className="canvas-facts">
              <dt>{t("canvasCollection")}</dt>
              <dd>{t("navBeadCanvas")}</dd>
              <dt>{t("canvasMaterials")}</dt>
              <dd>{pick(canvas.materials, lang)}</dd>
              <dt>{t("canvasTechnique")}</dt>
              <dd>{pick(canvas.technique, lang)}</dd>
              {canvas.size && (
                <>
                  <dt>{t("canvasSize")}</dt>
                  <dd>{canvas.size}</dd>
                </>
              )}
              <dt>{t("canvasShipping")}</dt>
              <dd>
                <Link href="/shipping">{t("canvasShippingVal")}</Link>
              </dd>
              <dt>{t("canvasPayment")}</dt>
              <dd>{t("canvasPaymentVal")}</dd>
            </dl>
            <ul className="canvas-bullets">
              {[...canvas.features, canvas.variation].map((f) => (
                <li key={f.en}>{pick(f, lang)}</li>
              ))}
            </ul>
            <p className="canvas-ask">{t("canvasAsk")}</p>
            <div className="btn-row">
              {instagram && (
                <a className="btn" href={instagramUrl(instagram)} target="_blank" rel="noopener noreferrer">
                  {t("contactInstagram")}
                </a>
              )}
              {email && (
                <a className="btn alt" href={`mailto:${email}?subject=${encodeURIComponent(title)}`}>
                  {t("contactEmail")}
                </a>
              )}
            </div>
            <h2 className="canvas-sub">{t("canvasNoteTitle")}</h2>
            <p className="canvas-small">{pick(canvas.note, lang)}</p>
            <p className="canvas-signoff">{t("canvasSignoff")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
