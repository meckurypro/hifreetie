"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useCart } from "@/components/CartProvider";
import { formatNaira } from "@/lib/money";
import { NIGERIAN_STATES } from "@/lib/config";
import { LockIcon } from "@/components/Icons";

export function CheckoutClient({ deliveryFeeKobo, ordersOpen }: { deliveryFeeKobo: number; ordersOpen: boolean }) {
  const { lines, subtotalKobo, hydrated, setQuantity, remove, applyPrices } = useCart();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const hasPhysical = lines.some((l) => l.kind === "product");
  const fee = hasPhysical ? deliveryFeeKobo : 0;
  const total = subtotalKobo + fee;
  const items = useMemo(() => lines.map((l) => ({ kind: l.kind, id: l.id, quantity: l.quantity })), [lines]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const fd = new FormData(e.currentTarget);
    setBusy(true); setError("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          expectedTotalKobo: total,
          customer: {
            name: fd.get("name"), email: fd.get("email"), phone: fd.get("phone"),
            address: fd.get("address") || "", city: fd.get("city") || "", state: fd.get("state") || "",
            notes: fd.get("notes") || "", marketingOptIn: fd.get("marketing") === "on",
          },
          acceptTerms: fd.get("terms") === "on",
          website: fd.get("website") || "",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.status === 409 && json.code === "price_changed" && Array.isArray(json.items)) {
        applyPrices(json.items.map((i: any) => ({ kind: i.kind, id: i.id, unitKobo: i.unitKobo })));
      }
      if (!res.ok || !json.authorizationUrl) throw new Error(json.error || "We could not start the payment.");
      window.location.assign(json.authorizationUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setBusy(false);
    }
  }

  if (!hydrated) return <div className="min-h-[40vh]" aria-busy="true" />;

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-lg py-16 text-center">
        <h2 className="font-display font-semibold text-4xl">Your cart is empty</h2>
        <p className="mt-3 text-charcoal/85">Add something first, then come back to pay.</p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/shop" className="btn-ink">Shop supplements</Link>
          <Link href="/services" className="btn-dark-outline">View services</Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14" noValidate>
      <div className="space-y-10">
        <section aria-labelledby="co-contact">
          <h2 id="co-contact" className="font-display font-semibold text-2xl">Your details</h2>
          <p className="mt-1 text-sm text-charcoal/85">We use these to confirm your order and to reach you about delivery or your booking.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2"><label className="label" htmlFor="co-name">Full name</label><input id="co-name" name="name" required autoComplete="name" className="field" /></div>
            <div><label className="label" htmlFor="co-email">Email</label><input id="co-email" name="email" type="email" required autoComplete="email" inputMode="email" className="field" /></div>
            <div><label className="label" htmlFor="co-phone">Phone number</label><input id="co-phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="0814 581 9343" className="field" /></div>
          </div>
        </section>

        {hasPhysical && (
          <section aria-labelledby="co-delivery">
            <h2 id="co-delivery" className="font-display font-semibold text-2xl">Delivery address</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2"><label className="label" htmlFor="co-address">Street address</label><input id="co-address" name="address" required autoComplete="street-address" className="field" /></div>
              <div><label className="label" htmlFor="co-city">City or area</label><input id="co-city" name="city" required autoComplete="address-level2" className="field" /></div>
              <div><label className="label" htmlFor="co-state">State</label>
                <select id="co-state" name="state" required defaultValue="" autoComplete="address-level1" className="field">
                  <option value="" disabled>Select state</option>
                  {NIGERIAN_STATES.map((s) => <option key={s}>{s}</option>)}
                </select></div>
            </div>
          </section>
        )}

        <section aria-labelledby="co-notes">
          <h2 id="co-notes" className="font-display font-semibold text-2xl">Anything we should know?</h2>
          <label className="label mt-5" htmlFor="co-notes-field">Notes (optional)</label>
          <textarea id="co-notes-field" name="notes" rows={3} maxLength={1000} className="field resize-y" placeholder={hasPhysical ? "Delivery instructions, preferred call time…" : "Preferred date and time, number of attendees…"} />
        </section>
      </div>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-md bg-paper p-6 sm:p-7">
          <h2 className="font-display font-semibold text-2xl">Order summary</h2>
          <ul className="mt-4 divide-y divide-forest/10">
            {lines.map((l) => (
              <li key={`${l.kind}:${l.id}`} className="flex items-start justify-between gap-4 py-4">
                <div>
                  <p className="font-bold text-ink">{l.name}</p>
                  <p className="text-sm text-charcoal/85">{formatNaira(l.unitKobo)} {l.kind === "service" ? `${l.meta ?? "service"}` : ""}</p>
                  <div className="mt-2 flex items-center gap-3 text-sm">
                    <label className="sr-only" htmlFor={`q-${l.id}`}>Quantity for {l.name}</label>
                    <select id={`q-${l.id}`} value={l.quantity} onChange={(e) => setQuantity(l.kind, l.id, Number(e.target.value))} className="rounded-lg border border-forest/20 bg-white px-2 py-1.5 text-base">
                      {Array.from({ length: l.kind === "service" ? 10 : 20 }, (_, i) => i + 1).map((n) => <option key={n}>{n}</option>)}
                    </select>
                    <button type="button" onClick={() => remove(l.kind, l.id)} className="min-h-10 text-charcoal/85 underline-offset-4 hover:text-ink hover:underline">Remove</button>
                  </div>
                </div>
                <p className="font-medium tabular-nums">{formatNaira(l.unitKobo * l.quantity)}</p>
              </li>
            ))}
          </ul>
          <dl className="mt-2 space-y-2 border-t border-forest/15 pt-4 text-sm">
            <div className="flex justify-between"><dt className="text-charcoal/85">Subtotal</dt><dd className="tabular-nums">{formatNaira(subtotalKobo)}</dd></div>
            {hasPhysical && <div className="flex justify-between"><dt className="text-charcoal/85">Delivery</dt><dd className="tabular-nums">{fee ? formatNaira(fee) : "Free"}</dd></div>}
            <div className="flex items-baseline justify-between pt-2"><dt className="font-bold text-ink">Total</dt><dd className="text-2xl font-bold tabular-nums text-ink">{formatNaira(total)}</dd></div>
          </dl>

          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <div className="mt-6 space-y-3 text-sm text-charcoal/80">
            <label className="flex items-start gap-3"><input type="checkbox" name="terms" required className="mt-1 h-6 w-6 shrink-0 accent-forest" />
              <span>I agree to the <Link href="/terms" target="_blank" className="underline decoration-gold underline-offset-4">Terms of Service</Link>, <Link href="/privacy" target="_blank" className="underline decoration-gold underline-offset-4">Privacy Policy</Link> and <Link href="/refunds" target="_blank" className="underline decoration-gold underline-offset-4">Refunds policy</Link>.</span></label>
            <label className="flex items-start gap-3"><input type="checkbox" name="marketing" className="mt-1 h-6 w-6 shrink-0 accent-forest" /><span>Send me occasional offers and news (optional).</span></label>
          </div>

          {!ordersOpen && <p role="alert" className="mt-4 rounded-md bg-amber-50 px-4 py-3 text-sm text-amber-900">Online orders are paused right now. Please contact us and we will help you directly.</p>}
          {error && <p role="alert" className="mt-4 rounded-md bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
          <button type="submit" disabled={busy || !ordersOpen} className="btn-ink mt-5 w-full !min-h-[54px]">
            <LockIcon className="h-5 w-5" /> {busy ? "Redirecting to Paystack…" : `Pay ${formatNaira(total)}`}
          </button>
          <p className="mt-3 text-center text-sm text-charcoal/85">Secure payment by Paystack. We never see or store your card details.</p>
        </div>
      </aside>
    </form>
  );
}
