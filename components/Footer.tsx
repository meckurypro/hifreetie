import Link from "next/link";
import { Logo } from "@/components/Logo";
import { DIVISIONS, divisionHref } from "@/lib/divisions";
import { siteConfig, telHref, whatsappHref } from "@/lib/config";

const COLS: { title: string; links: [string, string][] }[] = [
  { title: "Services", links: DIVISIONS.map((d) => [d.name, divisionHref(d)]) },
  { title: "Explore", links: [["All services", "/services"], ["Herbal shop", "/shop"], ["About us", "/about"], ["Contact", "/contact"]] },
  { title: "Good to know", links: [["Delivery", "/shipping"], ["Refunds and returns", "/refunds"], ["Health disclaimer", "/disclaimer"], ["Terms of service", "/terms"], ["Privacy policy", "/privacy"]] },
];
const link = "inline-flex min-h-11 items-center text-ivory/85 underline-offset-4 hover:text-gold-light hover:underline";

export function Footer() {
  return (
    <footer className="bg-ink text-ivory/85">
      <div className="container-page grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.1fr_.8fr_1fr] lg:gap-14">
        <div>
          <Logo tone="light" />
          <p className="mt-6 max-w-xs font-display font-semibold text-2xl leading-snug text-ivory">{siteConfig.motto}</p>
          <address className="mt-6 grid not-italic">
            <a className={link} href={telHref(siteConfig.phone)}>{siteConfig.phone}</a>
            <a className={link} href={whatsappHref(siteConfig.phone)} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a className={`${link} break-all`} href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <p className="mt-2 max-w-xs leading-relaxed">{siteConfig.address}</p>
          </address>
        </div>
        {COLS.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2 className="text-xl !text-gold-light">{c.title}</h2>
            <ul className="mt-3">{c.links.map(([l, h]) => <li key={h}><Link href={h} className={link}>{l}</Link></li>)}</ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-ivory/15">
        <p className="container-page py-6 text-sm leading-relaxed text-ivory/85">© {new Date().getFullYear()} {siteConfig.legalName}, RC {siteConfig.rc}, registered in Nigeria. Payments are processed by Paystack.</p>
      </div>
    </footer>
  );
}
