"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/lang";
import { money } from "@/lib/format";
import { siteConfig } from "@/lib/config";

// PRICE LIST for Paint Me Pretty. To change a price, edit the number below.
const prices = [
  { label: "priceFront", from: 250 },
  { label: "priceFull", from: 500 },
] as const;

export default function PriceListModal({ onClose }: { onClose: () => void }) {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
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
    <div className="video-modal" role="dialog" aria-modal="true" aria-label={t("priceListTitle")} onClick={onClose}>
      <div className="price-box" onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} type="button" className="video-close" onClick={onClose} aria-label={t("close")}>
          ✕
        </button>
        <p className="eyebrow">{t("navPaintMePretty")}</p>
        <h3>{t("priceListTitle")}</h3>
        <ul className="price-list">
          {prices.map((p) => (
            <li key={p.label}>
              <span>{t(p.label)}</span>
              <strong>
                {t("priceFrom")} {money(p.from)}
              </strong>
            </li>
          ))}
        </ul>
        <p className="price-note">{t("priceNote")}</p>
        <p className="price-ask">{t("paintCta")}</p>
        <div className="btn-row price-contact">
          {siteConfig.contact.instagram && (
            <a
              className="btn"
              href={`https://www.instagram.com/${siteConfig.contact.instagram.replace(/^@/, "")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("contactMe")}
            </a>
          )}
          {siteConfig.contact.email && (
            <a
              className="btn alt"
              href={`mailto:${siteConfig.contact.email}`}
              onClick={() => {
                // Many computers have no mail app set up, so the address is also copied.
                try {
                  navigator.clipboard?.writeText(siteConfig.contact.email);
                  setCopied(true);
                } catch {}
              }}
            >
              {copied ? t("emailCopied") : t("emailMe")}
            </a>
          )}
        </div>
        {siteConfig.contact.email && <p className="price-email">{siteConfig.contact.email}</p>}
      </div>
    </div>
  );
}
