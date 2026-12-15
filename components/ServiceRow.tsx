import Link from "next/link";
import type { Service } from "@/lib/types";
import { formatNaira } from "@/lib/money";
import { AddToCartButton } from "@/components/AddToCartButton";

export function ServiceRow({ s, dark = false }: { s: Service; dark?: boolean }) {
  const muted = dark ? "text-ivory/70" : "text-charcoal/70";
  return (
    <article id={s.slug} className={`grid gap-5 border-t py-8 md:grid-cols-[1.4fr_1fr_auto] md:items-center md:gap-10 ${dark ? "border-ivory/15" : "border-forest/15"}`}>
      <div>
        <p className={`text-sm ${dark ? "text-gold-light" : "text-gold-dark"}`}>{s.division}</p>
        <h3 className={`mt-1 font-display text-2xl md:text-3xl ${dark ? "!text-ivory" : ""}`}>{s.name}</h3>
        <p className={`mt-2 max-w-xl ${muted}`}>{s.summary}</p>
      </div>
      <div className={`text-sm ${muted}`}>
        {s.includes.length > 0 && (
          <ul className="space-y-1">
            {s.includes.map((i) => (<li key={i} className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />{i}</li>))}
          </ul>
        )}
        <p className="mt-3">
          {[s.duration_label, s.delivery_mode === "both" ? "Online or in person" : s.delivery_mode === "online" ? "Online" : "In person"].filter(Boolean).join(", ")}
        </p>
      </div>
      <div className="flex flex-col gap-3 md:min-w-[190px] md:items-end">
        {s.price_kobo ? (
          <>
            <p className={`font-display text-2xl ${dark ? "text-ivory" : "text-ink"}`}>{formatNaira(s.price_kobo)}<span className={`ml-1.5 font-sans text-sm ${muted}`}>{s.price_unit}</span></p>
            <AddToCartButton
              label="Book and pay"
              className={dark ? "btn-gold w-full md:w-auto" : "btn-ink w-full md:w-auto"}
              line={{ kind: "service", id: s.id, slug: s.slug, name: s.name, unitKobo: s.price_kobo, meta: s.price_unit }}
            />
          </>
        ) : (
          <>
            <p className={`font-display text-2xl ${dark ? "text-ivory" : "text-ink"}`}>Custom quote</p>
            <Link href={`/contact?topic=${encodeURIComponent(s.name)}`} className={dark ? "btn-light-outline w-full md:w-auto" : "btn-dark-outline w-full md:w-auto"}>Request a quote</Link>
          </>
        )}
      </div>
    </article>
  );
}
