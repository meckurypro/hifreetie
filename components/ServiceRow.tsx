import Link from "next/link";
import type { Service } from "@/lib/types";
import { formatNaira } from "@/lib/money";
import { AddToCartButton } from "@/components/AddToCartButton";
import { CheckIcon, ChevronIcon } from "@/components/Icons";

const where = (m: Service["delivery_mode"]) => (m === "both" ? "online or in person" : m === "online" ? "online" : "in person");

export function ServiceRow({ s }: { s: Service }) {
  const facts = [s.duration_label, where(s.delivery_mode)].filter(Boolean).join(", ");
  return (
    <article id={s.slug} className="grid scroll-mt-28 gap-6 border-t border-forest/25 py-8 md:grid-cols-[1fr_15rem] md:gap-14">
      <div>
        <h3 className="text-2xl sm:text-[1.75rem]">{s.name}</h3>
        <p className="mt-2 max-w-xl text-lg leading-relaxed text-charcoal/90">{s.summary}</p>
        <p className="mt-2 text-charcoal/80 first-letter:uppercase">{facts}</p>
        {s.includes.length > 0 && (
          <details className="mt-3">
            <summary className="inline-flex min-h-11 items-center gap-1.5 font-bold text-forest"><ChevronIcon className="turn h-5 w-5 transition-transform" /> What you get</summary>
            <ul className="space-y-2 pb-1 pl-1 pt-2">
              {s.includes.map((i) => <li key={i} className="flex gap-3"><CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-leaf" />{i}</li>)}
            </ul>
          </details>
        )}
      </div>
      <div className="flex flex-col gap-4">
        {s.price_kobo ? (
          <>
            <p className="text-2xl font-bold text-ink">{formatNaira(s.price_kobo)}<span className="block text-base font-normal text-charcoal/80">{s.price_unit}</span></p>
            <AddToCartButton label="Book this" className="btn-ink w-full" line={{ kind: "service", id: s.id, slug: s.slug, name: s.name, unitKobo: s.price_kobo, meta: s.price_unit }} />
          </>
        ) : (
          <>
            <p className="text-xl font-bold text-ink">Price on request<span className="block text-base font-normal text-charcoal/80">We send you a quote</span></p>
            <Link href={`/contact?topic=${encodeURIComponent(s.name)}`} className="btn-dark-outline w-full">Ask for a quote</Link>
          </>
        )}
      </div>
    </article>
  );
}
