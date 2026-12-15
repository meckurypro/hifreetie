"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { CartKind, Product } from "@/lib/types";

export type CartLine = {
  kind: CartKind;
  id: string;
  slug: string;
  name: string;
  unitKobo: number;
  quantity: number;
  art?: Product["art"];
  imageUrl?: string | null;
  meta?: string | null;
};

type CartCtx = {
  lines: CartLine[];
  count: number;
  subtotalKobo: number;
  hydrated: boolean;
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  add: (line: Omit<CartLine, "quantity">, quantity?: number) => void;
  setQuantity: (kind: CartKind, id: string, quantity: number) => void;
  remove: (kind: CartKind, id: string) => void;
  clear: () => void;
  applyPrices: (updates: { kind: CartKind; id: string; unitKobo: number }[]) => void;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "hifreety-cart-v1";
const maxQty = (kind: CartKind) => (kind === "service" ? 10 : 50);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setLines(parsed.filter((l) => l && l.id && l.kind && l.quantity > 0));
      }
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch {}
  }, [lines, hydrated]);

  const add = useCallback((line: Omit<CartLine, "quantity">, quantity = 1) => {
    setLines((prev) => {
      const i = prev.findIndex((l) => l.kind === line.kind && l.id === line.id);
      if (i >= 0) {
        const next = [...prev];
        next[i] = { ...next[i], ...line, quantity: Math.min(maxQty(line.kind), next[i].quantity + quantity) };
        return next;
      }
      return [...prev, { ...line, quantity: Math.min(maxQty(line.kind), quantity) }];
    });
    setDrawerOpen(true);
  }, []);

  const setQuantity = useCallback((kind: CartKind, id: string, quantity: number) => {
    setLines((prev) =>
      prev.flatMap((l) => (l.kind === kind && l.id === id ? (quantity <= 0 ? [] : [{ ...l, quantity: Math.min(maxQty(kind), quantity) }]) : [l]))
    );
  }, []);

  const remove = useCallback((kind: CartKind, id: string) => setLines((p) => p.filter((l) => !(l.kind === kind && l.id === id))), []);
  const clear = useCallback(() => setLines([]), []);
  const applyPrices = useCallback((updates: { kind: CartKind; id: string; unitKobo: number }[]) => {
    setLines((prev) => prev.map((l) => {
      const u = updates.find((x) => x.kind === l.kind && x.id === l.id);
      return u ? { ...l, unitKobo: u.unitKobo } : l;
    }));
  }, []);

  const value = useMemo<CartCtx>(() => ({
    lines,
    count: lines.reduce((n, l) => n + l.quantity, 0),
    subtotalKobo: lines.reduce((n, l) => n + l.quantity * l.unitKobo, 0),
    hydrated,
    drawerOpen,
    openDrawer: () => setDrawerOpen(true),
    closeDrawer: () => setDrawerOpen(false),
    add, setQuantity, remove, clear, applyPrices,
  }), [lines, hydrated, drawerOpen, add, setQuantity, remove, clear, applyPrices]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}
