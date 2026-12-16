import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ServiceRow } from "@/components/ServiceRow";
import { TalkToUs } from "@/components/TalkToUs";
import { getServices } from "@/lib/data";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Professional services",
  description: "Book travel planning, event planning, Montessori training, counselling and business advisory sessions with Hifreety. Pay securely online.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const services = await getServices();
  const groups = [...new Set(services.map((s) => s.division))].map((d) => ({ name: d.replace("&", "and"), items: services.filter((s) => s.division === d) }));
  return (
    <>
      <PageHero title="Book a service" intro="Choose a service and pay online. We then contact you to agree the date and details." />
      <section className="container-page py-12 sm:py-16">
        {services.length === 0 ? (
          <p className="py-16 text-center text-lg text-charcoal/85">Services are being updated. <Link href="/contact" className="underline decoration-gold underline-offset-4">Contact us</Link> to book.</p>
        ) : (
          <div className="space-y-14 sm:space-y-20">
            {groups.map((g) => (
              <div key={g.name} className="grid gap-5 lg:grid-cols-[16rem_1fr] lg:gap-14">
                <h2 className="text-3xl lg:pt-8 lg:text-[2rem] lg:leading-tight">{g.name}</h2>
                <div>{g.items.map((s) => <ServiceRow key={s.id} s={s} />)}</div>
              </div>
            ))}
          </div>
        )}
      </section>
      <TalkToUs title="Need something else?" text="We also take on custom projects. Tell us what you have in mind." />
    </>
  );
}
