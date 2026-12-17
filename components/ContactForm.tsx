"use client";

import { useState } from "react";
import { CheckIcon } from "@/components/Icons";

const TOPICS = ["General enquiry", "Tourism and travel", "Event planning", "Food and catering", "Education and training", "Guidance and counselling", "Business services", "Herbal products", "Partnerships and investments"];

export function ContactForm({ defaultTopic = "General enquiry", dark = false }: { defaultTopic?: string; dark?: boolean }) {
  const topics = TOPICS.includes(defaultTopic) ? TOPICS : [defaultTopic, ...TOPICS];
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setState("sending"); setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"), email: fd.get("email"), phone: fd.get("phone") || undefined,
          topic: fd.get("topic"), message: fd.get("message"), acceptPrivacy: fd.get("accept") === "on" ? true : false,
          website: fd.get("website") || "",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setState("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setState("idle");
    }
  }

  if (state === "sent") {
    return (
      <div role="status" className={`rounded-md p-8 ${dark ? "bg-ivory/10 text-ivory" : "bg-paper"}`}>
        <span className="grid h-12 w-12 place-items-center rounded-full bg-gold text-ink"><CheckIcon className="h-6 w-6" /></span>
        <h3 className={`mt-5 font-display font-semibold text-3xl ${dark ? "!text-ivory" : ""}`}>Message received</h3>
        <p className={`mt-2 ${dark ? "text-ivory/85" : "text-charcoal/85"}`}>Thank you. We will reply by email or phone as soon as we can.</p>
      </div>
    );
  }

  const lab = dark ? "label !text-ivory" : "label";
  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className={lab} htmlFor="cf-name">Full name</label><input id="cf-name" name="name" required autoComplete="name" className="field" /></div>
        <div><label className={lab} htmlFor="cf-email">Email</label><input id="cf-email" name="email" type="email" required autoComplete="email" inputMode="email" className="field" /></div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className={lab} htmlFor="cf-phone">Phone (optional)</label><input id="cf-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="0814 581 9343" className="field" /></div>
        <div><label className={lab} htmlFor="cf-topic">Topic</label>
          <select id="cf-topic" name="topic" defaultValue={defaultTopic} className="field">{topics.map((t) => <option key={t}>{t}</option>)}</select></div>
      </div>
      <div><label className={lab} htmlFor="cf-message">How can we help?</label><textarea id="cf-message" name="message" required rows={5} className="field resize-y" /></div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <label className={`flex items-start gap-3 ${dark ? "text-ivory/80" : "text-charcoal/80"}`}>
        <input type="checkbox" name="accept" required className="mt-1 h-6 w-6 shrink-0 accent-forest" />
        <span>I agree that Hifreety may use my details to reply to this enquiry, as described in the <a href="/privacy" className="underline decoration-gold underline-offset-4">Privacy Policy</a>.</span>
      </label>
      {error && <p role="alert" className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
      <button type="submit" disabled={state === "sending"} className={dark ? "btn-gold" : "btn-ink"}>{state === "sending" ? "Sending…" : "Send message"}</button>
    </form>
  );
}
