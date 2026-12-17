import { GoldRibbon } from "@/components/GoldRibbon";

export function PageHero({ title, intro, children }: { title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-ivory">
      <GoldRibbon className="-z-10 opacity-25 lg:opacity-40" />
      <div className="container-page relative py-20 sm:py-28">
        <h1 className="max-w-3xl text-[clamp(2.7rem,6vw,4.6rem)] leading-[1.04] !text-ivory">{title}</h1>
        {intro && <p className="mt-6 max-w-xl text-lg sm:text-xl sm:leading-relaxed leading-relaxed text-ivory/85">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
