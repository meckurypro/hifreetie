import Image from "next/image";
import Link from "next/link";

// The mark is dark green, so on dark backgrounds it sits on a light plate to stay readable.
export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const light = tone === "light";
  return (
    <Link href="/" aria-label="Hifreety Resources Ltd, home" className={`inline-flex items-center gap-3 ${className}`}>
      <span className={light ? "rounded-[3px] bg-ivory px-2.5 py-2" : ""}>
        <Image src="/brand/icon.png" alt="" width={84} height={47} priority className="h-9 w-auto sm:h-10" />
      </span>
      <span className="leading-none">
        <span className={`block font-display text-[1.5rem] ${light ? "text-ivory" : "text-ink"}`}>Hifreety</span>
        <span className={`mt-1 block text-[0.8rem] font-semibold ${light ? "text-gold-light" : "text-gold-dark"}`}>Resources Ltd</span>
      </span>
    </Link>
  );
}
