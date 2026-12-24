import type { Metadata } from "next";
import ShippingPage from "@/components/ShippingPage";

export const metadata: Metadata = {
  title: "Worldwide Shipping | A Little Joy Studio",
};

export default function Page() {
  return <ShippingPage />;
}
