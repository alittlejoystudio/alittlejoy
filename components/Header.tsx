"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang";
import { useCart } from "@/lib/cart";
import { siteConfig } from "@/lib/config";

export default function Header() {
  const { lang, setLang, t } = useLang();
  const { count, setOpen } = useCart();

  return (
    <header className="site-header">
      <div className="container header-row">
        <Link href="/" className="logo" aria-label="A Little Joy Studio">
          A Little Joy <span>Studio</span>
        </Link>

        <nav className="nav" aria-label="Main">
          <Link href="/#bead-garden">{t("navBeadGarden")}</Link>
          <Link href="/#paint-me-pretty">{t("navPaintMePretty")}</Link>
          <Link href="/#crafting-club">{t("navCraftingClub")}</Link>
        </nav>

        <div className="header-actions">
          {siteConfig.showLanguageSwitch && (
            <button
              type="button"
              className="pill-btn"
              onClick={() => setLang(lang === "en" ? "th" : "en")}
              aria-label={t("language")}
            >
              {lang === "en" ? "ไทย" : "EN"}
            </button>
          )}
          <button
            type="button"
            className="pill-btn cart-btn"
            onClick={() => setOpen(true)}
            aria-label={`${t("cart")} (${count})`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="9" cy="20" r="1.4" />
              <circle cx="18" cy="20" r="1.4" />
              <path d="M2.5 3.5h2.7l2.3 11.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 7.5H6" />
            </svg>
            {count > 0 && <span className="badge">{count}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}
