/** Three numbered steps. */
export function Steps({ title, steps }: { title: string; steps: [string, string][] }) {
  return (
    <>
      <h2 id="how" className="text-3xl sm:text-[2.8rem]">{title}</h2>
      <ol className="mt-9 grid gap-9 md:grid-cols-3 md:gap-12">
        {steps.map(([t, d], i) => (
          <li key={t} className="flex gap-5 md:block">
            <span className="font-display text-5xl leading-none text-gold-dark md:text-6xl" aria-hidden="true">{i + 1}</span>
            <div><h3 className="text-2xl md:mt-5">{t}</h3><p className="mt-2 text-lg leading-relaxed text-charcoal/90">{d}</p></div>
          </li>
        ))}
      </ol>
    </>
  );
}
