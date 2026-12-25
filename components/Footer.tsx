"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang";
import { siteConfig } from "@/lib/config";
import { instagramUrl } from "@/lib/contact";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="site-footer">
      <div className="container">
        <p className="footer-tagline">{t("tagline")}</p>
        <p className="footer-links">
          <Link href="/shipping">{t("shipTitle")}</Link>
          {siteConfig.contact.email && <a href={`mailto:${siteConfig.contact.email}`}>{t("footerEmail")}</a>}
          {siteConfig.contact.instagram && (
            <a href={instagramUrl(siteConfig.contact.instagram)} target="_blank" rel="noopener noreferrer">
              {t("contactInstagram")}
            </a>
          )}
        </p>
        <p className="footer-small">
          © {new Date().getFullYear()} {siteConfig.name}. {t("rights")}
        </p>
      </div>
    </footer>
  );
}
