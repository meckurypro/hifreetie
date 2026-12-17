import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { TalkToUs } from "@/components/TalkToUs";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = { title: "About", description: "Hifreety Resources Ltd is a diversified, customer-focused enterprise building experiences, creating value and transforming lives.", alternates: { canonical: "/about" } };

const VALUES: [string, string][] = [
  ["Integrity", "We do business with honesty, transparency, accountability and respect."],
  ["Excellence", "We strive to deliver exceptional quality and exceed expectations."],
  ["Innovation", "We embrace creativity, new ideas and progressive thinking."],
  ["Customer focus", "We listen, understand and deliver with care."],
  ["Inclusiveness", "We respect diversity, embrace collaboration and value every individual."],
  ["Sustainable growth", "We build for the long term, for our company, people and communities."],
];
const LEARNING = ["Montessori-based programmes", "Early childhood education", "Teacher and caregiver training", "Parent and child-development sessions", "Skills acquisition and learning resources"];

export default function AboutPage() {
  return (
    <>
      <PageHero title="One company, built on trust" intro="We create opportunities, meet everyday needs and aim to make a real difference in people's lives." />

      <section className="container-page grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.3fr_1fr] lg:gap-24">
        <div className="space-y-5 text-lg leading-relaxed text-charcoal/90">
          <p className="font-display font-semibold text-[1.7rem] leading-snug text-ink sm:text-3xl sm:leading-snug">Hifreety Resources Ltd works across travel, events, food, education, counselling, business services and herbal wellness.</p>
          <p>Whatever you come to us for, you deal with one team and one standard of care. We develop ventures that inspire confidence, promote growth and deliver lasting value.</p>
        </div>
        <dl className="space-y-6 border-l-2 border-gold pl-7">
          <div><dt className="text-charcoal/85">Chief Executive Officer</dt><dd className="mt-1 font-display font-semibold text-2xl leading-snug text-ink">{siteConfig.ceo}</dd></div>
          <div><dt className="text-charcoal/85">Registered company</dt><dd className="mt-1 text-lg font-semibold text-ink">{siteConfig.legalName}, RC {siteConfig.rc}</dd></div>
          <div><dt className="text-charcoal/85">Office</dt><dd className="mt-1 text-lg font-semibold text-ink">{siteConfig.address}</dd></div>
        </dl>
      </section>

      <section className="bg-paper py-16 sm:py-24">
        <div className="container-page grid gap-12 md:grid-cols-2 md:gap-20">
          <div><h2 className="text-3xl sm:text-4xl">Our vision</h2><p className="mt-4 text-lg leading-relaxed text-charcoal/90">To become a leading, trusted and innovative multi-sector enterprise that enriches lives, creates opportunities and delivers exceptional value across Africa and beyond.</p></div>
          <div><h2 className="text-3xl sm:text-4xl">Our mission</h2><p className="mt-4 text-lg leading-relaxed text-charcoal/90">To provide quality, reliable and innovative products and services by combining creativity, excellence, integrity and customer-focused solutions.</p></div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-24">
        <h2 className="text-3xl sm:text-[2.8rem]">What we stand for</h2>
        <dl className="mt-10 grid gap-x-16 sm:grid-cols-2">
          {VALUES.map(([k, v]) => <div key={k} className="border-t border-forest/20 py-6"><dt className="font-display font-semibold text-2xl text-ink">{k}</dt><dd className="mt-1.5 text-lg leading-relaxed text-charcoal/90">{v}</dd></div>)}
        </dl>
      </section>

      <section className="bg-deep py-16 text-ivory sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-3xl !text-ivory sm:text-[2.8rem] sm:leading-tight">Learning that starts with the child</h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-ivory/90">Education is close to our hearts: nurturing children, supporting the teachers and caregivers around them, and equipping people with practical skills.</p>
            <Link href="/services/education" className="btn-gold mt-8 w-full sm:w-auto">See our training</Link>
          </div>
          <ul className="border-b border-ivory/20">{LEARNING.map((t) => <li key={t} className="border-t border-ivory/20 py-4 font-display font-semibold text-xl sm:text-2xl">{t}</li>)}</ul>
        </div>
      </section>

      <TalkToUs title="Work with us" text="Planning a trip, an event, a training or a partnership? We would love to hear from you." />
    </>
  );
}
