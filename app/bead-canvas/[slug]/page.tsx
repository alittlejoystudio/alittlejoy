import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BeadCanvasDetail from "@/components/BeadCanvasDetail";
import { beadCanvases, getCanvas } from "@/lib/canvases";

type Params = { slug: string };

export function generateStaticParams() {
  return beadCanvases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const canvas = getCanvas(slug);
  if (!canvas) return {};
  return {
    title: `${canvas.title.en} | Bead Canvas | A Little Joy Studio`,
    description: canvas.description.en,
  };
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const canvas = getCanvas(slug);
  if (!canvas) notFound();
  return <BeadCanvasDetail canvas={canvas} />;
}
