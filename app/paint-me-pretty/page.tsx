import type { Metadata } from "next";
import PaintPage from "@/components/PaintPage";

export const metadata: Metadata = {
  title: "Paint Me Pretty | A Little Joy Studio",
};

export default function Page() {
  return <PaintPage />;
}
