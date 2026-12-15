"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { useCart } from "@/components/CartProvider";
import { BagIcon, CloseIcon, MenuIcon } from "@/components/Icons";

const NAV = [
  { href: "/shop", label: "Shop" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const { count, openDrawer, hydrated } = useCart();
  const [menu, setMenu] = useState(false);

  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menu]);

  return (
    <header className="sticky top-0 z-40 border-b border-forest/10 bg-ivory/85 backdrop-blur-md">
      <div className="container-page flex h-[4.25rem] items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => {
            const active = pathname === n.href || pathname.startsWith(n.href + "/");
            return (
              <Link key={n.href} href={n.href} aria-current={active ? "page" : undefined}
                className={`relative py-2 text-[0.95rem] transition-colors hover:text-forest ${active ? "text-forest" : "text-charcoal/80"}`}>
                {n.label}
                {active && <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gold" />}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" onClick={openDrawer} aria-label={`Open cart${hydrated && count ? `, ${count} items` : ""}`}
            className="relative grid h-11 w-11 place-items-center rounded-full text-ink transition hover:bg-forest/10">
            <BagIcon className="h-6 w-6" />
            {hydrated && count > 0 && (
              <span key={count} className="absolute right-0.5 top-0.5 grid h-5 min-w-5 animate-pop place-items-center rounded-full bg-gold px-1 text-[0.7rem] font-semibold text-ink">{count}</span>
            )}
          </button>
          <Link href="/services" className="btn-ink hidden !min-h-[44px] !px-5 md:inline-flex">Book a service</Link>
          <button type="button" className="grid h-11 w-11 place-items-center rounded-full text-ink hover:bg-forest/10 md:hidden"
            aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={() => setMenu((v) => !v)}>
            {menu ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {menu && (
        <div className="fixed inset-x-0 bottom-0 top-[4.25rem] z-30 overflow-y-auto bg-ink px-6 pb-10 pt-8 text-ivory md:hidden">
          <nav aria-label="Mobile" className="flex flex-col">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="border-b border-ivory/10 py-5 font-display text-4xl tracking-tight text-ivory">{n.label}</Link>
            ))}
          </nav>
          <Link href="/services" className="btn-gold mt-8 w-full">Book a service</Link>
          <p className="mt-8 text-sm text-ivory/60">Excellence in every experience.</p>
        </div>
      )}
    </header>
  );
}
