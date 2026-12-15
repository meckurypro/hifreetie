import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ServiceRow } from "@/components/ServiceRow";
import { getServices } from "@/lib/data";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Professional services",
  description: "Book travel planning, event planning, Montessori training, counselling and business advisory sessions with Hifreety. Pay securely online.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <>
      <PageHero title="Professional services" intro="Book a session and pay securely online. We will confirm date, time and details with you by phone or email." />
      <section className="container-page py-12 sm:py-16">
        {services.length === 0 ? (
          <p className="py-16 text-center text-lg text-charcoal/70">Services are being updated. <Link href="/contact" className="underline decoration-gold underline-offset-4">Contact us</Link> to book.</p>
        ) : (
          <div className="border-b border-forest/15">{services.map((s) => <ServiceRow key={s.id} s={s} />)}</div>
        )}
        <div className="mt-14 rounded-3xl bg-paper p-8 sm:p-10">
          <h2 className="text-3xl">Need something else?</h2>
          <p className="mt-2 max-w-xl text-charcoal/75">We also take on custom projects across our divisions. Tell us what you have in mind.</p>
          <Link href="/contact" className="btn-ink mt-6">Contact us</Link>
        </div>
      </section>
    </>
  );
}
