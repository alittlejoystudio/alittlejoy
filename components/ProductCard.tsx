"use client";

import { useState } from "react";
import { useLang, pick } from "@/lib/lang";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/format";
import type { Product } from "@/lib/products";
import VideoModal from "./VideoModal";

export default function ProductCard({ product }: { product: Product }) {
  const { lang, t } = useLang();
  const { add, setOpen, lines, setQty } = useCart();
  // How many of this bouquet are in the cart (all add-on variations together).
  const mine = lines.filter((l) => l.product.id === product.id);
  const inCart = mine.reduce((n, l) => n + l.qty, 0);
  const lessOne = () => {
    const l = [...mine].reverse()[0];
    if (l) setQty(l.uid, l.qty - 1);
  };
  const name = pick(product.name, lang);
  const [showVideo, setShowVideo] = useState(false);

  return (
    <article className={`card product ${product.soldOut ? "is-sold-out" : ""}`}>
      <div className="product-img">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.image} alt={name} loading="lazy" />
        {product.soldOut && <span className="sold-out-badge">{t("soldOut")}</span>}
        {product.video && (
          <button
            type="button"
            className="play-btn"
            onClick={() => setShowVideo(true)}
            aria-label={`${t("watchVideo")}: ${name}`}
            title={t("watchVideo")}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" fill="currentColor"/></svg>
          </button>
        )}
      </div>
      {showVideo && product.video && (
        <VideoModal
          src={product.video}
          poster={product.image}
          title={name}
          onClose={() => setShowVideo(false)}
        />
      )}
      <h3>{name}</h3>
      <div className="product-foot">
        <p className="price">{money(product.price, product.usd)}</p>
        <div className="qty stem-qty" role="group" aria-label={name}>
          <button type="button" onClick={lessOne} aria-label={t("decrease")} disabled={inCart === 0}>
            −
          </button>
          <span>{inCart}</span>
          <button
            type="button"
            disabled={product.soldOut}
            aria-label={`${t("addToCart")}: ${name}`}
            title={product.soldOut ? t("soldOut") : t("addToCart")}
            onClick={() => {
              add(product.id);
              if (inCart === 0) setOpen(true); // first one opens the cart so add-ons can be picked
            }}
          >
            +
          </button>
        </div>
      </div>
    </article>
  );
}
