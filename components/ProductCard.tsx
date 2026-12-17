import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { formatNaira } from "@/lib/money";
import { ART_GROUND, ProductArt } from "@/components/ProductArt";
import { AddToCartButton } from "@/components/AddToCartButton";
import { AskPrice } from "@/components/AskPrice";

export function ProductVisual({ p, className = "" }: { p: Product; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[3px] ${ART_GROUND[p.art] ?? "bg-deep"} ${className}`}>
      {p.image_url ? (
        <Image src={p.image_url} alt={p.name} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover" />
      ) : (
        <ProductArt art={p.art} className="absolute inset-0 m-auto h-[80%] w-auto" />
      )}
    </div>
  );
}

export function ProductCard({ p }: { p: Product }) {
  const soldOut = p.stock !== null && p.stock <= 0;
  return (
    <article className="flex flex-col">
      <Link href={`/shop/${p.slug}`} tabIndex={-1} aria-hidden="true"><ProductVisual p={p} className="aspect-[4/4.5]" /></Link>
      <h3 className="mt-5 text-[1.45rem] leading-snug"><Link href={`/shop/${p.slug}`} className="underline-offset-4 hover:underline">{p.name}</Link></h3>
      <p className="mt-1.5 text-charcoal/85">{p.tagline}</p>
      <p className="mb-5 mt-3 text-lg font-bold text-ink">{p.price_kobo ? formatNaira(p.price_kobo) : "Price on request"}{p.size_label && <span className="ml-2 text-base font-normal text-charcoal/80">{p.price_kobo ? "for " : ""}{p.size_label}</span>}</p>
      <div className="mt-auto grid gap-3">
        <Link href={`/shop/${p.slug}`} aria-label={`See details of ${p.name}`} className="btn-dark-outline w-full">See details</Link>
        {p.price_kobo ? <AddToCartButton disabled={soldOut} line={{ kind: "product", id: p.id, slug: p.slug, name: p.name, unitKobo: p.price_kobo, art: p.art, imageUrl: p.image_url, meta: p.size_label }} /> : <AskPrice name={p.name} />}
      </div>
    </article>
  );
}
