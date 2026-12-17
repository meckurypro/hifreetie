import type { Metadata } from "next";
import { DivisionList } from "@/components/DivisionList";
import { PageHero } from "@/components/PageHero";
import { TalkToUs } from "@/components/TalkToUs";

export const metadata: Metadata = {
  title: "Our services",
  description: "Travel, event planning, catering, education and training, counselling, business advice and herbal wellness from Hifreety in Lagos.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Our services" intro="Choose what you need help with to see details, prices and how to book." />
      <section className="container-page py-12 sm:py-20" aria-label="Services"><DivisionList /></section>
      <TalkToUs title="Need something else?" text="We also take on custom projects. Tell us what you have in mind." />
    </>
  );
}
