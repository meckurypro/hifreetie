export function PageHero({ title, intro, children }: { title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-ink text-ivory">
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-70" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-40 380 C 420 330, 900 260, 1500 40" fill="none" stroke="#C9A24B" strokeOpacity=".55" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        <path d="M-40 410 C 460 370, 940 300, 1500 90" fill="none" stroke="#C9A24B" strokeOpacity=".25" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="container-page relative py-16 sm:py-24">
        <h1 className="max-w-3xl text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.02] !text-ivory">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg text-ivory/75">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
