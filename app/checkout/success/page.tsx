import type { Metadata } from "next";
import Link from "next/link";
import { adminClient } from "@/lib/supabase/admin";
import { syncOrderWithPaystack } from "@/lib/orders";
import { formatNaira } from "@/lib/money";
import { ClearCartOnPaid } from "@/components/ClearCartOnPaid";
import { AutoRefresh } from "@/components/AutoRefresh";
import { CheckIcon } from "@/components/Icons";
import { siteConfig, telHref } from "@/lib/config";

export const metadata: Metadata = { title: "Payment status", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function SuccessPage({ searchParams }: { searchParams: Promise<{ reference?: string; trxref?: string }> }) {
  const sp = await searchParams;
  const reference = (sp.reference || sp.trxref || "").toUpperCase();
  if (!/^HFR-[A-Z0-9]{8}$/.test(reference)) {
    return <Shell title="We could not find that order" body="The payment link looks incomplete. If you were charged, please contact us with your payment receipt." />;
  }

  try { await syncOrderWithPaystack(reference); } catch (e) { console.error("sync failed", e); }

  const db = adminClient();
  const { data: order } = await db
    .from("site_orders")
    .select("id,reference,payment_status,customer_name,customer_email,total_kobo,has_physical")
    .eq("reference", reference)
    .maybeSingle();
  if (!order) return <Shell title="We could not find that order" body="Please contact us with your payment receipt and we will sort it out." />;
  const { data: items } = await db.from("site_order_items").select("name_snapshot,quantity,line_total_kobo").eq("order_id", order.id);
  const first = order.customer_name.split(" ")[0];

  if (order.payment_status === "paid") {
    return (
      <Shell tone="ok" title={`Thank you, ${first}`} body={order.has_physical ? "Your payment is confirmed. We will contact you to arrange delivery." : "Your payment is confirmed. We will contact you to confirm your booking."}>
        <ClearCartOnPaid />
        <Receipt order={order} items={items ?? []} />
        <p className="mt-6 text-sm text-charcoal/85">A receipt from Paystack has been sent to {order.customer_email}.</p>
      </Shell>
    );
  }
  if (order.payment_status === "pending") {
    return (
      <Shell title="Confirming your payment…" body="This usually takes a few seconds. This page will update by itself.">
        <AutoRefresh />
        <Receipt order={order} items={items ?? []} />
      </Shell>
    );
  }
  return (
    <Shell title="Payment was not completed" body="No money was taken, or it will be returned by your bank. Your cart is still saved, so you can try again.">
      <div className="mt-6 flex flex-col gap-3 sm:flex-row"><Link href="/checkout" className="btn-ink">Try again</Link><a href={telHref(siteConfig.phone)} className="btn-dark-outline">Call us</a></div>
    </Shell>
  );
}

function Receipt({ order, items }: { order: { reference: string; total_kobo: number }; items: { name_snapshot: string; quantity: number; line_total_kobo: number }[] }) {
  return (
    <div className="mt-8 rounded-md bg-paper p-6 text-left">
      <p className="text-sm text-charcoal/85">Order reference</p>
      <p className="font-display font-semibold text-2xl tracking-wide">{order.reference}</p>
      <ul className="mt-4 divide-y divide-forest/10 text-sm">
        {items.map((i, n) => (<li key={n} className="flex justify-between gap-4 py-2.5"><span>{i.name_snapshot} × {i.quantity}</span><span className="tabular-nums">{formatNaira(i.line_total_kobo)}</span></li>))}
      </ul>
      <p className="mt-3 flex justify-between border-t border-forest/15 pt-3 font-medium"><span>Total</span><span className="tabular-nums">{formatNaira(order.total_kobo)}</span></p>
    </div>
  );
}

function Shell({ title, body, tone, children }: { title: string; body: string; tone?: "ok"; children?: React.ReactNode }) {
  return (
    <div className="container-page py-16 sm:py-24">
      <div className="mx-auto max-w-xl text-center">
        {tone === "ok" && <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gold text-ink"><CheckIcon className="h-7 w-7" /></span>}
        <h1 className="mt-6 text-4xl sm:text-5xl">{title}</h1>
        <p className="mt-3 text-lg text-charcoal/85">{body}</p>
        {children}
        <Link href="/" className="mt-8 inline-block text-sm text-forest underline decoration-gold decoration-2 underline-offset-4">Back to home</Link>
      </div>
    </div>
  );
}
