import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { ContactForm } from "@/components/ContactForm";
import { DivisionList } from "@/components/DivisionList";
import { PageHero } from "@/components/PageHero";
import { ServiceDetail } from "@/components/ServiceDetail";
import { Steps } from "@/components/Steps";
import { TalkToUs } from "@/components/TalkToUs";
import { siteConfig } from "@/lib/config";
import { getServices } from "@/lib/data";
import { DIVISIONS, divisionHref, divisionOf } from "@/lib/divisions";

export const revalidate = 60;
export const dynamicParams = true;
export const generateStaticParams = () => DIVISIONS.map((d) => ({ slug: d.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = DIVISIONS.find((x) => x.slug === slug);
  return d ? { title: d.title, description: d.intro, alternates: { canonical: divisionHref(d) } } : {};
}

const PAID: [string, string][] = [
  ["Book and pay", "Pay online through Paystack. We never see your card details."],
  ["Agree a date", "We contact you to choose a day and time that suits you."],
  ["Meet us", "Join online or in person, whichever you agreed."],
];
const QUOTE: [string, string][] = [
  ["Tell us what you need", "Send your date, number of guests and any ideas you have."],
  ["Get your quote", "We reply with a price made for you."],
  ["Decide", "Go ahead only if you are happy with it."],
];

export default async function DivisionPage({ params }: Props) {
  const { slug } = await params;
  const all = await getServices();
  const d = DIVISIONS.find((x) => x.slug === slug);
  if (!d) {
    // /services/<one service> (used by the cart) opens that service on its division page
    const s = all.find((x) => x.slug === slug); const home = s && divisionOf(s);
    if (home) permanentRedirect(`${divisionHref(home)}#${slug}`);
    notFound();
  }
  const items = all.filter((s) => s.division === d.db);
  const paid = items.some((s) => s.price_kobo); const quote = items.find((s) => !s.price_kobo);
  const jsonLd = items.map((s) => ({
    "@context": "https://schema.org", "@type": "Service", name: s.name, description: s.summary, provider: { "@type": "Organization", name: siteConfig.legalName, url: siteConfig.url },
    offers: s.price_kobo ? { "@type": "Offer", priceCurrency: "NGN", price: (s.price_kobo / 100).toFixed(2), url: `${siteConfig.url}${divisionHref(d)}` } : undefined,
  }));

  return (
    <>
      <PageHero title={d.title} intro={d.intro} back={{ href: "/services", label: "All services" }} Icon={d.Icon} />
      {items.length > 0 && <div className="container-page py-6 sm:py-10 [&>article:first-child]:border-t-0">{items.map((s) => <ServiceDetail key={s.id} s={s} />)}</div>}
      {items.length > 0 && <section className="bg-paper py-16 sm:py-24" aria-labelledby="how"><div className="container-page"><Steps title={paid ? "After you book" : "How it works"} steps={paid ? PAID : QUOTE} /></div></section>}
      {(quote || items.length === 0) && (
        <section id="message" className="container-page grid scroll-mt-20 gap-8 py-16 sm:py-24 lg:grid-cols-[1fr_1.3fr] lg:gap-20" aria-labelledby="ask">
          <div>
            <h2 id="ask" className="text-3xl sm:text-[2.6rem] sm:leading-tight">{quote ? "Ask for a quote" : "Ask us about this"}</h2>
            <p className="mt-3 max-w-md text-lg leading-relaxed text-charcoal/90">{quote ? "Tell us your date, number of guests and what you have in mind." : "Online booking is closed for now. Send us a message and we will help you."}</p>
          </div>
          <ContactForm defaultTopic={quote?.name ?? d.topic} />
        </section>
      )}
      <TalkToUs text="Call or message us. We will answer your questions and help you book." />
      <section className="container-page py-16 sm:py-24" aria-labelledby="other">
        <h2 id="other" className="mb-8 text-3xl">Our other services</h2>
        <DivisionList except={d.slug} />
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
