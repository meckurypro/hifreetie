import Link from "next/link";
import { BriefcaseBusiness, CalendarHeart, GraduationCap, Leaf, MessagesSquare, Plane, UtensilsCrossed } from "lucide-react";
import { GoldRibbon } from "@/components/GoldRibbon";
import { ChevronIcon } from "@/components/Icons";
import { ProductCard } from "@/components/ProductCard";
import { TalkToUs } from "@/components/TalkToUs";
import { getProducts } from "@/lib/data";

export const revalidate = 60;

const DIVISIONS = [
  { Icon: Leaf, name: "Herbal wellness", text: "Drinks, tonics and capsules", href: "/shop" },
  { Icon: Plane, name: "Travel and tours", text: "Trips planned around your budget", href: "/services#trip-planning-session" },
  { Icon: CalendarHeart, name: "Event planning", text: "Weddings, ceremonies and company events", href: "/services#event-planning-consultation" },
  { Icon: UtensilsCrossed, name: "Food and catering", text: "Catering for events, offices and homes", href: "/services#catering-quote" },
  { Icon: GraduationCap, name: "Education and training", text: "Montessori and parent workshops", href: "/services#montessori-teacher-training" },
  { Icon: MessagesSquare, name: "Guidance and counselling", text: "Private one-to-one sessions", href: "/services#guidance-counselling-session" },
  { Icon: BriefcaseBusiness, name: "Business advice", text: "Help to start or grow a business", href: "/services#business-advisory-session" },
];

const STEPS = [
  ["Choose", "Add a product to your cart, or pick a service to book."],
  ["Pay safely", "Pay online through Paystack. We never see your card details."],
  ["Hear from us", "We contact you to arrange delivery or agree a date."],
];

export default async function Home() {
  const products = await getProducts();
  const shelf = [...products].sort((a, b) => Number(b.is_featured) - Number(a.is_featured) || a.display_order - b.display_order).slice(0, 3);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-ivory">
        <GoldRibbon animate className="-z-10 !bottom-0 !top-auto !h-[56%] lg:!h-full" />
        <div className="container-page flex min-h-[min(calc(100svh-4.75rem),46rem)] flex-col pb-64 pt-14 sm:pt-20 lg:justify-center lg:pb-40 lg:pt-10">
          <h1 className="max-w-[13ch] text-[clamp(2.6rem,7vw,5.4rem)] leading-[1.06] !text-ivory">Excellence in every experience</h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ivory/90 sm:text-xl sm:leading-relaxed">Herbal wellness, travel, events, catering and training from one trusted name in Lagos.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/shop" className="btn-gold">Shop herbal products</Link>
            <Link href="/services" className="btn-light-outline bg-ink/70">Book a service</Link>
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-24" aria-labelledby="what">
        <h2 id="what" className="text-3xl sm:text-[2.8rem]">What can we do for you?</h2>
        <ul className="mt-8 grid gap-x-14 sm:mt-10 md:grid-cols-2">
          {DIVISIONS.map(({ Icon, name, text, href }) => (
            <li key={name} className="border-t border-forest/20">
              <Link href={href} className="group flex items-center gap-5 py-5">
                <Icon className="h-8 w-8 shrink-0 text-gold-dark" strokeWidth={1.4} aria-hidden="true" />
                <span className="flex-1"><span className="block font-display text-[1.45rem] leading-tight text-ink underline-offset-4 group-hover:underline">{name}</span><span className="mt-1 block text-charcoal/85">{text}</span></span>
                <ChevronIcon className="h-6 w-6 shrink-0 text-gold-dark" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {shelf.length > 0 && (
        <section className="bg-paper py-16 sm:py-24" aria-labelledby="shelf">
          <div className="container-page">
            <h2 id="shelf" className="text-3xl sm:text-[2.8rem]">From our herbal shelf</h2>
            <div className="mt-9 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{shelf.map((p) => <ProductCard key={p.id} p={p} />)}</div>
            <Link href="/shop" className="btn-dark-outline mt-12 w-full sm:w-auto">See all products</Link>
            <p className="mt-8 max-w-2xl leading-relaxed text-charcoal/85">Herbal supplements do not replace medical treatment. Ask your doctor or pharmacist first if you are pregnant, nursing, on medication or unwell. <Link href="/disclaimer" className="underline decoration-gold decoration-2 underline-offset-4">Read the health disclaimer</Link>.</p>
          </div>
        </section>
      )}

      <section className="container-page py-16 sm:py-24" aria-labelledby="how">
        <h2 id="how" className="text-3xl sm:text-[2.8rem]">How it works</h2>
        <ol className="mt-9 grid gap-9 md:grid-cols-3 md:gap-12">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="flex gap-5 md:block">
              <span className="font-display text-5xl leading-none text-gold-dark md:text-6xl" aria-hidden="true">{i + 1}</span>
              <div><h3 className="text-2xl md:mt-5">{t}</h3><p className="mt-2 text-lg leading-relaxed text-charcoal/90">{d}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <TalkToUs />
    </>
  );
}
