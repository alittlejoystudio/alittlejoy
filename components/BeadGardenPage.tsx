"use client";

import { useLang } from "@/lib/lang";
import { products } from "@/lib/products";
import ProductCard from "./ProductCard";
import BouquetBuilder from "./BouquetBuilder";
import ContactSection from "./ContactSection";

export default function BeadGardenPage() {
  const { t } = useLang();

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-text">
            {/* LOGO: public/logo/seal-dusty-rose.svg. For the blush version use /logo/seal-blush.svg */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hero-seal" src="/logo/seal-botanical.svg" alt="A Little Joy Studio" width="150" height="150" />
            <p className="eyebrow">{t("tagline")}</p>
            <h1>
              {(() => {
                const [first, ...rest] = t("heroTitle").split(", ");
                return rest.length ? (
                  <>
                    {first},<br />
                    {rest.join(", ")}
                  </>
                ) : (
                  first
                );
              })()}
            </h1>
            <p className="lead">{t("heroText")}</p>
            <a href="#bead-garden" className="btn">
              {t("shopNow")}
            </a>
          </div>
          <div className="hero-art">
            {/* PHOTO TO REPLACE (top of the page): public/bead-garden.jpg
                Keep the same file name to swap it without touching this code.
                Portrait 4:5, about 1000 x 1275 px, JPG, under 300 KB.
                Update the description (alt text) in lib/i18n.ts > beadGardenAlt. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/bead-garden.jpg" alt={t("beadGardenAlt")} />
          </div>
        </div>
      </section>

      <section id="bead-garden" className="section">
        <div className="container">
          <div className="section-head">
            <h2>{t("beadGardenTitle")}</h2>
            <p>{t("beadGardenSub")}</p>
          </div>
          <div className="grid">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          {/* BUILD YOUR OWN BOUQUET (shop by stem): stems and prices live in lib/products.ts */}
          <BouquetBuilder />
          <p className="garden-ship-note">{t("shipNoteGarden")}</p>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
