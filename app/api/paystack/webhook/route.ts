import { NextResponse } from "next/server";
import { validSignature } from "@/lib/paystack";
import { recordPaystackSuccess, syncOrderWithPaystack } from "@/lib/orders";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const raw = await req.text();
  if (!validSignature(raw, req.headers.get("x-paystack-signature"))) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let event: { event?: string; data?: any };
  try {
    event = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Bad payload" }, { status: 400 });
  }

  try {
    if (event.event === "charge.success" && event.data?.reference) {
      const result = await recordPaystackSuccess(event.data);
      return NextResponse.json({ ok: true, result });
    }
    if (event.event === "charge.failed" && event.data?.reference) {
      await syncOrderWithPaystack(event.data.reference);
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Paystack webhook error", e);
    // Non-2xx makes Paystack retry later.
    return NextResponse.json({ error: "Processing error" }, { status: 500 });
  }
}
