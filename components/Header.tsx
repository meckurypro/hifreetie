"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { useCart } from "@/components/CartProvider";
import { BagIcon, ChevronIcon, CloseIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { siteConfig, telHref, whatsappHref } from "@/lib/config";

const NAV = [
  { href: "/services", label: "Services" },
  { href: "/shop", label: "Herbal shop" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const { count, openDrawer, hydrated } = useCart();
  const [menu, setMenu] = useState(false);

  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; document.removeEventListener("keydown", onKey); };
  }, [menu]);

  return (
    <header className="sticky top-0 z-40 border-b border-forest/15 bg-ivory">
      <div className="container-page flex h-[4.75rem] items-center justify-between gap-3">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {NAV.map((n) => {
            const active = pathname === n.href || pathname.startsWith(n.href + "/");
            return (
              <Link key={n.href} href={n.href} aria-current={active ? "page" : undefined}
                className={`flex h-[4.75rem] items-center border-b-[3px] pt-[3px] text-base font-semibold transition-colors ${active ? "border-gold text-ink" : "border-transparent text-charcoal hover:border-gold/50"}`}>
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-1 sm:gap-3">
          <a href={telHref(siteConfig.phone)} className="hidden min-h-11 items-center gap-2 px-2 font-semibold text-ink xl:inline-flex"><PhoneIcon className="h-5 w-5 text-gold-dark" /> {siteConfig.phone}</a>
          <button type="button" onClick={openDrawer} aria-label={`Open your cart${hydrated && count ? `, ${count} ${count === 1 ? "item" : "items"}` : ""}`}
            className="relative flex min-h-12 min-w-12 items-center justify-center gap-2 rounded-md px-2 font-semibold text-ink transition-colors hover:bg-champagne sm:px-3">
            <BagIcon className="h-6 w-6" /><span className="hidden sm:inline">Cart</span>
            {hydrated && count > 0 && (
              <span key={count} className="absolute right-0 top-0 grid h-[1.4rem] min-w-[1.4rem] animate-pop place-items-center rounded-full bg-gold px-1 text-[0.8rem] font-bold text-ink sm:static">{count}</span>
            )}
          </button>
          <button type="button" className="flex min-h-12 items-center gap-2 rounded-md bg-ink px-3.5 font-bold text-ivory lg:hidden max-[359px]:px-2.5"
            aria-expanded={menu} onClick={() => setMenu((v) => !v)}>
            {menu ? <CloseIcon className="h-5 w-5 max-[359px]:hidden" /> : <MenuIcon className="h-5 w-5 max-[359px]:hidden" />}{menu ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {menu && (
        <div className="fixed inset-x-0 bottom-0 top-[4.75rem] z-30 flex flex-col overflow-y-auto bg-ivory px-5 pb-8 pt-2 lg:hidden">
          <nav aria-label="Main" className="flex flex-col">
            {[{ href: "/", label: "Home" }, ...NAV].map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setMenu(false)} aria-current={pathname === n.href ? "page" : undefined} className="flex items-center justify-between border-b border-forest/15 py-[1.1rem] font-display font-semibold text-[1.7rem] leading-none text-ink">{n.label}<ChevronIcon className="h-6 w-6 text-gold-dark" /></Link>
            ))}
          </nav>
          <div className="mt-auto grid gap-3 pt-8">
            <a href={telHref(siteConfig.phone)} className="btn-ink w-full"><PhoneIcon className="h-5 w-5" /> Call us</a>
            <a href={whatsappHref(siteConfig.phone)} target="_blank" rel="noopener noreferrer" className="btn-dark-outline w-full"><WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp</a>
          </div>
        </div>
      )}
    </header>
  );
}
