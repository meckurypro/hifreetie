import Link from "next/link";
import { BriefcaseBusiness, CalendarHeart, GraduationCap, Leaf, MessagesSquare, Plane, UtensilsCrossed } from "lucide-react";
import { GoldRibbon } from "@/components/GoldRibbon";
import { ChevronIcon } from "@/components/Icons";
import { AddToCartButton } from "@/components/AddToCartButton";
import { ProductVisual } from "@/components/ProductCard";
import { TalkToUs } from "@/components/TalkToUs";
import { getProducts, getServices } from "@/lib/data";
import { formatNaira } from "@/lib/money";

export const revalidate = 60;

const DIVISIONS = [
  { Icon: Plane, name: "Travel and tours", text: "Trips planned around your budget", href: "/services#trip-planning-session" },
  { Icon: CalendarHeart, name: "Event planning", text: "Weddings, ceremonies and company events", href: "/services#event-planning-consultation" },
  { Icon: UtensilsCrossed, name: "Food and catering", text: "Catering for events, offices and homes", href: "/services#catering-quote" },
  { Icon: GraduationCap, name: "Education and training", text: "Montessori and parent workshops", href: "/services#montessori-teacher-training" },
  { Icon: MessagesSquare, name: "Guidance and counselling", text: "Private one-to-one sessions", href: "/services#guidance-counselling-session" },
  { Icon: BriefcaseBusiness, name: "Business advice", text: "Help to start or grow a business", href: "/services#business-advisory-session" },
  { Icon: Leaf, name: "Herbal wellness", text: "Drinks, tonics and capsules", href: "/shop" },
];

const STEPS = [
  ["Choose", "Pick a service to book, or add a product to your cart."],
  ["Pay safely", "Pay online through Paystack. We never see your card details."],
  ["Hear from us", "We contact you to agree a date or arrange delivery."],
];

export default async function Home() {
  const [services, products] = await Promise.all([getServices(), getProducts()]);
  // One bookable service from each division, so no single line of work takes over the page.
  const bookable = services.filter((x) => x.price_kobo).filter((x, i, a) => a.findIndex((y) => y.division === x.division) === i).slice(0, 4);
  const shelf = products.filter((p) => p.image_url).slice(0, 3);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-ivory">
        <GoldRibbon animate className="-z-10 !bottom-0 !top-auto !h-[56%] lg:!h-full" />
        <div className="container-page flex min-h-[min(calc(100svh-4.75rem),46rem)] flex-col pb-64 pt-14 sm:pt-20 lg:justify-center lg:pb-40 lg:pt-10">
          <h1 className="max-w-[13ch] text-[clamp(2.6rem,7vw,5.4rem)] leading-[1.06] !text-ivory">Excellence in every experience</h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ivory/90 sm:text-xl sm:leading-relaxed">Travel, events, catering, training, counselling and more, from one trusted name in Lagos.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/services" className="btn-gold">See our services</Link>
            <Link href="/contact" className="btn-light-outline bg-ink/70">Talk to us</Link>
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

      {bookable.length > 0 && (
        <section className="bg-deep py-16 text-ivory sm:py-24" aria-labelledby="book">
          <div className="container-page">
            <h2 id="book" className="text-3xl !text-ivory sm:text-[2.8rem]">Book online today</h2>
            <ul className="mt-9 grid gap-x-14 md:grid-cols-2">
              {bookable.map((x) => (
                <li key={x.id} className="flex flex-col border-t border-gold/60 py-8">
                  <h3 className="text-[1.65rem] leading-tight !text-ivory">{x.name}</h3>
                  <p className="mt-2 max-w-md text-lg leading-relaxed text-ivory/90">{x.summary}</p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
                    <p className="text-xl font-bold">{formatNaira(x.price_kobo!)} <span className="text-base font-normal text-ivory/85">{x.price_unit}</span></p>
                    <AddToCartButton label="Book this" className="btn-gold" line={{ kind: "service", id: x.id, slug: x.slug, name: x.name, unitKobo: x.price_kobo!, meta: x.price_unit }} />
                  </div>
                </li>
              ))}
            </ul>
            <Link href="/services" className="btn-light-outline mt-6 w-full sm:w-auto">See all services</Link>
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

      {shelf.length > 0 && (
        <section className="container-page pb-16 sm:pb-24" aria-labelledby="herbal">
          <div className="grid items-center gap-8 border-t border-forest/25 pt-12 md:grid-cols-[1fr_1.1fr] md:gap-16">
            <div>
              <h2 id="herbal" className="text-3xl">We also stock herbal products</h2>
              <p className="mt-3 max-w-md text-lg leading-relaxed text-charcoal/90">Drinks, tonics and capsules, delivered across Nigeria.</p>
              <Link href="/shop" className="btn-dark-outline mt-6 w-full sm:w-auto">Visit the herbal shop</Link>
            </div>
            <Link href="/shop" tabIndex={-1} aria-hidden="true" className="grid grid-cols-3 gap-3">{shelf.map((p) => <ProductVisual key={p.id} p={p} className="aspect-[4/5]" />)}</Link>
          </div>
        </section>
      )}

      <TalkToUs />
    </>
  );
}
