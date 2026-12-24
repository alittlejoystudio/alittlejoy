"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useLang, pick } from "@/lib/lang";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/format";
import { ADDONS } from "@/lib/pricing";
import { describeStems, RIBBONS } from "@/lib/products";

export default function CartDrawer() {
  const { lang, t } = useLang();
  const { open, setOpen, lines, subtotal, shipping, total, setQty, setAddon, setRibbon, remove } = useCart();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  return (
    <>
      <div
        className={`overlay ${open ? "show" : ""}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <aside
        className={`drawer ${open ? "open" : ""}`}
        aria-label={t("cartTitle")}
        aria-hidden={!open}
      >
        <div className="drawer-head">
          <h2>{t("cartTitle")}</h2>
          <button type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label={t("close")}>
            ✕
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="drawer-empty">
            <p>{t("cartEmpty")}</p>
            <button type="button" className="btn ghost" onClick={() => setOpen(false)}>
              {t("continueShopping")}
            </button>
          </div>
        ) : (
          <>
            <ul className="drawer-lines">
              {lines.map(({ uid, product, qty, opts, stems, ribbon, unit }) => {
                const name = pick(product.name, lang);
                return (
                  <li key={uid}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={product.image} alt="" />
                    <div className="line-info">
                      <p className="line-name">{name}</p>
                      <p className="line-price">{money(unit)}</p>
                      {stems ? (
                        <p className="line-note">
                          <b>{t("stemsLabel")}:</b> {describeStems(stems, lang)}
                          <br />
                          {t("stemNote")}
                        </p>
                      ) : (
                        <p className="line-note">{t("priceIncludes")}</p>
                      )}
                      {stems && (
                        <label className="ribbon-select">
                          <span>{t("ribbonTitle")}</span>
                          <select value={ribbon} onChange={(e) => setRibbon(uid, e.target.value)}>
                            {RIBBONS.map((r) => (
                              <option key={r.id} value={r.id}>
                                {pick(r.name, lang)}
                              </option>
                            ))}
                          </select>
                        </label>
                      )}
                      <fieldset className="addons">
                        <legend>{t("addOnsTitle")}</legend>
                        {ADDONS.map((a) => (
                          <label key={a.id} className="addon">
                            <input
                              type="checkbox"
                              checked={Boolean(opts[a.id])}
                              onChange={(e) => setAddon(uid, a.id, e.target.checked)}
                            />
                            <span className="addon-name">{pick(a.name, lang)}</span>
                            <span className="addon-price">{a.price === 0 ? t("free") : `+${money(a.price, a.usd)}`}</span>
                          </label>
                        ))}
                      </fieldset>
                      <div className="qty">
                        <button type="button" onClick={() => setQty(uid, qty - 1)} aria-label={t("decrease")}>
                          −
                        </button>
                        <span>{qty}</span>
                        <button type="button" onClick={() => setQty(uid, qty + 1)} aria-label={t("increase")}>
                          +
                        </button>
                        <button type="button" className="link-btn" onClick={() => remove(uid)}>
                          {t("remove")}
                        </button>
                      </div>
                    </div>
                    <p className="line-total">{money(unit * qty)}</p>
                  </li>
                );
              })}
            </ul>

            <div className="drawer-foot">
              <div className="row">
                <span>{t("subtotal")}</span>
                <span>{money(subtotal)}</span>
              </div>
              <div className="row">
                <span>{t("shipping")}</span>
                <span>{shipping === 0 ? t("free") : money(shipping)}</span>
              </div>
              <div className="row total">
                <span>{t("total")}</span>
                <span>{money(total)}</span>
              </div>
              <div className="drawer-actions">
                <button type="button" className="btn alt" onClick={() => setOpen(false)}>
                  {t("continueShopping")}
                </button>
                <Link href="/checkout" className="btn" onClick={() => setOpen(false)}>
                  {t("checkout")}
                </Link>
              </div>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
