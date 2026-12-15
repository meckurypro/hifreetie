import Link from "next/link";
import Image from "next/image";
import { HeroArc } from "@/components/HeroArc";
import { ChevronIcon, LockIcon } from "@/components/Icons";
import { ProductCard } from "@/components/ProductCard";
import { ServiceRow } from "@/components/ServiceRow";
import { ContactForm } from "@/components/ContactForm";
import { getProducts, getServices } from "@/lib/data";
import { siteConfig, telHref, whatsappHref } from "@/lib/config";

export const revalidate = 60;

const DIVISIONS = [
  { name: "Health and wellness", text: "Herbal supplements and wellness products, sold within applicable standards.", href: "/shop" },
  { name: "Tourism and travel", text: "Curated trips, excursions and destination experiences.", href: "/services#trip-planning-session" },
  { name: "Education and training", text: "Montessori-inspired learning, teacher training and parent workshops.", href: "/services#montessori-teacher-training" },
  { name: "Food and catering", text: "Catering, culinary experiences and food sales.", href: "/services#catering-quote" },
  { name: "Event planning", text: "Planning, vendor sourcing and coordination for every kind of occasion.", href: "/services#event-planning-consultation" },
  { name: "Guidance and counselling", text: "Private, supportive one-to-one sessions.", href: "/services#guidance-counselling-session" },
  { name: "Business and enterprise", text: "Advisory, partnerships and commercial ventures.", href: "/services#business-advisory-session" },
];

export default async function Home() {
  const [products, services] = await Promise.all([getProducts(), getServices()]);
  const shelf = [...products].sort((a, b) => Number(b.is_featured) - Number(a.is_featured) || a.display_order - b.display_order).slice(0, 5);
  const featuredServices = services.filter((s) => s.price_kobo).slice(0, 4);

  return (
    <>
      {/* HERO */}
      <section className="grain relative isolate overflow-hidden bg-ink text-ivory">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_78%_38%,rgba(30,122,71,.55),transparent_70%),radial-gradient(40%_50%_at_10%_100%,rgba(201,162,75,.16),transparent_70%)]" />
        <HeroArc />
        <div className="container-page grid min-h-[calc(100svh-4.25rem)] items-center gap-6 pb-28 pt-12 lg:grid-cols-[1.25fr_1fr] lg:pb-32 lg:pt-8">
          <div className="relative z-10">
            <h1 className="animate-rise text-[clamp(2.7rem,8.2vw,6.4rem)] font-medium leading-[0.98] !text-ivory">
              Building experiences.<br />Creating value.<br />Transforming lives.
            </h1>
            <p className="animate-rise mt-7 max-w-xl text-lg text-ivory/75 [animation-delay:.15s]">
              Hifreety brings herbal wellness, travel, food, education and business services together under one trusted name, from our home in Lagos.
            </p>
            <div className="animate-rise mt-9 flex flex-col gap-3 sm:flex-row [animation-delay:.3s]">
              <Link href="/shop" className="btn-gold">Shop herbal supplements</Link>
              <Link href="/services" className="btn-light-outline">Book a service</Link>
            </div>
            <p className="animate-rise mt-8 flex items-center gap-2 text-sm text-ivory/60 [animation-delay:.45s]"><LockIcon className="h-4 w-4 text-gold-light" /> Secure online payment with Paystack</p>
          </div>
          <div className="relative order-first mx-auto w-[min(62vw,22rem)] lg:order-none lg:w-full lg:max-w-[34rem] lg:justify-self-end">
            <div className="absolute inset-0 -z-10 scale-110 rounded-full bg-leaf/30 blur-3xl" />
            <Image src="/brand/icon.png" alt="Hifreety Resources Ltd logo: the letter H with a leaf, a gold swoosh and a globe" width={1024} height={571} priority sizes="(min-width:1024px) 34rem, 62vw" className="h-auto w-full drop-shadow-[0_30px_60px_rgba(0,0,0,.45)]" />
          </div>
        </div>
        <svg className="absolute inset-x-0 bottom-[-1px] h-14 w-full text-ivory sm:h-20" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M0 70 C 380 10, 1000 130, 1440 40 L1440 120 L0 120 Z" /></svg>
      </section>

      {/* DIVISIONS */}
      <section className="container-page py-20 sm:py-28" aria-labelledby="what-we-do">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div>
            <h2 id="what-we-do" className="text-4xl sm:text-5xl">What Hifreety does</h2>
            <p className="mt-4 max-w-sm text-charcoal/75">One enterprise, built to grow. Each division keeps the same promise: quality, care and excellence in every experience.</p>
          </div>
          <ul className="border-b border-forest/15">
            {DIVISIONS.map((d) => (
              <li key={d.name} className="border-t border-forest/15">
                <Link href={d.href} className="group flex items-center justify-between gap-6 py-6 transition-colors hover:bg-champagne/40 sm:px-3">
                  <span className="grid gap-1 md:grid-cols-[1fr_1.2fr] md:items-baseline md:gap-8">
                    <span className="font-display text-2xl transition-transform duration-300 group-hover:translate-x-1.5 sm:text-3xl">{d.name}</span>
                    <span className="text-charcoal/65">{d.text}</span>
                  </span>
                  <ChevronIcon className="h-6 w-6 shrink-0 text-gold-dark transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SHOP */}
      {shelf.length > 0 && (
        <section className="bg-paper py-20 sm:py-28" aria-labelledby="shelf">
          <div className="container-page">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <h2 id="shelf" className="text-4xl sm:text-5xl">The herbal shelf</h2>
                <p className="mt-3 max-w-xl text-charcoal/75">Teas, powders and capsules made from familiar plants. Order online, pay with Paystack and we will arrange delivery.</p>
              </div>
              <Link href="/shop" className="btn-dark-outline self-start sm:self-auto">View all products</Link>
            </div>
            <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {shelf.map((p, i) => <ProductCard key={p.id} p={p} featured={i === 0 && shelf.length >= 3} />)}
            </div>
            <p className="mt-12 max-w-2xl text-sm text-charcoal/60">Herbal supplements are not a substitute for medical treatment. Speak to your doctor or pharmacist before use if you are pregnant, nursing, taking medication or have a medical condition. <Link href="/disclaimer" className="underline decoration-gold underline-offset-4">Read the health disclaimer</Link>.</p>
          </div>
        </section>
      )}

      {/* SERVICES */}
      {featuredServices.length > 0 && (
        <section className="bg-deep py-20 text-ivory sm:py-28" aria-labelledby="services-h">
          <div className="container-page">
            <h2 id="services-h" className="!text-ivory text-4xl sm:text-5xl">Book a professional service</h2>
            <p className="mt-3 max-w-xl text-ivory/70">Choose a session, pay securely online and we will confirm the details with you by phone or email.</p>
            <div className="mt-10">{featuredServices.map((s) => <ServiceRow key={s.id} s={s} dark />)}</div>
            <div className="border-t border-ivory/15 pt-8"><Link href="/services" className="btn-light-outline">See all services</Link></div>
          </div>
        </section>
      )}

      {/* EDUCATION */}
      <section className="container-page py-20 sm:py-28" aria-labelledby="edu">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 id="edu" className="text-4xl leading-[1.05] sm:text-6xl">Learning that starts with the child.</h2>
            <p className="mt-6 max-w-lg text-lg text-charcoal/75">We are especially committed to education: nurturing children, strengthening the teachers and caregivers around them, and equipping people with practical skills.</p>
            <Link href="/services#montessori-teacher-training" className="btn-ink mt-8">Explore training</Link>
          </div>
          <ul className="divide-y divide-forest/15 border-y border-forest/15 font-display text-2xl sm:text-3xl">
            {["Montessori-based programmes", "Early childhood education", "Teacher and caregiver training", "Parent and child-development sessions", "Skills acquisition and learning resources"].map((t) => (
              <li key={t} className="py-5">{t}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* VISION / VALUES */}
      <section className="bg-champagne/50 py-20 sm:py-24">
        <div className="container-page grid gap-12 md:grid-cols-2">
          <div><h2 className="text-3xl sm:text-4xl">Our vision</h2><p className="mt-4 text-lg text-charcoal/80">To become a leading, trusted and innovative multi-sector enterprise that enriches lives, creates opportunities and delivers exceptional value across Africa and beyond.</p></div>
          <div><h2 className="text-3xl sm:text-4xl">Our mission</h2><p className="mt-4 text-lg text-charcoal/80">To provide quality, reliable and innovative products and services by combining creativity, excellence, integrity and customer-focused solutions.</p></div>
        </div>
        <div className="container-page mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-forest/20 pt-8 font-display text-xl text-forest">
          {["Integrity", "Excellence", "Innovation", "Customer focus", "Inclusiveness", "Sustainable growth"].map((v) => <span key={v}>{v}</span>)}
        </div>
      </section>

      {/* CONTACT */}
      <section className="bg-ink py-20 text-ivory sm:py-28" aria-labelledby="talk">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <h2 id="talk" className="!text-ivory text-4xl sm:text-5xl">Let us talk</h2>
            <p className="mt-4 max-w-md text-ivory/70">Planning a trip, an event, a training or a partnership? Tell us what you need.</p>
            <ul className="mt-8 space-y-3 text-ivory/80">
              <li><a className="hover:text-gold-light" href={telHref(siteConfig.phone)}>{siteConfig.phone}</a></li>
              <li><a className="hover:text-gold-light" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
              <li><a className="hover:text-gold-light" href={whatsappHref(siteConfig.phone)} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a></li>
              <li className="text-ivory/60">{siteConfig.address}</li>
            </ul>
          </div>
          <ContactForm dark />
        </div>
      </section>
    </>
  );
}
