"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { priceItems, type AddonId, type OrderLine, type Opts } from "./pricing";

type Entry = { uid: string; id: string; qty: number; opts: Opts; stems?: Record<string, number>; ribbon?: string };

const newUid = () => Math.random().toString(36).slice(2, 10);

type CartCtx = {
  lines: OrderLine[];
  count: number;
  subtotal: number;
  shipping: number;
  total: number;
  add: (id: string, n?: number) => void;
  addCustom: (stems: Record<string, number>, ribbon: string) => void;
  setRibbon: (uid: string, ribbon: string) => void;
  setQty: (uid: string, qty: number) => void;
  setAddon: (uid: string, addon: AddonId, on: boolean) => void;
  remove: (uid: string) => void;
  clear: () => void;
  open: boolean;
  setOpen: (open: boolean) => void;
};

const Ctx = createContext<CartCtx | null>(null);
const STORAGE_KEY = "alj-cart";
const MAX_QTY = 99;

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Entry[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const data = JSON.parse(raw);
        if (Array.isArray(data)) setItems(data);
        else if (data && typeof data === "object") {
          // older saved carts: { productId: qty }
          setItems(Object.entries(data).map(([id, qty]) => ({ uid: newUid(), id, qty: Number(qty) || 1, opts: {} })));
        }
      }
    } catch {
      /* ignore broken storage */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items, loaded]);

  const add = useCallback((id: string, n = 1) => {
    setItems((prev) => {
      const i = prev.findIndex((e) => e.id === id && Object.values(e.opts).every((v) => !v));
      if (i >= 0) {
        const next = [...prev];
        next[i] = { ...next[i], qty: Math.min(MAX_QTY, next[i].qty + n) };
        return next;
      }
      return [...prev, { uid: newUid(), id, qty: Math.min(MAX_QTY, n), opts: {} }];
    });
  }, []);

  const addCustom = useCallback((stems: Record<string, number>, ribbon: string) => {
    setItems((prev) => [...prev, { uid: newUid(), id: "custom-bouquet", qty: 1, opts: {}, stems, ribbon }]);
  }, []);

  const setRibbon = useCallback((uid: string, ribbon: string) => {
    setItems((prev) => prev.map((e) => (e.uid === uid ? { ...e, ribbon } : e)));
  }, []);

  const setQty = useCallback((uid: string, qty: number) => {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((e) => e.uid !== uid)
        : prev.map((e) => (e.uid === uid ? { ...e, qty: Math.min(MAX_QTY, qty) } : e))
    );
  }, []);

  const setAddon = useCallback((uid: string, addon: AddonId, on: boolean) => {
    setItems((prev) => prev.map((e) => (e.uid === uid ? { ...e, opts: { ...e.opts, [addon]: on } } : e)));
  }, []);

  const remove = useCallback((uid: string) => setQty(uid, 0), [setQty]);
  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartCtx>(() => {
    const priced = priceItems(items);
    const count = priced.lines.reduce((n, l) => n + l.qty, 0);
    return { ...priced, count, add, addCustom, setRibbon, setQty, setAddon, remove, clear, open, setOpen };
  }, [items, open, add, addCustom, setRibbon, setQty, setAddon, remove, clear]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart(): CartCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
