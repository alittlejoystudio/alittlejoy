"use client";

import { useState } from "react";
import Link from "next/link";
import { useLang, pick } from "@/lib/lang";
import { siteConfig } from "@/lib/config";
import { money } from "@/lib/format";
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
            {canvas.price !== undefined && <p className="canvas-price">{money(canvas.price)}</p>}
            <p className="canvas-desc">{pick(canvas.description, lang)}</p>
            <dl className="canvas-facts">
              {canvas.size && (
                <>
                  <dt>{t("canvasSize")}</dt>
                  <dd>{canvas.size}</dd>
                </>
              )}
              <dt>{t("canvasMaterials")}</dt>
              <dd>{pick(canvas.materials, lang)}</dd>
              <dt>{t("canvasMade")}</dt>
              <dd>{t("canvasMadeVal")}</dd>
              <dt>{t("canvasShipping")}</dt>
              <dd>
                <Link href="/shipping">{t("canvasShippingVal")}</Link>
              </dd>
            </dl>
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
          </div>
        </div>
      </div>
    </section>
  );
}
