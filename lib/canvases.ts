import type { Localized } from "./products";

export type BeadCanvas = {
  slug: string;
  title: Localized;
  description: Localized;
  materials: Localized;
  size?: string; // e.g. "10 x 10 cm". Leave out to hide the Size row.
  price?: number; // Thai baht. Leave out to hide the Price row.
  images: string[]; // the first picture is the cover shown in the grid
  imageAlts: Localized[];
};

// BEAD CANVAS PIECES: each entry below is one tile in the Bead Canvas grid and one product page.
//   - Put the photos in public/bead-canvas/ (square, about 1000 x 1000 px, JPG, under 300 KB).
//   - The first photo in `images` is the cover in the grid.
//   - To add a piece: copy an entry, change slug, title, description, photos.
//   - `size` and `price` are optional: add them when you want them shown.
export const beadCanvases: BeadCanvas[] = [
  {
    slug: "dog-christmas-tree",
    title: { en: "Dog & Christmas Tree", th: "น้องหมากับต้นคริสต์มาส" },
    description: {
      en: "A miniature canvas stitched entirely in beads. Fine seed beads for the dog and sky, long glass bugle beads for the tree.",
      th: "ผ้าใบขนาดจิ๋วที่ปักด้วยลูกปัดทั้งชิ้น ใช้ลูกปัดเม็ดเล็กทำน้องหมาและท้องฟ้า และลูกปัดแก้วทรงยาวทำต้นไม้",
    },
    materials: {
      en: "Seed beads and bugle beads on canvas",
      th: "ลูกปัดเม็ดเล็กและลูกปัดแก้วทรงยาวบนผ้าใบ",
    },
    images: [
      "/bead-canvas/dog-christmas-tree-1.jpg",
      "/bead-canvas/dog-christmas-tree-2.jpg",
      "/bead-canvas/dog-christmas-tree-3.jpg",
      "/bead-canvas/dog-christmas-tree-4.jpg",
    ],
    imageAlts: [
      {
        en: "A small square beaded canvas of a cream dog with brown ears and a red collar, sniffing a red bauble on a green bugle-bead Christmas tree against a purple sky",
        th: "ผ้าใบลูกปัดสี่เหลี่ยมจัตุรัสขนาดเล็ก ลายน้องหมาสีครีมใส่ปลอกคอสีแดงกำลังดมลูกบอลสีแดงบนต้นคริสต์มาสสีเขียว ท้องฟ้าสีม่วง",
      },
      { en: "Close-up of the dog's head in seed beads", th: "ภาพใกล้ของหัวน้องหมาที่ปักด้วยลูกปัดเม็ดเล็ก" },
      { en: "Close-up of green bugle beads and baubles on the tree", th: "ภาพใกล้ของลูกปัดแก้วทรงยาวสีเขียวและลูกบอลบนต้นไม้" },
      { en: "The beaded canvas held in a hand for scale", th: "ผ้าใบลูกปัดที่ถือไว้ในมือเพื่อให้เห็นขนาด" },
    ],
  },
];

export function getCanvas(slug: string) {
  return beadCanvases.find((c) => c.slug === slug);
}
