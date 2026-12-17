import Link from "next/link";
import { ChevronIcon } from "@/components/Icons";
import { DivisionImage } from "@/components/DivisionImage";
import { getServicePhotos } from "@/lib/data";
import { DIVISIONS, divisionHref, HERBAL } from "@/lib/divisions";

const items = [...DIVISIONS.map((d) => ({ ...d, href: divisionHref(d) })), HERBAL];

/** Every line of work as a picture card, each opening its own page. Used on the home page and /services. */
export async function DivisionCards() {
  const photos = await getServicePhotos();
  return (
    <ul className="grid gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-6">
      {items.map((d, i) => {
        const wide = i < 2 || i > 4; // rows of two, three, two
        return (
          <li key={d.slug} className={`${wide ? "lg:col-span-3" : "lg:col-span-2"} ${i === items.length - 1 ? "sm:col-span-2" : ""}`}>
            <Link href={d.href} className="group flex h-full flex-col overflow-hidden rounded-md" style={{ backgroundColor: d.tone.tint }}>
              <DivisionImage slug={d.slug} tone={d.tone} photo={photos[d.slug]} sizes="(min-width:1024px) 50vw, 100vw" className={`aspect-[16/10] ${wide ? "lg:aspect-[16/9]" : "lg:aspect-[4/3]"} ${i === items.length - 1 ? "sm:aspect-[21/9]" : ""}`} />
              <span className="flex flex-1 flex-col p-6 sm:p-8">
                <span className="font-display font-semibold text-[2rem] font-semibold leading-[1.1]" style={{ color: d.tone.deep }}>{d.name}</span>
                <span className="mt-3 text-lg leading-relaxed text-charcoal/90">{d.short}</span>
                <span className="mt-auto inline-flex items-center gap-1 pt-5 font-bold underline-offset-4 group-hover:underline" style={{ color: d.tone.deep }}>{d.action}<ChevronIcon className="h-5 w-5" /></span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** A short text list of the other lines of work, for the foot of a service page. */
export function DivisionLinks({ except }: { except: string }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {items.filter((d) => d.slug !== except).map((d) => (
        <li key={d.slug}>
          <Link href={d.href} className="inline-flex min-h-[54px] items-center gap-3 rounded-md px-5 font-bold underline-offset-4 hover:underline" style={{ backgroundColor: d.tone.tint, color: d.tone.deep }}>
            <d.Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />{d.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
