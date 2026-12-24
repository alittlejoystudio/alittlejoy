"use client";

import Link from "next/link";
import { useLang, pick } from "@/lib/lang";
import { beadCanvases } from "@/lib/canvases";

export default function BeadCanvasGrid() {
  const { lang, t } = useLang();
  return (
    <section className="section canvas-page">
      <div className="container">
        <div className="canvas-head">
          <h1>{t("canvasTitle")}</h1>
          <p>{t("canvasSub")}</p>
        </div>
        <div className="canvas-grid">
          {beadCanvases.map((c) => (
            <Link key={c.slug} href={`/bead-canvas/${c.slug}`} className="canvas-tile">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.images[0]} alt={pick(c.imageAlts[0], lang)} loading="lazy" />
              <span className="canvas-cap">{pick(c.title, lang)}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
