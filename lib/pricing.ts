import { getProduct, getStem, getRibbon, bouquetPrice, BOUQUET, type Product, type StemCounts } from "./products";
import { siteConfig } from "./config";

// ADD-ONS: each bouquet costs its base price (ribbon included). Customers can tick these in the cart.
// Change the prices here and they update everywhere (cart, checkout, order emails).
export const ADDONS = [
  { id: "magnet", price: 0, usd: 0, name: { en: "Magnet", th: "แม่เหล็ก" } },
  { id: "keychain", price: 10, usd: 0.5, name: { en: "Key chain", th: "พวงกุญแจ" } },
  { id: "vase", price: 10, usd: 0.5, name: { en: "Vase", th: "แจกัน" } },
] as const;

export type AddonId = (typeof ADDONS)[number]["id"];
export type Opts = Partial<Record<AddonId, boolean>>;

export type OrderLine = {
  uid: string;
  product: Product;
  qty: number;
  opts: Opts;
  ribbon?: string; // ribbon colour id, custom bouquets only
  stems?: StemCounts; // only for "build your own" bouquets
  unit: number; // price of one bouquet including add-ons
};

export type Pricing = {
  lines: OrderLine[];
  subtotal: number;
  shipping: number;
  total: number;
};

export type RawItem = { uid?: string; id: string; qty: number; opts?: Opts; stems?: Record<string, unknown>; ribbon?: string };

export function unitPrice(base: number, opts: Opts): number {
  return base + ADDONS.reduce((s, a) => s + (opts[a.id] ? a.price : 0), 0);
}

export function addonNames(opts: Opts, lang: "en" | "th"): string[] {
  return ADDONS.filter((a) => opts[a.id]).map((a) => a.name[lang]);
}

// Shared by the cart (browser) and the order API (server).
// The server always recomputes prices from the product list, never from the browser.
function cleanStems(raw: Record<string, unknown> | undefined): StemCounts {
  const out: StemCounts = {};
  for (const [id, v] of Object.entries(raw ?? {})) {
    const n = Math.floor(Number(v));
    if (getStem(id) && !getStem(id)?.soldOut && n > 0) out[id] = Math.min(BOUQUET.maxPerStem, n);
  }
  return out;
}

export function priceItems(items: RawItem[]): Pricing {
  const lines: OrderLine[] = [];
  items.forEach((item, i) => {
    const product = getProduct(item.id);
    if (!product || product.soldOut || !(item.qty > 0)) return;
    const opts: Opts = {};
    for (const a of ADDONS) if (item.opts?.[a.id] === true) opts[a.id] = true;
    const custom = product.id === "custom-bouquet";
    const stems = custom ? cleanStems(item.stems) : undefined;
    if (custom && Object.keys(stems!).length === 0) return;
    const ribbon = custom ? getRibbon(item.ribbon)?.id : undefined;
    if (custom && !ribbon) return;
    const base = custom ? bouquetPrice(stems!).total : product.price;
    lines.push({ uid: item.uid || String(i), product, qty: item.qty, opts, stems, ribbon, unit: unitPrice(base, opts) });
  });
  const subtotal = lines.reduce((sum, l) => sum + l.unit * l.qty, 0);
  const shipping = subtotal > 0 ? siteConfig.shippingFee : 0;
  return { lines, subtotal, shipping, total: subtotal + shipping };
}
