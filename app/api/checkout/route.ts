import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { adminClient } from "@/lib/supabase/admin";
import { checkoutSchema } from "@/lib/validation";
import { initializeTransaction } from "@/lib/paystack";
import { clientIp, rateLimit } from "@/lib/ratelimit";
import { siteConfig } from "@/lib/config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
function makeReference() {
  const bytes = crypto.randomBytes(8);
  let s = "";
  for (let i = 0; i < 8; i++) s += ALPHABET[bytes[i] % ALPHABET.length];
  return `HFR-${s}`;
}

export async function POST(req: Request) {
  if (!rateLimit(`checkout:${clientIp(req)}`, 8, 60_000)) {
    return NextResponse.json({ error: "Too many attempts. Please wait a minute and try again." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return NextResponse.json({ error: first?.message || "Please check your details.", field: first?.path?.join(".") }, { status: 422 });
  }
  const { items, customer, expectedTotalKobo, website } = parsed.data;
  if (website) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  try {
    const db = adminClient();

    const { data: settingsRows } = await db.from("site_settings").select("key,value");
    const settings = Object.fromEntries((settingsRows ?? []).map((r) => [r.key, r.value]));
    if (settings.orders_open === false) {
      return NextResponse.json({ error: "Orders are paused right now. Please contact us and we will help." }, { status: 503 });
    }

    // Merge duplicate lines
    const merged = new Map<string, { kind: "product" | "service"; id: string; quantity: number }>();
    for (const it of items) {
      const k = `${it.kind}:${it.id}`;
      const cur = merged.get(k);
      merged.set(k, { ...it, quantity: Math.min(50, (cur?.quantity ?? 0) + it.quantity) });
    }
    const lines = [...merged.values()];
    const productIds = lines.filter((l) => l.kind === "product").map((l) => l.id);
    const serviceIds = lines.filter((l) => l.kind === "service").map((l) => l.id);

    const [{ data: products }, { data: services }] = await Promise.all([
      productIds.length
        ? db.from("site_products").select("id,name,price_kobo,stock,is_active").in("id", productIds)
        : Promise.resolve({ data: [] as any[] }),
      serviceIds.length
        ? db.from("site_services").select("id,name,price_kobo,is_active").in("id", serviceIds)
        : Promise.resolve({ data: [] as any[] }),
    ]);

    const pMap = new Map((products ?? []).map((p: any) => [p.id, p]));
    const sMap = new Map((services ?? []).map((s: any) => [s.id, s]));

    const orderItems: {
      kind: "product" | "service"; product_id: string | null; service_id: string | null;
      name_snapshot: string; unit_price_kobo: number; quantity: number; line_total_kobo: number;
    }[] = [];

    for (const l of lines) {
      const rec: any = l.kind === "product" ? pMap.get(l.id) : sMap.get(l.id);
      if (!rec || !rec.is_active) {
        return NextResponse.json({ error: "An item in your cart is no longer available. Please review your cart." }, { status: 409 });
      }
      if (!rec.price_kobo) {
        return NextResponse.json({ error: `${rec.name} is quote-only. Please request a quote instead.` }, { status: 409 });
      }
      if (l.kind === "product" && rec.stock !== null && rec.stock < l.quantity) {
        return NextResponse.json({ error: `Only ${rec.stock} of ${rec.name} left in stock.` }, { status: 409 });
      }
      orderItems.push({
        kind: l.kind,
        product_id: l.kind === "product" ? l.id : null,
        service_id: l.kind === "service" ? l.id : null,
        name_snapshot: rec.name,
        unit_price_kobo: Number(rec.price_kobo),
        quantity: l.quantity,
        line_total_kobo: Number(rec.price_kobo) * l.quantity,
      });
    }

    const hasPhysical = orderItems.some((i) => i.kind === "product");
    if (hasPhysical && (customer.address.length < 5 || customer.city.length < 2 || !customer.state)) {
      return NextResponse.json({ error: "Please enter your delivery address, city and state.", field: "address" }, { status: 422 });
    }

    const subtotal = orderItems.reduce((n, i) => n + i.line_total_kobo, 0);
    const deliveryFee = hasPhysical ? Math.max(0, Number(settings.delivery_fee_kobo ?? 0) || 0) : 0;
    const total = subtotal + deliveryFee;

    if (typeof expectedTotalKobo === "number" && expectedTotalKobo !== total) {
      return NextResponse.json(
        {
          error: "Some prices have changed. We have updated your cart. Please review the total and try again.",
          code: "price_changed",
          items: orderItems.map((i) => ({ kind: i.kind, id: i.product_id ?? i.service_id, unitKobo: i.unit_price_kobo })),
        },
        { status: 409 }
      );
    }

    // Create order (retry on the rare reference collision)
    let order: { id: string; reference: string } | null = null;
    for (let attempt = 0; attempt < 4 && !order; attempt++) {
      const reference = makeReference();
      const { data, error } = await db
        .from("site_orders")
        .insert({
          reference,
          customer_name: customer.name,
          customer_email: customer.email,
          customer_phone: customer.phone,
          has_physical: hasPhysical,
          delivery_address: hasPhysical ? customer.address : null,
          delivery_city: hasPhysical ? customer.city : null,
          delivery_state: hasPhysical ? customer.state : null,
          notes: customer.notes || null,
          marketing_opt_in: customer.marketingOptIn,
          subtotal_kobo: subtotal,
          delivery_fee_kobo: deliveryFee,
          total_kobo: total,
        })
        .select("id,reference")
        .single();
      if (!error && data) order = data;
      else if (error && error.code !== "23505") throw error;
    }
    if (!order) throw new Error("Could not allocate an order reference.");

    const { error: itemsError } = await db.from("site_order_items").insert(orderItems.map((i) => ({ ...i, order_id: order!.id })));
    if (itemsError) {
      await db.from("site_orders").delete().eq("id", order.id);
      throw itemsError;
    }

    const origin = siteConfig.url.startsWith("http://localhost") ? new URL(req.url).origin : siteConfig.url;
    try {
      const init = await initializeTransaction({
        email: customer.email,
        amountKobo: total,
        reference: order.reference,
        callbackUrl: `${origin}/checkout/success`,
        metadata: {
          order_id: order.id,
          custom_fields: [
            { display_name: "Customer", variable_name: "customer", value: customer.name },
            { display_name: "Phone", variable_name: "phone", value: customer.phone },
          ],
        },
      });
      await db.from("site_orders").update({ paystack_access_code: init.access_code }).eq("id", order.id);
      return NextResponse.json({ authorizationUrl: init.authorization_url, reference: order.reference });
    } catch (e) {
      console.error("Paystack initialize failed", e);
      await db.from("site_orders").update({ payment_status: "failed" }).eq("id", order.id);
      return NextResponse.json({ error: "We could not start the payment. Please try again in a moment." }, { status: 502 });
    }
  } catch (e) {
    console.error("Checkout failed", e);
    return NextResponse.json({ error: "Something went wrong on our side. Please try again." }, { status: 500 });
  }
}
