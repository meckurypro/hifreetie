import Image from "next/image";
import { DivisionArt } from "@/components/DivisionArt";
import type { Tone } from "@/lib/divisions";

/** The photo set in the admin console, or the drawn artwork when there is none. */
export function DivisionImage({ slug, tone, photo, sizes, priority, className = "" }: { slug: string; tone: Tone; photo?: string; sizes: string; priority?: boolean; className?: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ backgroundColor: tone.deep }}>
      {photo ? <Image src={photo} alt="" fill sizes={sizes} priority={priority} className="object-cover" /> : <DivisionArt slug={slug} tone={tone} className="absolute inset-0 h-full w-full" />}
    </div>
  );
}
