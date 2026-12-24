"use client";

import { useLang } from "@/lib/lang";

export default function ShippingPage() {
  const { t } = useLang();

  return (
    <>
      <section id="shipping" className="section">
        <div className="container narrow center">
          <h2>{t("shipTitle")}</h2>
          <p className="lead">{t("shipThanks")}</p>
          <p>{t("shipIntro")}</p>
          <div className="ship-card">
            <h3>{t("shipInfoTitle")}</h3>
            <ul>
              <li>{t("shipItem1")}</li>
              <li>{t("shipItem2")}</li>
              <li>{t("shipItem3")}</li>
              <li>{t("shipItemCost")}</li>
              <li>{t("shipItemPay")}</li>
            </ul>
            <p className="ship-note">{t("shipDuties")}</p>
          </div>
          <p className="ship-closing">{t("shipClosing")}</p>
        </div>
      </section>
    </>
  );
}
