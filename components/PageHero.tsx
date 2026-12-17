import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { GoldRibbon } from "@/components/GoldRibbon";
import { ChevronIcon } from "@/components/Icons";

export function PageHero({ title, intro, back, Icon, children }: { title: string; intro?: string; back?: { href: string; label: string }; Icon?: LucideIcon; children?: React.ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-ivory">
      <GoldRibbon className="-z-10 opacity-25 lg:opacity-40" />
      <div className={`container-page relative pb-14 sm:pb-20 ${back ? "pt-5 sm:pt-8" : "pt-14 sm:pt-20"}`}>
        {back && <Link href={back.href} className="-ml-1 mb-8 inline-flex min-h-11 items-center gap-1 font-bold text-ivory underline-offset-4 hover:underline sm:mb-10"><ChevronIcon className="h-5 w-5 rotate-180" /> {back.label}</Link>}
        {Icon && <Icon className="mb-5 h-12 w-12 text-gold-light" strokeWidth={1.2} aria-hidden="true" />}
        <h1 className="max-w-3xl text-[clamp(2.25rem,5.4vw,3.9rem)] leading-[1.1] !text-ivory">{title}</h1>
        {intro && <p className="mt-5 max-w-xl text-lg leading-relaxed text-ivory/85">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
