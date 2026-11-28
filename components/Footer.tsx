"use client";

import { useLang } from "@/lib/lang";
import { siteConfig } from "@/lib/config";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="site-footer">
      <div className="container">
        <p className="footer-tagline">{t("tagline")}</p>
        <p className="footer-small">
          © {new Date().getFullYear()} {siteConfig.name}. {t("rights")}
        </p>
      </div>
    </footer>
  );
}
