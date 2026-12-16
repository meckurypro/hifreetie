"use client";

import { useState } from "react";
import { useCart, type CartLine } from "@/components/CartProvider";
import { CheckIcon, MinusIcon, PlusIcon } from "@/components/Icons";

type Props = {
  line: Omit<CartLine, "quantity">;
  label?: string;
  className?: string;
  withQuantity?: boolean;
  disabled?: boolean;
};

export function AddToCartButton({ line, label = "Add to cart", className = "btn-ink w-full", withQuantity = false, disabled }: Props) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [done, setDone] = useState(false);

  function onAdd() {
    add(line, qty);
    setDone(true);
    setTimeout(() => setDone(false), 1600);
  }

  const button = (
    <button type="button" onClick={onAdd} disabled={disabled} className={className}>
      {done ? (<><CheckIcon className="h-5 w-5" /> Added</>) : disabled ? "Sold out" : label}
    </button>
  );
  if (!withQuantity) return button;

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="inline-flex h-12 items-center self-start rounded-[3px] border border-charcoal/45 bg-white">
        <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-12 w-12 place-items-center rounded-[3px] hover:bg-forest/10"><MinusIcon className="h-4 w-4" /></button>
        <span className="min-w-8 text-center font-medium tabular-nums" aria-live="polite">{qty}</span>
        <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(50, q + 1))} className="grid h-12 w-12 place-items-center rounded-[3px] hover:bg-forest/10"><PlusIcon className="h-4 w-4" /></button>
      </div>
      {button}
    </div>
  );
}
