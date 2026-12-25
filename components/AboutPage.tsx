"use client";

import { useLang } from "@/lib/lang";

const paragraphs = ["aboutP1", "aboutP2", "aboutP3", "aboutP4", "aboutP5"] as const;

export default function AboutPage() {
  const { t } = useLang();

  return (
    <section id="about" className="section about">
      <div className="container narrow">
        <div className="about-head">
          <h1>{t("aboutTitle")}</h1>
          <p className="about-tagline">{t("aboutTagline")}</p>
        </div>
        <div className="about-body">
          {paragraphs.map((k) => (
            <p key={k}>{t(k)}</p>
          ))}
          <p className="about-thanks">{t("aboutP6")}</p>
        </div>
        <div className="about-sign">
          <p className="about-name">{t("aboutSignName")}</p>
          <p className="about-role">{t("aboutSignRole")}</p>
        </div>
      </div>
    </section>
  );
}
