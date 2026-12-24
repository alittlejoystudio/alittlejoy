export type Localized = { en: string; th: string };

export type Product = {
  id: string;
  name: Localized;
  price: number; // Thai baht
  usd?: number; // US dollars, shown in brackets after the baht price
  image: string;
  video?: string; // optional: shows a "Watch video" button on the card
  soldOut?: boolean; // add  soldOut: true,  to show "Sold out" and stop customers adding it
};

// PRODUCT PHOTOS: each product's picture is the `image` line below.
//   - Put your photo in public/products/ (portrait 4:5, about 800 x 1000 px, JPG, under 300 KB).
//   - Then change that product's `image` to the new file name, e.g. "/products/rose-white.jpg".
//   - To add a video to a product, put the .mp4 in public/products/ (about 720 px wide, under 5 MB)
//     and add a line like  video: "/products/hydrangea-blue.mp4",  to that product.
// To add a product: add a new entry here and drop its photo into public/products/.
export const products: Product[] = [
  {
    id: "hydrangea-blue",
    name: {
      en: "Hydrangea Bouquet - Blue",
      th: "ช่อไฮเดรนเยีย - สีน้ำเงิน",
    },
    price: 89,
    usd: 3,
    image: "/products/hydrangea-blue.jpg",
    video: "/products/hydrangea-blue.mp4",
  },
  {
    id: "rose-white",
    name: {
      en: "Rose Bouquet - White",
      th: "ช่อกุหลาบ - สีขาว",
    },
    price: 89,
    usd: 3,
    image: "/products/rose-white.jpg",
    video: "/products/rose-white.mp4",
  },
  {
    id: "tulip-purple",
    name: {
      en: "Tulip Bouquet - Purple",
      th: "ช่อทิวลิป - สีม่วง",
    },
    price: 89,
    usd: 3,
    image: "/products/tulip-purple.jpg",
    video: "/products/tulip-purple.mp4",
  },
  {
    id: "sakura-yellow",
    name: {
      en: "Sakura Bouquet - Yellow",
      th: "ช่อซากุระ - สีเหลือง",
    },
    price: 89,
    usd: 3,
    image: "/products/sakura-yellow.jpg",
    video: "/products/sakura-yellow.mp4",
  },
  {
    id: "tulip-pink",
    name: {
      en: "Tulip Bouquet - Pink",
      th: "ช่อทิวลิป - สีชมพู",
    },
    price: 89,
    usd: 3,
    image: "/products/tulip-pink.jpg",
    video: "/products/tulip-pink.mp4",
  },
];

// BUILD YOUR OWN BOUQUET (shop by stem)
// The customer picks stems; the price is BASE_PRICE for up to INCLUDED_MAIN main flowers plus
// INCLUDED_FILLER filler flowers, then EXTRA_MAIN / EXTRA_FILLER baht for each stem beyond that.
// Change the numbers below and they update everywhere (page, cart, checkout, order emails).
export const BOUQUET = {
  basePrice: 89,
  basePriceUsd: 3,
  includedMain: 4,
  includedFiller: 4,
  extraMain: 10,
  extraFiller: 10,
  extraUsd: 0.5, // US dollars for each extra stem (main or filler)
  maxPerStem: 20,
} as const;

export type Stem = {
  id: string;
  role: "main" | "filler";
  name: Localized;
  image: string; // swap for your own photo (portrait 4:5, about 800 x 1000 px) in public/products/
  video?: string;
  soldOut?: boolean; // set automatically from the soldOutStems list below
};

// STEMS OUT OF STOCK: list their ids here, e.g. ["lily-red", "daisy-white"]. Remove the id when back in stock.
export const soldOutStems: string[] = [];

// media: false = drawing only, "photo" = public/products/stem-<id>.jpg, true = that photo AND stem-<id>.mp4 (video button).
const stem = (id: string, role: Stem["role"], en: string, th: string, media: boolean | "photo" = false): Stem => ({
  id,
  role,
  name: { en, th },
  image: `/products/stem-${id}.${media ? "jpg" : "svg"}`,
  video: media === true ? `/products/stem-${id}.mp4` : undefined,
  soldOut: soldOutStems.includes(id),
});

// MAIN flowers (ดอกหลัก) first, then FILLER flowers (ดอกเสริม).
// Flowers with real photos come first; the two tulips (still drawings) are last.
// The filler flowers below are placeholders: rename them and add your own photos.
export const stems: Stem[] = [
  stem("hydrangea-blue", "main", "Hydrangea - Blue", "ไฮเดรนเยีย - สีน้ำเงิน", true),
  stem("rose-white", "main", "Rose - White", "กุหลาบ - สีขาว", true),
  stem("sakura-yellow", "main", "Sakura - Yellow", "ซากุระ - สีเหลือง", true),
  stem("lily-red", "main", "Lily - Red", "ลิลลี่ - สีแดง", true),
  stem("dogwood-pink", "main", "Dogwood - Pink", "ดอกด็อกวู้ด - สีชมพู", true),
  stem("tulip-pearl", "main", "Tulip - Pearl", "ทิวลิป - สีมุก", true),
  stem("tulip-pink", "main", "Tulip - Pink (Mixed)", "ทิวลิป - สีชมพู (คละแบบ)", "photo"),
  stem("tulip-red", "main", "Tulip - Red (Mixed)", "ทิวลิป - สีแดง (คละแบบ)", "photo"),
  stem("aster-blue", "filler", "Aster - Blue", "แอสเตอร์ - สีน้ำเงิน", true),
  stem("aster-yellow", "filler", "Aster - Yellow", "แอสเตอร์ - สีเหลือง", true),
  stem("gypso-white","filler","Gypso - White","ยิปโซ - สีขาว",true),
  stem("shops-choice", "filler", "Shop's Choice", "ให้ร้านเลือกให้", "photo"),
];

// RIBBON COLOURS for custom bouquets. Add, remove or rename colours here (hex = the swatch colour shown on the page).
export const RIBBONS = [
  { id: "light-champagne", hex: "#F1E0C8", name: { en: "Light champagne", th: "แชมเปญอ่อน" } },
  { id: "smoke-silver", hex: "#B9BEC3", name: { en: "Smoke silver", th: "เงินสโมก" } },
  { id: "yellow", hex: "#F2D45C", name: { en: "Yellow", th: "เหลือง" } },
  { id: "peach", hex: "#F6B99B", name: { en: "Peach", th: "พีช" } },
  { id: "pink", hex: "#F2A6C0", name: { en: "Pink", th: "ชมพู" } },
  { id: "purple", hex: "#9A7BC0", name: { en: "Purple", th: "ม่วง" } },
  { id: "haze-blue", hex: "#9DB8D6", name: { en: "Haze blue", th: "ฟ้าหม่น" } },
  { id: "dark-green", hex: "#2F5D46", name: { en: "Dark green", th: "เขียวเข้ม" } },
  { id: "ruby", hex: "#9B1B3A", name: { en: "Ruby", th: "แดงทับทิม" } },
] as const;

export function getRibbon(id: string | undefined) {
  return RIBBONS.find((r) => r.id === id);
}

export type StemCounts = Record<string, number>;

export function getStem(id: string): Stem | undefined {
  return stems.find((s) => s.id === id);
}

export function countByRole(counts: StemCounts) {
  let main = 0;
  let filler = 0;
  for (const [id, n] of Object.entries(counts)) {
    const st = getStem(id);
    if (!st || !(n > 0)) continue;
    if (st.role === "main") main += n;
    else filler += n;
  }
  return { main, filler };
}

export function bouquetPrice(counts: StemCounts) {
  const { main, filler } = countByRole(counts);
  const extraMain = Math.max(0, main - BOUQUET.includedMain);
  const extraFiller = Math.max(0, filler - BOUQUET.includedFiller);
  return {
    main,
    filler,
    extraMain,
    extraFiller,
    total: BOUQUET.basePrice + extraMain * BOUQUET.extraMain + extraFiller * BOUQUET.extraFiller,
  };
}

export function describeStems(counts: StemCounts, lang: "en" | "th"): string {
  return stems
    .filter((s) => counts[s.id] > 0)
    .map((s) => `${s.name[lang]} × ${counts[s.id]}`)
    .join(", ");
}

// The cart/order line used for every "build your own" bouquet.
export const customBouquet: Product = {
  id: "custom-bouquet",
  name: { en: "Custom bouquet (your own stems)", th: "ช่อดอกไม้ที่คุณเลือกเอง" },
  price: BOUQUET.basePrice,
  image: "/products/stem-hydrangea-blue.jpg",
};

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id) ?? (id === customBouquet.id ? customBouquet : undefined);
}
