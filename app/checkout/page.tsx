import type { Metadata } from "next";
import Checkout from "@/components/Checkout";

export const metadata: Metadata = {
  title: "Checkout | A Little Joy Studio",
  robots: { index: false },
};

export default function CheckoutPage() {
  return <Checkout />;
}
