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
      <PageHero title="Contact us" intro="Call, chat or write to us, whichever is easiest for you." />
      <section className="container-page grid gap-14 py-16 lg:grid-cols-[1fr_1.2fr] lg:gap-20 sm:py-20">
        <ul>
          {[
            { Icon: PhoneIcon, label: "Call", value: siteConfig.phone, href: telHref(siteConfig.phone) },
            { Icon: WhatsAppIcon, label: "WhatsApp", value: "Start a chat", href: whatsappHref(siteConfig.phone), ext: true },
            { Icon: MailIcon, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
            { Icon: PinIcon, label: "Office", value: siteConfig.address },
          ].map(({ Icon, label, value, href, ext }) => (
            <li key={label} className="flex items-center gap-5 border-t border-forest/20 py-5">
              <span className="shrink-0 text-gold-dark"><Icon className="h-8 w-8" /></span>
              <div><p className="text-charcoal/85">{label}</p>
                {href ? <a href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="inline-flex min-h-9 items-center break-all text-lg font-bold text-ink underline decoration-gold decoration-2 underline-offset-4">{value}</a> : <p className="text-lg font-bold text-ink">{value}</p>}</div>
            </li>
          ))}
        </ul>
        <div className="bg-paper p-6 sm:p-10"><h2 className="mb-6 text-3xl">Send a message</h2><ContactForm defaultTopic={safeTopic} /></div>
      </section>
    </>
  );
}
