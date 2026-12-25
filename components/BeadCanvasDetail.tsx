"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLang, pick } from "@/lib/lang";
import { siteConfig } from "@/lib/config";
import { instagramUrl } from "@/lib/contact";
import type { BeadCanvas } from "@/lib/canvases";

export default function BeadCanvasDetail({ canvas }: { canvas: BeadCanvas }) {
  const { lang, t } = useLang();
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const { email, instagram } = siteConfig.contact;
  const title = pick(canvas.title, lang);
  const items = [
    ...canvas.images.map((src, i) => ({ kind: "image" as const, src, thumb: src, alt: canvas.imageAlts[i], note: canvas.imageNotes?.[i] })),
    ...(canvas.videos ?? []).map((v) => ({ kind: "video" as const, src: v.src, thumb: v.poster, alt: v.alt, note: undefined })),
  ];
  const current = items[active];
  const go = (d: number) => setActive((a) => (a + d + items.length) % items.length);

  // Full-screen viewer: Esc closes, arrow keys move, page scroll is locked while it is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      else if (e.key === "ArrowRight") setActive((a) => (a + 1) % items.length);
      else if (e.key === "ArrowLeft") setActive((a) => (a - 1 + items.length) % items.length);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, items.length]);

  return (
    <section className="section canvas-page">
      <div className="container">
        <Link href="/" className="canvas-back">
          ← {t("canvasBack")}
        </Link>
        <div className="canvas-detail">
          <div className="canvas-gallery">
            <div className="canvas-stage">
              {current.kind === "video" ? (
                <video
                  key={current.src}
                  className="canvas-main"
                  src={current.src}
                  poster={current.thumb}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={pick(current.alt, lang)}
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                className={`canvas-main zoomable${current.note ? " wide" : ""}`}
                src={current.src}
                alt={pick(current.alt, lang)}
                onClick={() => setOpen(true)}
              />
              )}
            </div>
            {current.note && <p className="canvas-caption">{pick(current.note, lang)}</p>}
            {items.length > 1 && (
              <div className="canvas-thumbs">
                {items.map((item, idx) => (
                  <button
                    key={item.src}
                    type="button"
                    className={idx === active ? "on" : ""}
                    onClick={() => setActive(idx)}
                    aria-label={pick(item.alt, lang)}
                    aria-current={idx === active}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.thumb} alt="" loading="lazy" />
                    {item.kind === "video" && <span className="canvas-play" aria-hidden="true">▶</span>}
                  </button>
                ))}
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
              {canvas.features.map((f) => (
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
            <p className="canvas-small canvas-note">{pick(canvas.note, lang)}</p>
            <p className="canvas-signoff">{t("canvasSignoff")}</p>
          </div>
        </div>
      </div>
      {open && (
        <div className="canvas-lightbox" role="dialog" aria-modal="true" aria-label={title} onClick={() => setOpen(false)}>
          <button type="button" className="lb-close" onClick={() => setOpen(false)} aria-label="Close">
            ×
          </button>
          <div className={`lb-stage${current.note ? " has-note" : ""}`} onClick={(e) => e.stopPropagation()}>
            {current.kind === "video" ? (
              <video key={current.src} src={current.src} poster={current.thumb} controls autoPlay playsInline aria-label={pick(current.alt, lang)} />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={current.src} alt={pick(current.alt, lang)} />
            )}
            {current.note && <p className="lb-caption">{pick(current.note, lang)}</p>}
          </div>
          {items.length > 1 && (
            <>
              <button
                type="button"
                className="lb-arrow prev"
                onClick={(e) => {
                  e.stopPropagation();
                  go(-1);
                }}
                aria-label="Previous photo"
              >
                ‹
              </button>
              <button
                type="button"
                className="lb-arrow next"
                onClick={(e) => {
                  e.stopPropagation();
                  go(1);
                }}
                aria-label="Next photo"
              >
                ›
              </button>
              <p className="lb-count">
                {active + 1} / {items.length}
              </p>
            </>
          )}
        </div>
      )}
    </section>
  );
}
