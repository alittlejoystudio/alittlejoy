"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLang, pick } from "@/lib/lang";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/format";
import { BOUQUET, RIBBONS, stems, bouquetPrice, type Stem } from "@/lib/products";
import VideoModal from "./VideoModal";

const VISIBLE = 5; // more than this many stems in a row -> the row scrolls sideways with arrows

// A row of cards. With more than VISIBLE cards it becomes a swipeable row with left/right arrows.
function Row({ children, count }: { children: React.ReactNode; count: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ left: false, right: true });
  // On phones every row (main and filler) is a swipeable gallery, so both lists look and work the same.
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 599px)");
    const sync = () => setPhone(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  const scrolls = count > VISIBLE || phone;

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setEdge({ left: el.scrollLeft > 4, right: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    if (!scrolls) return;
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [scrolls, update]);

  if (!scrolls) return <div className="grid">{children}</div>;

  const go = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = card ? card.getBoundingClientRect().width + 22 : el.clientWidth / 2;
    el.scrollBy({ left: dir * step * 2, behavior: "smooth" });
  };

  return (
    <div className="stem-carousel">
      {edge.left && (
        <button type="button" className="carousel-btn prev" onClick={() => go(-1)} aria-label="Previous">
          ‹
        </button>
      )}
      <div className="stem-track" ref={ref} onScroll={update}>
        {children}
      </div>
      {edge.right && (
        <button type="button" className="carousel-btn next" onClick={() => go(1)} aria-label="Next">
          ›
        </button>
      )}
    </div>
  );
}

// "Build your own bouquet": the customer picks stems, we price them with the rule in lib/products.ts > BOUQUET.
export default function BouquetBuilder() {
  const { lang, t } = useLang();
  const { addCustom, setOpen } = useCart();
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [ribbon, setRibbon] = useState<string>(RIBBONS[0].id);
  const [video, setVideo] = useState<Stem | null>(null);
  const [photo, setPhoto] = useState<Stem | null>(null);

  const price = bouquetPrice(counts);
  const total = price.main + price.filler;

  const change = (id: string, delta: number) =>
    setCounts((c) => {
      const n = Math.max(0, Math.min(BOUQUET.maxPerStem, (c[id] || 0) + delta));
      const next = { ...c, [id]: n };
      if (n === 0) delete next[id];
      return next;
    });

  const group = (role: Stem["role"]) => {
    const list = stems.filter((s) => s.role === role);
    const used = role === "main" ? price.main : price.filler;
    const max = role === "main" ? BOUQUET.includedMain : BOUQUET.includedFiller;
    const extra = role === "main" ? BOUQUET.extraMain : BOUQUET.extraFiller;
    return (
      <div className="builder-group">
        <div className="builder-group-head">
          <h4>{t(role === "main" ? "mainTitle" : "fillerTitle")}</h4>
          <p>
            <span className={used > max ? "over" : ""}>{t("includedCount", { n: Math.min(used, max), max })}</span>
            {" · "}
            {t("extraEach", { price: money(extra, BOUQUET.extraUsd) })}
          </p>
        </div>
        <Row count={list.length}>
          {list.map((s) => {
            const name = pick(s.name, lang);
            const n = counts[s.id] || 0;
            return (
              <article key={s.id} className={`card product stem-card ${n > 0 ? "picked" : ""} ${s.soldOut ? "is-sold-out" : ""}`}>
                <div className="product-img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.image} alt={name} loading="lazy" />
                  {s.image.endsWith(".jpg") && (
                    <button type="button" className="photo-zoom" onClick={() => setPhoto(s)} aria-label={name} />
                  )}
                  {s.soldOut && <span className="sold-out-badge">{t("soldOut")}</span>}
                  {s.video && (
                    <button
                      type="button"
                      className="play-btn"
                      onClick={() => setVideo(s)}
                      aria-label={`${t("watchVideo")}: ${name}`}
                      title={t("watchVideo")}
                    >
                      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" fill="currentColor"/></svg>
                    </button>
                  )}
                </div>
                <h3>{name}</h3>
                <div className="qty stem-qty" role="group" aria-label={name}>
                  <button type="button" onClick={() => change(s.id, -1)} aria-label={t("decrease")} disabled={n === 0}>
                    −
                  </button>
                  <span>{n}</span>
                  <button type="button" onClick={() => change(s.id, 1)} aria-label={t("increase")} disabled={s.soldOut}>
                    +
                  </button>
                </div>
              </article>
            );
          })}
        </Row>
      </div>
    );
  };

  return (
    <div className="builder">
      <div className="section-head stem-head" id="shop-by-stem">
        <h3>{t("stemTitle")}</h3>
        <p>
          {t("stemSub", {
            base: money(BOUQUET.basePrice, BOUQUET.basePriceUsd),
            main: BOUQUET.includedMain,
            filler: BOUQUET.includedFiller,
          })}
          <br />
          {t("stemSub2")}
        </p>
      </div>

      {group("main")}
      {group("filler")}

      <div className="builder-total card">
        <h4>{t("yourBouquet")}</h4>
        <div className="row">
          <span>{t("basePriceRow", { main: BOUQUET.includedMain, filler: BOUQUET.includedFiller })}</span>
          <span>{money(BOUQUET.basePrice, BOUQUET.basePriceUsd)}</span>
        </div>
        {price.extraMain > 0 && (
          <div className="row">
            <span>{t("extraMainRow", { n: price.extraMain })}</span>
            <span>+{money(price.extraMain * BOUQUET.extraMain, price.extraMain * BOUQUET.extraUsd)}</span>
          </div>
        )}
        {price.extraFiller > 0 && (
          <div className="row">
            <span>{t("extraFillerRow", { n: price.extraFiller })}</span>
            <span>+{money(price.extraFiller * BOUQUET.extraFiller, price.extraFiller * BOUQUET.extraUsd)}</span>
          </div>
        )}
        <div className="row total">
          <span>
            {price.main} {t("mainTitle").toLowerCase()} · {price.filler} {t("fillerTitle").toLowerCase()}
          </span>
          <span>{money(price.total, BOUQUET.basePriceUsd + (price.extraMain + price.extraFiller) * BOUQUET.extraUsd)}</span>
        </div>
        <fieldset className="ribbon-pick">
          <legend>
            {t("ribbonTitle")}: <b>{pick(RIBBONS.find((r) => r.id === ribbon)!.name, lang)}</b>
          </legend>
          <div className="ribbon-swatches">
            {RIBBONS.map((r) => (
              <label key={r.id} className={`swatch ${ribbon === r.id ? "on" : ""}`} title={pick(r.name, lang)}>
                <input
                  type="radio"
                  name="ribbon"
                  value={r.id}
                  checked={ribbon === r.id}
                  onChange={() => setRibbon(r.id)}
                  aria-label={pick(r.name, lang)}
                />
                <span style={{ background: r.hex }} />
              </label>
            ))}
          </div>
        </fieldset>
        <button
          type="button"
          className="btn block"
          disabled={total === 0}
          onClick={() => {
            addCustom(counts, ribbon);
            setCounts({});
            setOpen(true);
          }}
        >
          {total === 0 ? t("pickOne") : t("addBouquet")}
        </button>
      </div>

      {video?.video && (
        <VideoModal src={video.video} poster={video.image} title={pick(video.name, lang)} onClose={() => setVideo(null)} />
      )}
      {photo && <VideoModal poster={photo.image} title={pick(photo.name, lang)} onClose={() => setPhoto(null)} />}
    </div>
  );
}
