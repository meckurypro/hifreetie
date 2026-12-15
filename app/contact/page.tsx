import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { PhoneIcon, MailIcon, PinIcon, WhatsAppIcon } from "@/components/Icons";
import { siteConfig, telHref, whatsappHref } from "@/lib/config";

export const metadata: Metadata = { title: "Contact", description: "Call, message or visit Hifreety Resources Ltd in Surulere, Lagos.", alternates: { canonical: "/contact" } };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const { topic } = await searchParams;
  const safeTopic = (topic || "General enquiry").slice(0, 120);
  return (
    <>
      <PageHero title="Contact us" intro="Questions, bookings, quotes or partnerships. We read every message." />
      <section className="container-page grid gap-14 py-16 lg:grid-cols-[1fr_1.2fr] lg:gap-20 sm:py-20">
        <ul className="space-y-6">
          {[
            { Icon: PhoneIcon, label: "Call", value: siteConfig.phone, href: telHref(siteConfig.phone) },
            { Icon: WhatsAppIcon, label: "WhatsApp", value: "Start a chat", href: whatsappHref(siteConfig.phone), ext: true },
            { Icon: MailIcon, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
            { Icon: PinIcon, label: "Office", value: siteConfig.address },
          ].map(({ Icon, label, value, href, ext }) => (
            <li key={label} className="flex gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-forest text-gold-light"><Icon className="h-6 w-6" /></span>
              <div><p className="text-sm text-charcoal/60">{label}</p>
                {href ? <a href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="font-display text-xl hover:text-forest">{value}</a> : <p className="font-display text-xl">{value}</p>}</div>
            </li>
          ))}
        </ul>
        <div className="rounded-3xl bg-paper p-6 sm:p-9"><ContactForm defaultTopic={safeTopic} /></div>
      </section>
    </>
  );
}
