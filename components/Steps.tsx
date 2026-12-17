/** Three numbered steps. */
export function Steps({ title, steps }: { title: string; steps: [string, string][] }) {
  return (
    <>
      <h2 id="how" className="text-center text-[2.4rem] leading-[1.1] sm:text-[3.4rem]">{title}</h2>
      <ol className="mt-12 grid gap-10 sm:mt-16 md:grid-cols-3 md:gap-14">
        {steps.map(([t, d], i) => (
          <li key={t} className="flex gap-5 md:block">
            <span className="font-display font-semibold text-5xl leading-none text-gold-dark md:text-6xl" aria-hidden="true">{i + 1}</span>
            <div><h3 className="text-[1.7rem] leading-tight md:mt-5">{t}</h3><p className="mt-2 text-lg leading-relaxed text-charcoal/90">{d}</p></div>
          </li>
        ))}
      </ol>
    </>
  );
}
