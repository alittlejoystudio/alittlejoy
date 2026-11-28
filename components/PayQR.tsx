"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import generatePayload from "promptpay-qr";
import { siteConfig } from "@/lib/config";
import { useLang } from "@/lib/lang";

// Shows a PromptPay QR with the exact amount when a PromptPay ID is configured,
// otherwise the static QR image from /public.
export default function PayQR({ amount }: { amount: number }) {
  const { t } = useLang();
  const [src, setSrc] = useState("");
  const dynamic = Boolean(siteConfig.promptPayId);

  useEffect(() => {
    if (!dynamic) {
      setSrc(siteConfig.qrImage);
      return;
    }
    let cancelled = false;
    const payload = generatePayload(siteConfig.promptPayId, { amount });
    QRCode.toDataURL(payload, { margin: 1, width: 360 }).then((url) => {
      if (!cancelled) setSrc(url);
    });
    return () => {
      cancelled = true;
    };
  }, [amount, dynamic]);

  return (
    <div className="qr-box">
      {src && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="QR" width={280} height={dynamic ? 280 : undefined} />
      )}
      {!dynamic && siteConfig.qrImage.endsWith("payment-qr.svg") && (
        <p className="qr-note">{t("qrSample")}</p>
      )}
    </div>
  );
}
