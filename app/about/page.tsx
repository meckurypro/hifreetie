import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = { title: "About", description: "Hifreety Resources Ltd is a diversified, customer-focused enterprise building experiences, creating value and transforming lives.", alternates: { canonical: "/about" } };

const objectives = [
  "Deliver quality products and services that meet and exceed customer expectations.",
  "Establish and grow sustainable businesses across diverse industries.",
  "Create memorable experiences through tourism, hospitality, food, education and lifestyle services.",
  "Promote innovation, creativity and modern business solutions.",
  "Build strong relationships with clients, partners, suppliers and stakeholders.",
  "Create employment, business opportunities and economic value.",
  "Maintain high standards of professionalism, accountability and integrity.",
  "Expand our reach within Nigeria and internationally.",
];
const values: [string, string][] = [
  ["Integrity", "We do business with honesty, transparency, accountability and respect."],
  ["Excellence", "We strive to deliver exceptional quality and exceed expectations."],
  ["Innovation", "We embrace creativity, new ideas and progressive thinking."],
  ["Customer focus", "We listen, understand and deliver with care."],
  ["Inclusiveness", "We respect diversity, embrace collaboration and value every individual."],
  ["Sustainable growth", "We build for the long term, creating value for our company, people and communities."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero title="Business is more than products and services." intro="It is about building trust, creating opportunities, meeting needs and making a meaningful difference in people's lives." />
      <section className="container-page grid gap-12 py-20 lg:grid-cols-2 lg:gap-20">
        <div className="space-y-5 text-lg leading-relaxed text-charcoal/85">
          <p>Hifreety Resources Ltd is a diversified enterprise committed to delivering quality products, exceptional services, innovative solutions, educational opportunities and memorable experiences across multiple sectors.</p>
          <p>Our interests span tourism, food, health, hospitality, education and training, lifestyle, business services and other emerging ventures. Through professionalism, innovation and a customer-focused approach, we develop ventures that inspire confidence, promote growth and deliver lasting value.</p>
          <p className="font-display text-2xl text-ink">{siteConfig.motto}</p>
        </div>
        <div className="rounded-3xl bg-paper p-8">
          <p className="text-sm text-charcoal/60">Chief Executive Officer</p>
          <p className="mt-1 font-display text-3xl">{siteConfig.ceo}</p>
          <dl className="mt-6 space-y-3 text-sm text-charcoal/80">
            <div><dt className="font-medium text-ink">Registered company</dt><dd>{siteConfig.legalName}, RC {siteConfig.rc}</dd></div>
            <div><dt className="font-medium text-ink">Office</dt><dd>{siteConfig.address}</dd></div>
          </dl>
        </div>
      </section>
      <section className="bg-champagne/50 py-20">
        <div className="container-page grid gap-12 md:grid-cols-2">
          <div><h2 className="text-4xl">Vision</h2><p className="mt-4 text-lg text-charcoal/80">To become a leading, trusted and innovative multi-sector enterprise that enriches lives, creates opportunities and delivers exceptional value to individuals, businesses and communities across Africa and beyond.</p></div>
          <div><h2 className="text-4xl">Mission</h2><p className="mt-4 text-lg text-charcoal/80">To provide quality, reliable and innovative products and services across diverse sectors by combining creativity, excellence, integrity and customer-focused solutions, while contributing to economic growth, sustainable development and improved quality of life.</p></div>
        </div>
      </section>
      <section className="container-page py-20">
        <h2 className="text-4xl">Core values</h2>
        <dl className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
          {values.map(([k, v]) => (<div key={k} className="border-t border-forest/20 pt-5"><dt className="font-display text-2xl">{k}</dt><dd className="mt-1.5 text-charcoal/75">{v}</dd></div>))}
        </dl>
      </section>
      <section className="bg-deep py-20 text-ivory">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div><h2 className="!text-ivory text-4xl">Our objectives</h2><ul className="mt-6 space-y-3 text-ivory/80">{objectives.map((o) => <li key={o} className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />{o}</li>)}</ul></div>
          <div>
            <h2 className="!text-ivory text-4xl">Our promise</h2>
            <p className="mt-6 text-lg text-ivory/80">We promise more than a service: quality, reliability, care, professionalism and experiences worth remembering. Every interaction is an opportunity to earn your trust.</p>
            <Link href="/contact" className="btn-gold mt-8">Work with us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
