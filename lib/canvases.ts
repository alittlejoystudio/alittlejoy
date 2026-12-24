import type { Localized } from "./products";

export type BeadCanvas = {
  slug: string;
  title: Localized;
  description: Localized; // separate paragraphs with a blank line
  materials: Localized;
  technique: Localized;
  features: Localized[]; // bullet points under the product details
  note: Localized; // text under "A Little Note"
  size?: string; // e.g. "10 x 10 cm". Leave out to hide the Size row.
  price?: number; // US dollars, shown as $250. Leave out to hide the price.
  status?: "available" | "sold"; // shows the tag on the photo. Leave out = available.
  images: string[]; // the first picture is the cover shown in the grid
  imageAlts: Localized[];
  videos?: { src: string; poster: string; alt: Localized }[]; // shown after the photos in the gallery
};

// BEAD CANVAS PIECES: each entry below is one tile in the Bead Canvas grid and one product page.
//   - Put the photos in public/bead-canvas/ (square, about 1000 x 1000 px, JPG, under 300 KB).
//   - The first photo in `images` is the cover in the grid.
//   - To add a piece: copy an entry, change slug, title, description, photos.
//   - `size`, `price` (US dollars) and `status` ("available" or "sold") are optional.
export const beadCanvases: BeadCanvas[] = [
  {
    slug: "dog-christmas-tree",
    title: { en: "A Pawsome Christmas", th: "A Pawsome Christmas" },
    description: {
      en: "Meet our curious little friend, taking a closer look at the sparkling decorations on the Christmas tree. This charming bead canvas captures one of those simple, heartwarming moments that make the festive season feel so special.\n\nCarefully created with tiny beads, each detail comes together to form a colourful, textured piece of art. Whether displayed on a shelf, styled in a cosy corner, or given as a thoughtful gift, it's a little reminder to find joy in the smallest moments.\n\nA little piece of Christmas magic, made by hand.",
      th: "มาทำความรู้จักเจ้าตัวน้อยขี้สงสัย ที่กำลังมองเครื่องประดับระยิบระยับบนต้นคริสต์มาสอย่างใกล้ชิด ผ้าใบลูกปัดชิ้นนี้บันทึกช่วงเวลาเรียบง่ายอันอบอุ่นหัวใจ ที่ทำให้เทศกาลแห่งความสุขพิเศษยิ่งขึ้น\n\nสร้างสรรค์อย่างประณีตด้วยลูกปัดเม็ดเล็กๆ ทุกรายละเอียดมารวมกันเป็นงานศิลปะที่เต็มไปด้วยสีสันและพื้นผิว จะวางไว้บนชั้น ตกแต่งมุมอบอุ่น หรือมอบเป็นของขวัญแสนใส่ใจ ก็เป็นเครื่องเตือนใจเล็กๆ ให้พบความสุขในช่วงเวลาเล็กๆ\n\nเวทมนตร์คริสต์มาสชิ้นน้อย ทำด้วยมือ",
    },
    price: 250,
    status: "available",
    materials: {
      en: "Seed beads and bugle beads on canvas",
      th: "ลูกปัดเม็ดเล็กและลูกปัดแก้วทรงยาวบนผ้าใบ",
    },
    technique: {
      en: "Handmade beadwork, rearranged piece by piece",
      th: "งานลูกปัดทำมือ จัดวางทีละเม็ดทีละชิ้น",
    },
    size: "10 cm x 10 cm x 1.3 cm",
    features: [
      { en: "Coated with resin for protection", th: "เคลือบเรซินเพื่อปกป้องชิ้นงาน" },
      { en: "Signed and titled on back", th: "ลงชื่อและชื่อผลงานไว้ด้านหลัง" },
      { en: "Hanger included at the back", th: "มีที่แขวนติดมาด้านหลัง" },
    ],
    note: {
      en: "Colours may appear slightly different depending on your screen. As each piece is handmade, every canvas has its own little character.",
      th: "สีอาจแตกต่างจากที่เห็นเล็กน้อยตามหน้าจอของคุณ เนื่องจากแต่ละชิ้นทำด้วยมือ ผ้าใบทุกชิ้นจึงมีเอกลักษณ์เล็กๆ เป็นของตัวเอง",
    },
    images: [
      "/bead-canvas/dog-christmas-tree-1.jpg",
      "/bead-canvas/dog-christmas-tree-5.jpg",
      "/bead-canvas/dog-christmas-tree-2.jpg",
      "/bead-canvas/dog-christmas-tree-3.jpg",
      "/bead-canvas/dog-christmas-tree-4.jpg",
    ],
    imageAlts: [
      {
        en: "A small square beaded canvas of a cream dog with brown ears and a red collar, sniffing a red bauble on a green bugle-bead Christmas tree against a purple sky",
        th: "ผ้าใบลูกปัดสี่เหลี่ยมจัตุรัสขนาดเล็ก ลายน้องหมาสีครีมใส่ปลอกคอสีแดงกำลังดมลูกบอลสีแดงบนต้นคริสต์มาสสีเขียว ท้องฟ้าสีม่วง",
      },
      {
        en: "The beaded canvas seen from an angle, showing its depth and the painted edges",
        th: "ผ้าใบลูกปัดมองจากมุมเอียง เห็นความหนาและขอบที่ทาสี",
      },
      { en: "Close-up of the dog's head in seed beads", th: "ภาพใกล้ของหัวน้องหมาที่ปักด้วยลูกปัดเม็ดเล็ก" },
      { en: "Close-up of green bugle beads and baubles on the tree", th: "ภาพใกล้ของลูกปัดแก้วทรงยาวสีเขียวและลูกบอลบนต้นไม้" },
      { en: "The beaded canvas held in a hand for scale", th: "ผ้าใบลูกปัดที่ถือไว้ในมือเพื่อให้เห็นขนาด" },
    ],
    videos: [
      {
        src: "/bead-canvas/dog-christmas-tree-video-1.mp4",
        poster: "/bead-canvas/dog-christmas-tree-video-1.jpg",
        alt: { en: "Video: a close look at the beadwork", th: "วิดีโอ: ภาพใกล้ของงานลูกปัด" },
      },
      {
        src: "/bead-canvas/dog-christmas-tree-video-2.mp4",
        poster: "/bead-canvas/dog-christmas-tree-video-2.jpg",
        alt: { en: "Video: the beaded canvas turning in the light", th: "วิดีโอ: ผ้าใบลูกปัดหมุนรับแสง" },
      },
    ],
  },
];

export function getCanvas(slug: string) {
  return beadCanvases.find((c) => c.slug === slug);
}
