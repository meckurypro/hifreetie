import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { getProducts } from "@/lib/data";
import Link from "next/link";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Herbal supplements",
  description: "Shop herbal teas, powders and capsules from Hifreety Resources Ltd. Pay securely online with Paystack.",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage() {
  const products = await getProducts();
  return (
    <>
      <PageHero title="Herbal supplements" intro="Plant-based teas, powders and capsules from Hifreety. Order online and pay securely with Paystack." />
      <section className="container-page py-16 sm:py-20">
        {products.length === 0 ? (
          <p className="py-16 text-center text-lg text-charcoal/70">Our shelf is being restocked. <Link href="/contact" className="underline decoration-gold underline-offset-4">Contact us</Link> to ask about availability.</p>
        ) : (
          <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        )}
        <div className="mt-20 grid gap-8 border-t border-forest/15 pt-10 text-sm text-charcoal/75 md:grid-cols-3">
          <p><strong className="block font-display text-lg text-ink">Pay your way, securely</strong>Payments run through Paystack. We never see your card details.</p>
          <p><strong className="block font-display text-lg text-ink">Delivery</strong>We deliver across Nigeria. See <Link href="/shipping" className="underline decoration-gold underline-offset-4">shipping and delivery</Link> for timing.</p>
          <p><strong className="block font-display text-lg text-ink">Use with care</strong>Herbal supplements are not a substitute for medical treatment. Read the <Link href="/disclaimer" className="underline decoration-gold underline-offset-4">health disclaimer</Link>.</p>
        </div>
      </section>
    </>
  );
}
