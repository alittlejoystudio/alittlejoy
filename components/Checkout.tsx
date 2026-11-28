"use client";

import Link from "next/link";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useLang, pick } from "@/lib/lang";
import { useCart } from "@/lib/cart";
import { addonNames } from "@/lib/pricing";
import { describeStems, getRibbon } from "@/lib/products";
import { money } from "@/lib/format";
import { prepareSlip } from "@/lib/image";
import PayQR from "./PayQR";

type Step = "details" | "pay" | "done";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Checkout() {
  const { lang, t } = useLang();
  const cart = useCart();

  const [step, setStep] = useState<Step>("details");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    line: "",
    address: "",
    note: "",
    website: "", // honeypot: real people leave this empty
  });
  const [error, setError] = useState("");
  const [slip, setSlip] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [busy, setBusy] = useState(false);
  const [orderNo, setOrderNo] = useState("");
  const [emailed, setEmailed] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step]);

  useEffect(() => {
    if (!slip || !slip.type.startsWith("image/")) {
      setPreview("");
      return;
    }
    const url = URL.createObjectURL(slip);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [slip]);

  const update =
    (key: keyof typeof form) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  function goToPayment(e: FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim() || !form.email.trim()) {
      setError(t("errRequired"));
      return;
    }
    if (!emailRe.test(form.email.trim())) {
      setError(t("errEmail"));
      return;
    }
    setError("");
    setStep("pay");
  }

  async function onSlip(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const prepared = await prepareSlip(file);
    if (!prepared) {
      setSlip(null);
      setError(t("errFile"));
      return;
    }
    setError("");
    setSlip(prepared);
  }

  async function confirmPayment() {
    if (!slip) {
      setError(t("errSlip"));
      return;
    }
    setError("");
    setBusy(true);
    try {
      const body = new FormData();
      body.append("name", form.name.trim());
      body.append("phone", form.phone.trim());
      body.append("email", form.email.trim());
      body.append("line", form.line.trim());
      body.append("address", form.address.trim());
      body.append("note", form.note.trim());
      body.append("website", form.website);
      body.append("lang", lang);
      body.append(
        "items",
        JSON.stringify(cart.lines.map((l) => ({ id: l.product.id, qty: l.qty, opts: l.opts, stems: l.stems, ribbon: l.ribbon })))
      );
      body.append("slip", slip);

      const res = await fetch("/api/order", { method: "POST", body });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setError(t("errSend"));
        return;
      }
      setOrderNo(data.orderNo);
      setEmailed(Boolean(data.emailed));
      cart.clear();
      setStep("done");
    } catch {
      setError(t("errSend"));
    } finally {
      setBusy(false);
    }
  }

  const steps: { id: Step; label: string }[] = [
    { id: "details", label: t("stepDetails") },
    { id: "pay", label: t("stepPay") },
    { id: "done", label: t("stepDone") },
  ];

  if (step !== "done" && cart.lines.length === 0) {
    return (
      <div className="container narrow center page">
        <h1>{t("checkoutTitle")}</h1>
        <p className="lead">{t("emptyCheckout")}</p>
        <Link href="/#bead-garden" className="btn">
          {t("continueShopping")}
        </Link>
      </div>
    );
  }

  if (step === "done") {
    return (
      <div className="container narrow center page">
        <div className="success-mark" aria-hidden="true">
          ✿
        </div>
        <h1>{t("successTitle")}</h1>
        <p className="lead">{t("successText", { no: orderNo })}</p>
        {emailed && <p className="muted">{t("successEmailed", { email: form.email.trim() })}</p>}
        <Link href="/" className="btn">
          {t("backHome")}
        </Link>
      </div>
    );
  }

  return (
    <div className="container page">
      <h1>{t("checkoutTitle")}</h1>

      <ol className="steps">
        {steps.map((s, i) => (
          <li key={s.id} className={s.id === step ? "active" : ""}>
            <span>{i + 1}</span> {s.label}
          </li>
        ))}
      </ol>

      <div className="checkout-grid">
        <div>
          {step === "details" && (
            <form className="card form" onSubmit={goToPayment} noValidate>
              <label>
                {t("name")} *
                <input value={form.name} onChange={update("name")} autoComplete="name" required />
              </label>
              <label>
                {t("phone")} *
                <input value={form.phone} onChange={update("phone")} autoComplete="tel" inputMode="tel" required />
              </label>
              <label>
                {t("email")} *
                <input
                  type="email"
                  value={form.email}
                  onChange={update("email")}
                  autoComplete="email"
                  required
                />
              </label>
              <label>
                {t("lineId")}
                <input value={form.line} onChange={update("line")} autoComplete="off" />
              </label>
              <label>
                {t("address")} *
                <textarea value={form.address} onChange={update("address")} rows={3} autoComplete="street-address" required />
              </label>
              <label>
                {t("note")}
                <textarea value={form.note} onChange={update("note")} rows={2} />
              </label>
              <input
                className="hp"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={form.website}
                onChange={update("website")}
                name="website"
              />
              {error && <p className="error" role="alert">{error}</p>}
              <button type="submit" className="btn block">
                {t("continuePay")}
              </button>
            </form>
          )}

          {step === "pay" && (
            <div className="card pay">
              <h2>{t("payTitle")}</h2>
              <p>{t("payText", { total: money(cart.total) })}</p>
              <PayQR amount={cart.total} />

              <h3>{t("slipTitle")}</h3>
              <p className="muted">{t("slipHelp")}</p>
              <label className="btn ghost file-btn">
                {slip ? t("slipChange") : t("slipChoose")}
                <input type="file" accept="image/*,application/pdf" onChange={onSlip} hidden />
              </label>
              {slip && (
                <div className="slip">
                  {preview && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={preview} alt="" />
                  )}
                  <span>{slip.name}</span>
                </div>
              )}

              {error && <p className="error" role="alert">{error}</p>}
              <div className="pay-actions">
                <button type="button" className="btn ghost" onClick={() => setStep("details")} disabled={busy}>
                  {t("back")}
                </button>
                <button type="button" className="btn" onClick={confirmPayment} disabled={busy}>
                  {busy ? t("sending") : t("confirmPay")}
                </button>
              </div>
            </div>
          )}
        </div>

        <aside className="card summary">
          <h2>{t("orderSummary")}</h2>
          <ul>
            {cart.lines.map(({ uid, product, qty, opts, stems, ribbon, unit }) => (
              <li key={uid}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={product.image} alt="" />
                <span className="s-name">
                  {pick(product.name, lang)} × {qty}
                  {stems && (
                    <small className="s-addons">
                      {describeStems(stems, lang)} · {t("ribbonTitle")}: {pick(getRibbon(ribbon)!.name, lang)}
                    </small>
                  )}
                  {addonNames(opts, lang).length > 0 && (
                    <small className="s-addons">{addonNames(opts, lang).join(", ")}</small>
                  )}
                </span>
                <span>{money(unit * qty)}</span>
              </li>
            ))}
          </ul>
          <div className="row">
            <span>{t("subtotal")}</span>
            <span>{money(cart.subtotal)}</span>
          </div>
          <div className="row">
            <span>{t("shipping")}</span>
            <span>{cart.shipping === 0 ? t("free") : money(cart.shipping)}</span>
          </div>
          <div className="row total">
            <span>{t("total")}</span>
            <span>{money(cart.total)}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
