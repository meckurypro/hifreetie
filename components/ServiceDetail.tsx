import type { Service } from "@/lib/types";
import { formatNaira } from "@/lib/money";
import { AddToCartButton } from "@/components/AddToCartButton";
import { CheckIcon } from "@/components/Icons";

const where = (m: Service["delivery_mode"]) => (m === "both" ? "online or in person" : m === "online" ? "online" : "in person");

/** One service in full on its division page. Services without a price point to the message form lower down the same page. */
export function ServiceDetail({ s }: { s: Service }) {
  const facts = [s.duration_label, where(s.delivery_mode)].filter(Boolean).join(", ");
  return (
    <article id={s.slug} className="grid scroll-mt-28 gap-8 border-t border-forest/25 py-10 md:grid-cols-[1fr_17rem] md:gap-16 sm:py-14">
      <div>
        <h2 className="text-[1.9rem] leading-tight sm:text-[2.3rem]">{s.name}</h2>
        <p className="mt-2 text-charcoal/85 first-letter:uppercase">{facts}</p>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-charcoal/90">{s.summary}</p>
        {s.description && s.description !== s.summary && <p className="mt-3 max-w-xl text-lg leading-relaxed text-charcoal/90">{s.description}</p>}
        {s.includes.length > 0 && (
          <>
            <h3 className="mt-7 text-xl">What you get</h3>
            <ul className="mt-3 space-y-2.5 text-lg">
              {s.includes.map((i) => <li key={i} className="flex gap-3"><CheckIcon className="mt-1 h-5 w-5 shrink-0 text-leaf" />{i}</li>)}
            </ul>
          </>
        )}
      </div>
      <div className="flex flex-col gap-4 self-start bg-paper p-6">
        {s.price_kobo ? (
          <>
            <p className="text-3xl font-bold text-ink">{formatNaira(s.price_kobo)}<span className="mt-1 block text-base font-normal text-charcoal/85">{s.price_unit}</span></p>
            <AddToCartButton label="Book this" className="btn-ink w-full" line={{ kind: "service", id: s.id, slug: s.slug, name: s.name, unitKobo: s.price_kobo, meta: s.price_unit }} />
          </>
        ) : (
          <>
            <p className="text-xl font-bold text-ink">Price on request<span className="mt-1 block text-base font-normal text-charcoal/85">We send you a quote</span></p>
            <a href="#message" className="btn-ink w-full">Ask for a quote</a>
          </>
        )}
      </div>
    </article>
  );
}
