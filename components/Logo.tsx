import Image from "next/image";
import Link from "next/link";

export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link href="/" aria-label="Hifreety Resources Ltd, home" className={`flex items-center gap-2.5 ${className}`}>
      <Image src="/brand/icon.png" alt="" width={72} height={40} priority className="h-9 w-auto" />
      <span className="leading-none">
        <span className={`block font-display text-[1.45rem] font-semibold tracking-tight ${tone === "light" ? "text-ivory" : "text-ink"}`}>Hifreety</span>
        <span className={`mt-0.5 block text-[0.72rem] tracking-[0.12em] ${tone === "light" ? "text-gold-light" : "text-gold-dark"}`}>Resources Ltd.</span>
      </span>
    </Link>
  );
}
