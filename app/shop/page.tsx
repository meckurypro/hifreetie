import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { getProducts } from "@/lib/data";
import Link from "next/link";
import { TalkToUs } from "@/components/TalkToUs";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Herbal shop",
  description: "Herbal drinks, tonics, capsules and tablets from Hifreety Resources Ltd in Lagos.",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage() {
  const products = await getProducts();
  return (
    <>
      <PageHero title="Herbal shop" intro="Herbal drinks, tonics, capsules and tablets. Open any product to see what is in it and how to use it." />
      <section className="container-page py-16 sm:py-20">
        {products.length === 0 ? (
          <p className="py-16 text-center text-lg text-charcoal/85">Our shelf is being restocked. <Link href="/contact" className="underline decoration-gold underline-offset-4">Contact us</Link> to ask about availability.</p>
        ) : (
          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        )}
        <dl className="mt-20 grid gap-8 border-t border-forest/25 pt-10 leading-relaxed text-charcoal/90 md:grid-cols-3 md:gap-12">
          <div><dt className="font-display font-semibold text-2xl text-ink">Safe payment</dt><dd className="mt-2">You pay through Paystack. We never see your card details.</dd></div>
          <div><dt className="font-display font-semibold text-2xl text-ink">Delivery</dt><dd className="mt-2">We deliver across Nigeria. <Link href="/shipping" className="underline decoration-gold decoration-2 underline-offset-4">See how delivery works</Link>.</dd></div>
          <div><dt className="font-display font-semibold text-2xl text-ink">Use with care</dt><dd className="mt-2">Herbal supplements do not replace medical treatment. <Link href="/disclaimer" className="underline decoration-gold decoration-2 underline-offset-4">Read the health disclaimer</Link>.</dd></div>
        </dl>
      </section>
      <TalkToUs />
    </>
  );
}
