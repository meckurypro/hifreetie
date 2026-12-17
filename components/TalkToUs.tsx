import Link from "next/link";
import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { siteConfig, telHref, whatsappHref } from "@/lib/config";

/** The human way in: every page ends by offering a call or a chat, for anyone who would rather not order online. */
export function TalkToUs({ title = "Rather speak to someone?", text = "Call or message us. We will help you choose, order or book." }: { title?: string; text?: string }) {
  return (
    <section className="bg-champagne" aria-labelledby="talk">
      <div className="container-page grid items-center gap-8 py-20 sm:py-28 lg:grid-cols-[1fr_auto] lg:gap-16">
        <div>
          <h2 id="talk" className="text-[2.3rem] leading-[1.1] sm:text-[3.2rem]">{title}</h2>
          <p className="mt-3 max-w-lg text-lg leading-relaxed text-charcoal/90">{text}</p>
          <p className="mt-3"><Link href="/contact" className="inline-flex min-h-11 items-center font-bold text-forest underline decoration-gold decoration-2 underline-offset-4">Or send us a written message</Link></p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <a href={telHref(siteConfig.phone)} className="btn-ink"><PhoneIcon className="h-5 w-5" /> Call {siteConfig.phone}</a>
          <a href={whatsappHref(siteConfig.phone)} target="_blank" rel="noopener noreferrer" className="btn-dark-outline"><WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
