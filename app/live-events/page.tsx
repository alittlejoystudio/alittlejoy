import type { Metadata } from "next";
import LiveEventsPage from "@/components/LiveEventsPage";

export const metadata: Metadata = {
  title: "Live Events | A Little Joy Studio",
};

export default function Page() {
  return <LiveEventsPage />;
}
