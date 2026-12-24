"use client";

import { useLang } from "@/lib/lang";
import { siteConfig } from "@/lib/config";
import { instagramUrl, lineUrl } from "@/lib/contact";


export default function ContactSection() {
  const { t } = useLang();
  const { email, instagram, line } = siteConfig.contact;
  const hasContact = Boolean(email || instagram || line);

  return (
    <>
      <section id="custom" className="section tint-sage">
        <div className="container narrow center">
          <h2>{t("customTitle")}</h2>
          <p className="lead">{t("customText")}</p>
          {hasContact && (
            <div className="contact-row">
              {instagram && (
                <a className="btn" href={instagramUrl(instagram)} target="_blank" rel="noopener noreferrer">
                  {t("contactInstagram")}
                </a>
              )}
              {email && (
                <a className="btn alt" href={`mailto:${email}`}>
                  {t("contactEmail")}
                </a>
              )}
              {line && (
                <a className="btn ghost" href={lineUrl(line)} target="_blank" rel="noopener noreferrer">
                  {t("contactLine")}
                </a>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
