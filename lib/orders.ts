import "server-only";
import { adminClient } from "@/lib/supabase/admin";
import { verifyTransaction, type PaystackTx } from "@/lib/paystack";

export type FinaliseResult = "paid" | "already_paid" | "not_found" | "amount_mismatch" | "failed" | "pending";

/** Record a successful Paystack transaction against an order. Atomic and safe to call repeatedly. */
export async function recordPaystackSuccess(tx: PaystackTx): Promise<FinaliseResult> {
  if (tx.currency && tx.currency !== "NGN") return "failed";
  const db = adminClient();
  const { data, error } = await db.rpc("site_mark_order_paid", {
    p_reference: tx.reference,
    p_amount_kobo: tx.amount,
    p_channel: tx.channel ?? null,
    p_paid_at: tx.paid_at ?? null,
    p_gateway: tx,
  });
  if (error) throw error;
  return data as FinaliseResult;
}

/** Ask Paystack for the truth about a reference and update our order accordingly. */
export async function syncOrderWithPaystack(reference: string): Promise<FinaliseResult> {
  const tx = await verifyTransaction(reference);
  if (tx.status === "success") return recordPaystackSuccess(tx);
  const db = adminClient();
  if (tx.status === "failed" || tx.status === "abandoned" || tx.status === "reversed") {
    await db.from("site_orders").update({ payment_status: "failed" }).eq("reference", reference).eq("payment_status", "pending");
    return "failed";
  }
  return "pending";
}
