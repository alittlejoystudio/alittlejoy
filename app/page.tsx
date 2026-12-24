import type { Metadata } from "next";
import BeadCanvasGrid from "@/components/BeadCanvasGrid";

export const metadata: Metadata = {
  title: "Bead Canvas | A Little Joy Studio",
  description: "Little beads, little works of art. Miniature canvases stitched in beads by A Little Joy Studio.",
};

export default function Page() {
  return <BeadCanvasGrid />;
}
