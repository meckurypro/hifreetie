import Link from "next/link";
import { Leaf } from "lucide-react";
import { ChevronIcon } from "@/components/Icons";
import { DIVISIONS, divisionHref } from "@/lib/divisions";

/** Every line of work, each linking to its own page. Used on the home page, /services and at the foot of each service page. */
export function DivisionList({ except }: { except?: string }) {
  const items = [
    ...DIVISIONS.filter((d) => d.slug !== except).map((d) => ({ Icon: d.Icon, name: d.name, text: d.short, href: divisionHref(d) })),
    { Icon: Leaf, name: "Herbal wellness", text: "Drinks, tonics and capsules", href: "/shop" },
  ];
  return (
    <ul className="grid gap-x-14 md:grid-cols-2">
      {items.map(({ Icon, name, text, href }) => (
        <li key={name} className="border-t border-forest/20">
          <Link href={href} className="group flex items-center gap-5 py-5">
            <Icon className="h-8 w-8 shrink-0 text-gold-dark" strokeWidth={1.4} aria-hidden="true" />
            <span className="flex-1"><span className="block font-display text-[1.45rem] leading-tight text-ink underline-offset-4 group-hover:underline">{name}</span><span className="mt-1 block text-charcoal/85">{text}</span></span>
            <ChevronIcon className="h-6 w-6 shrink-0 text-gold-dark" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
