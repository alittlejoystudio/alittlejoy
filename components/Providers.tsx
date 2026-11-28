"use client";

import type { ReactNode } from "react";
import { LangProvider } from "@/lib/lang";
import { CartProvider } from "@/lib/cart";
import Header from "./Header";
import CartDrawer from "./CartDrawer";
import Footer from "./Footer";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <LangProvider>
      <CartProvider>
        <Header />
        <main>{children}</main>
        <Footer />
        <CartDrawer />
      </CartProvider>
    </LangProvider>
  );
}
