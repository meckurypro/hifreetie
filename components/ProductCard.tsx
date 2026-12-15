import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { formatNaira } from "@/lib/money";
import { ProductArt } from "@/components/ProductArt";
import { AddToCartButton } from "@/components/AddToCartButton";

export function ProductVisual({ p, className = "" }: { p: Product; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-gradient-to-b from-deep to-ink ${className}`}>
      {p.image_url ? (
        <Image src={p.image_url} alt={p.name} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover" />
      ) : (
        <ProductArt art={p.art} className="absolute inset-0 m-auto h-[88%] w-auto" />
      )}
    </div>
  );
}

export function ProductCard({ p, featured = false }: { p: Product; featured?: boolean }) {
  const soldOut = p.stock !== null && p.stock <= 0;
  return (
    <article className={`group flex flex-col ${featured ? "md:col-span-2 md:row-span-2" : ""}`}>
      <Link href={`/shop/${p.slug}`} className="block overflow-hidden rounded-[1.75rem]" aria-label={p.name}>
        <ProductVisual p={p} className={`${featured ? "aspect-[4/4.2] md:aspect-[4/3.4]" : "aspect-[4/4.6]"} transition-transform duration-500 group-hover:scale-[1.02]`} />
      </Link>
      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <h3 className={`font-display leading-tight ${featured ? "text-3xl" : "text-xl"}`}>
            <Link href={`/shop/${p.slug}`} className="hover:text-forest">{p.name}</Link>
          </h3>
          <p className="whitespace-nowrap pt-1 font-medium text-ink">{formatNaira(p.price_kobo)}</p>
        </div>
        <p className="mt-1 text-sm text-charcoal/70">{p.tagline}{p.size_label ? ` ${p.size_label}.` : ""}</p>
        <div className="mt-4 pt-1 md:mt-auto">
          <AddToCartButton
            disabled={soldOut}
            line={{ kind: "product", id: p.id, slug: p.slug, name: p.name, unitKobo: p.price_kobo, art: p.art, imageUrl: p.image_url, meta: p.size_label }}
          />
        </div>
      </div>
    </article>
  );
}
