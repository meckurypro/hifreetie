import type { Metadata } from "next";
import { DivisionCards } from "@/components/DivisionCards";
import { PageHero } from "@/components/PageHero";
import { TalkToUs } from "@/components/TalkToUs";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Our services",
  description: "Travel, event planning, catering, education and training, counselling, business advice and herbal wellness from Hifreety in Lagos.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Our services" intro="Choose what you need help with to see details, prices and how to book." />
      <section className="container-page py-14 sm:py-24" aria-label="Services"><DivisionCards /></section>
      <TalkToUs title="Need something else?" text="We also take on custom projects. Tell us what you have in mind." />
    </>
  );
}
