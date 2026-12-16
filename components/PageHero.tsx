import { GoldRibbon } from "@/components/GoldRibbon";

export function PageHero({ title, intro, children }: { title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-ivory">
      <GoldRibbon className="-z-10 opacity-25 lg:opacity-40" />
      <div className="container-page relative py-14 sm:py-20">
        <h1 className="max-w-3xl text-[clamp(2.25rem,5.4vw,3.9rem)] leading-[1.1] !text-ivory">{title}</h1>
        {intro && <p className="mt-5 max-w-xl text-lg leading-relaxed text-ivory/85">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
