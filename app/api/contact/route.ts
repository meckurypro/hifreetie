import { NextResponse } from "next/server";
import { adminClient } from "@/lib/supabase/admin";
import { contactSchema } from "@/lib/validation";
import { clientIp, rateLimit } from "@/lib/ratelimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!rateLimit(`contact:${clientIp(req)}`, 5, 10 * 60_000)) {
    return NextResponse.json({ error: "Too many messages. Please try again later." }, { status: 429 });
  }
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return NextResponse.json({ error: first?.message || "Please check your details.", field: first?.path?.join(".") }, { status: 422 });
  }
  const { name, email, phone, topic, message, website } = parsed.data;
  if (website) return NextResponse.json({ ok: true }); // honeypot: pretend success

  try {
    const { error } = await adminClient().from("site_inquiries").insert({ name, email, phone, topic, message });
    if (error) throw error;
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Contact insert failed", e);
    return NextResponse.json({ error: "We could not send your message. Please try again or call us." }, { status: 500 });
  }
}
