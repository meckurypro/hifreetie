"use client";
import { useEffect } from "react";
import { useCart } from "@/components/CartProvider";
export function ClearCartOnPaid() {
  const { clear, hydrated } = useCart();
  useEffect(() => { if (hydrated) clear(); }, [hydrated, clear]);
  return null;
}
