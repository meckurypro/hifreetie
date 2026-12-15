import Link from "next/link";
import { Logo } from "@/components/Logo";
import { siteConfig, telHref, whatsappHref } from "@/lib/config";

const cols = [
  { title: "Shop", links: [["Herbal supplements", "/shop"], ["Professional services", "/services"]] },
  { title: "Company", links: [["About Hifreety", "/about"], ["Contact", "/contact"]] },
  { title: "Legal", links: [["Terms of service", "/terms"], ["Privacy policy", "/privacy"], ["Refunds and returns", "/refunds"], ["Shipping and delivery", "/shipping"], ["Health disclaimer", "/disclaimer"]] },
];

export function Footer() {
  return (
    <footer className="relative mt-24 bg-ink text-ivory/80">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.4fr_2fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-6 max-w-sm font-display text-2xl leading-snug text-ivory">{siteConfig.tagline}</p>
          <address className="mt-6 space-y-1.5 text-sm not-italic text-ivory/70">
            <p>{siteConfig.address}</p>
            <p><a className="hover:text-gold-light" href={telHref(siteConfig.phone)}>{siteConfig.phone}</a></p>
            <p><a className="hover:text-gold-light" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></p>
            <p><a className="hover:text-gold-light" href={whatsappHref(siteConfig.phone)} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></p>
          </address>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          {cols.map((c) => (
            <div key={c.title}>
              <h2 className="font-sans text-sm font-semibold text-gold-light">{c.title}</h2>
              <ul className="mt-4 space-y-3 text-[0.95rem]">
                {c.links.map(([label, href]) => (
                  <li key={href}><Link href={href} className="transition-colors hover:text-gold-light">{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.legalName}. RC {siteConfig.rc}. Registered in Nigeria.</p>
          <p>Payments are processed securely by Paystack.</p>
        </div>
      </div>
    </footer>
  );
}
