"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { useCart } from "@/components/CartProvider";
import { CloseIcon, MinusIcon, PlusIcon, BagIcon } from "@/components/Icons";
import { formatNaira } from "@/lib/money";
import { ProductArt } from "@/components/ProductArt";

export function CartDrawer() {
  const { drawerOpen, closeDrawer, lines, subtotalKobo, setQuantity, remove } = useCart();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeDrawer();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [drawerOpen, closeDrawer]);

  if (!drawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Your cart">
      <button type="button" aria-label="Close cart" className="absolute inset-0 bg-ink/60 backdrop-blur-[2px]" onClick={closeDrawer} />
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-ivory shadow-2xl">
        <div className="flex items-center justify-between border-b border-forest/10 px-5 py-4">
          <h2 className="font-display font-semibold text-2xl">Your cart</h2>
          <button ref={closeRef} type="button" onClick={closeDrawer} aria-label="Close cart" className="grid h-11 w-11 place-items-center rounded-md hover:bg-forest/10"><CloseIcon className="h-6 w-6" /></button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <BagIcon className="h-10 w-10 text-gold-dark" />
            <p className="font-display font-semibold text-2xl">Nothing here yet</p>
            <p className="text-charcoal/85">Book a service or add a product to get started.</p>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <Link href="/shop" onClick={closeDrawer} className="btn-ink">Shop supplements</Link>
              <Link href="/services" onClick={closeDrawer} className="btn-dark-outline">View services</Link>
            </div>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-forest/10 overflow-y-auto px-5">
              {lines.map((l) => (
                <li key={`${l.kind}:${l.id}`} className="flex gap-4 py-5">
                  <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-md bg-deep">
                    {l.kind === "product" ? (
                      l.imageUrl ? <Image src={l.imageUrl} alt="" fill sizes="64px" className="object-cover" /> : <ProductArt art={l.art ?? "leaf"} className="absolute inset-0 m-auto h-full w-auto" />
                    ) : (
                      <span className="absolute inset-0 grid place-items-center font-display font-semibold text-2xl text-gold-light">H</span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between gap-3">
                      <Link href={l.kind === "product" ? `/shop/${l.slug}` : `/services/${l.slug}`} onClick={closeDrawer} className="font-display font-semibold text-lg leading-snug hover:text-forest">{l.name}</Link>
                      <p className="font-medium tabular-nums">{formatNaira(l.unitKobo * l.quantity)}</p>
                    </div>
                    <p className="mt-0.5 text-sm text-charcoal/85">{l.kind === "service" ? `Service, ${l.meta ?? ""}`.replace(/, $/, "") : l.meta}, {formatNaira(l.unitKobo)} each</p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex h-12 items-center rounded-md border border-charcoal/45 bg-white">
                        <button type="button" aria-label={`Decrease ${l.name}`} onClick={() => setQuantity(l.kind, l.id, l.quantity - 1)} className="grid h-12 w-12 place-items-center rounded-md hover:bg-forest/10"><MinusIcon className="h-4 w-4" /></button>
                        <span className="min-w-6 text-center text-sm tabular-nums">{l.quantity}</span>
                        <button type="button" aria-label={`Increase ${l.name}`} onClick={() => setQuantity(l.kind, l.id, l.quantity + 1)} className="grid h-12 w-12 place-items-center rounded-md hover:bg-forest/10"><PlusIcon className="h-4 w-4" /></button>
                      </div>
                      <button type="button" onClick={() => remove(l.kind, l.id)} className="min-h-10 px-2 text-sm text-charcoal/85 underline-offset-4 hover:text-ink hover:underline">Remove</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-forest/10 bg-paper px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5">
              <div className="flex items-baseline justify-between">
                <span className="text-charcoal/85">Subtotal</span>
                <span className="text-2xl font-bold text-ink">{formatNaira(subtotalKobo)}</span>
              </div>
              <p className="mt-1 text-sm text-charcoal/85">Delivery (if any) is shown at checkout.</p>
              <Link href="/checkout" onClick={closeDrawer} className="btn-ink mt-4 w-full">Checkout</Link>
              <button type="button" onClick={closeDrawer} className="mt-2 min-h-11 w-full text-sm text-charcoal/85 hover:text-ink">Continue browsing</button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
