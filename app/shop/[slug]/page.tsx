import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, getProducts } from "@/lib/data";
import { formatNaira } from "@/lib/money";
import { ProductVisual, ProductCard } from "@/components/ProductCard";
import { ChevronIcon } from "@/components/Icons";
import { AddToCartButton } from "@/components/AddToCartButton";
import { siteConfig } from "@/lib/config";

export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getProducts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) return { title: "Product not found" };
  return { title: p.name, description: p.tagline || p.description.slice(0, 155), alternates: { canonical: `/shop/${p.slug}` }, openGraph: { images: p.image_url ? [p.image_url] : ["/og.jpg"] } };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [p, all] = await Promise.all([getProduct(slug), getProducts()]);
  if (!p) notFound();
  const soldOut = p.stock !== null && p.stock <= 0;
  const related = all.filter((x) => x.id !== p.id).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.description,
    image: p.image_url ? [p.image_url] : undefined, brand: { "@type": "Brand", name: siteConfig.name },
    offers: { "@type": "Offer", priceCurrency: "NGN", price: (p.price_kobo / 100).toFixed(2), availability: soldOut ? "https://schema.org/OutOfStock" : "https://schema.org/InStock", url: `${siteConfig.url}/shop/${p.slug}` },
  };

  return (
    <div className="container-page py-10 sm:py-16">
      <Link href="/shop" className="mb-6 inline-flex min-h-11 items-center gap-1 font-bold text-forest underline-offset-4 hover:underline"><ChevronIcon className="h-5 w-5 rotate-180" /> Back to the shop</Link>
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <ProductVisual p={p} className="aspect-square lg:aspect-[4/4.4] lg:sticky lg:top-24 lg:self-start" />
        <div>
          <h1 className="text-4xl leading-tight sm:text-5xl">{p.name}</h1>
          <p className="mt-3 text-lg text-charcoal/85">{p.tagline}</p>
          <p className="mt-6 text-3xl font-bold text-ink">{formatNaira(p.price_kobo)}{p.size_label && <span className="ml-3 text-lg font-normal text-charcoal/85">for {p.size_label}</span>}</p>
          <div className="mt-6">
            <AddToCartButton withQuantity disabled={soldOut} className="btn-ink flex-1 sm:flex-none sm:px-10"
              line={{ kind: "product", id: p.id, slug: p.slug, name: p.name, unitKobo: p.price_kobo, art: p.art, imageUrl: p.image_url, meta: p.size_label }} />
          </div>
          {p.stock !== null && p.stock > 0 && p.stock <= 5 && <p className="mt-3 text-sm text-gold-dark">Only {p.stock} left</p>}
          <p className="mt-8 text-lg leading-relaxed text-charcoal/85">{p.description}</p>
          <dl className="mt-8 divide-y divide-forest/15 border-y border-forest/15">
            {p.ingredients && <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]"><dt className="font-bold text-ink">Ingredients</dt><dd className="text-charcoal/80">{p.ingredients}</dd></div>}
            {p.usage_notes && <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]"><dt className="font-bold text-ink">How to use</dt><dd className="text-charcoal/80">{p.usage_notes}</dd></div>}
            {p.nafdac_number && <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]"><dt className="font-bold text-ink">NAFDAC No.</dt><dd className="text-charcoal/80">{p.nafdac_number}</dd></div>}
            <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]"><dt className="font-bold text-ink">Please note</dt><dd className="text-charcoal/80">Not a substitute for medical treatment. Speak to your doctor or pharmacist first if you are pregnant, nursing, on medication or have a medical condition. <Link href="/disclaimer" className="underline decoration-gold underline-offset-4">Health disclaimer</Link>.</dd></div>
          </dl>
        </div>
      </div>
      {related.length > 0 && (
        <section className="mt-24" aria-labelledby="more"><h2 id="more" className="text-3xl">You may also like</h2>
          <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{related.map((r) => <ProductCard key={r.id} p={r} />)}</div>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
