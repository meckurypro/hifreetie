import type { Product } from "@/lib/types";

// Engraved, gold-line botanicals shown until a real product photo is uploaded.
const GOLD = "#E6D3A3";

/** A single leaf growing upwards from 0,0: outline, midrib and side veins. */
function Leaf({ x, y, r, len, w, veins = 5 }: { x: number; y: number; r: number; len: number; w: number; veins?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <path d={`M0 0C${w} ${-len * 0.22} ${w * 0.85} ${-len * 0.72} 0 ${-len}C${-w * 0.85} ${-len * 0.72} ${-w} ${-len * 0.22} 0 0Z`} fill={GOLD} fillOpacity=".07" />
      <path d={`M0 0V${-len * 0.94}`} />
      {Array.from({ length: veins }, (_, i) => {
        const t = (i + 1) / (veins + 1.4); const reach = w * 0.62 * Math.sin(Math.PI * Math.min(0.94, t + 0.16));
        return <path key={i} strokeWidth=".55" d={`M${-reach} ${-len * (t + 0.13)}Q${-reach * 0.4} ${-len * (t + 0.05)} 0 ${-len * t}Q${reach * 0.4} ${-len * (t + 0.05)} ${reach} ${-len * (t + 0.13)}`} />;
      })}
    </g>
  );
}

const ART: Record<Product["art"], React.ReactNode> = {
  leaf: (
    <g>
      <path d="M96 222C104 176 92 120 102 52" strokeWidth="1.6" />
      <Leaf x={102} y={54} r={4} len={38} w={15} />
      {[[99, 84, 34, 15], [97, 116, 42, 17], [97, 150, 46, 19], [99, 182, 42, 18]].map(([x, y, l, w], i) => (
        <g key={y}><Leaf x={x} y={y} r={-62 + i * 2} len={l} w={w} /><Leaf x={x} y={y - 7} r={62 - i * 2} len={l} w={w} /></g>
      ))}
    </g>
  ),
  capsule: (
    <g>
      {[[78, 104, -34, 1], [124, 160, 24, 0.86]].map(([x, y, r, s]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
          <rect x="-56" y="-22" width="112" height="44" rx="22" fill={GOLD} fillOpacity=".06" />
          <path d="M4-22V22M8-22V22" />
          {Array.from({ length: 9 }, (_, i) => <path key={i} strokeWidth=".55" d={`M${12 + i * 4.4} ${-21 + Math.max(0, i - 5) * 2.6}V${21 - Math.max(0, i - 5) * 2.6}`} />)}
          <path d="M-42-11C-34-16-20-16-8-15" strokeWidth=".7" />
        </g>
      ))}
      <Leaf x={120} y={86} r={38} len={46} w={17} /><Leaf x={74} y={176} r={-128} len={40} w={15} />
    </g>
  ),
  tea: (
    <g>
      <ellipse cx="94" cy="118" rx="50" ry="12" /><ellipse cx="94" cy="119" rx="43" ry="8.5" fill={GOLD} fillOpacity=".16" />
      <path d="M44 118C45 158 66 182 94 182S143 158 144 118" />
      {Array.from({ length: 8 }, (_, i) => <path key={i} strokeWidth=".55" d={`M${47 + i * 1.8} ${132 + i * 5.6}Q94 ${144 + i * 5.6} ${141 - i * 1.8} ${132 + i * 5.6}`} />)}
      <path d="M143 126C168 122 170 156 136 158M142 133C158 131 158 149 138 151" />
      <ellipse cx="94" cy="190" rx="66" ry="10" /><ellipse cx="94" cy="188" rx="34" ry="4.5" strokeWidth=".6" />
      <path d="M78 98C68 84 88 74 78 58M96 96C86 80 106 68 96 48M114 98C104 84 124 74 114 58" strokeWidth=".9" />
      <Leaf x={150} y={196} r={52} len={36} w={13} />
    </g>
  ),
  powder: (
    <g>
      <path d="M128 112L164 50" strokeWidth="7" opacity=".3" /><path d="M124 110L158 50Q164 42 170 48T168 58L134 112" />
      <path d="M46 124C62 96 84 88 98 88S136 98 152 124" fill={GOLD} fillOpacity=".1" />
      {[0, 1, 2, 3].map((i) => <path key={i} strokeWidth=".55" d={`M${60 + i * 7} ${118 - i * 6}Q98 ${104 - i * 5} ${138 - i * 7} ${118 - i * 6}`} />)}
      <path d="M38 124H162Q162 130 156 131C154 166 132 186 100 186S46 166 44 131Q38 130 38 124Z" />
      {Array.from({ length: 8 }, (_, i) => <path key={i} strokeWidth=".55" d={`M${46 + i * 2.6 + (i > 4 ? (i - 4) * 4 : 0)} ${138 + i * 5.4}H${154 - i * 2.6 - (i > 4 ? (i - 4) * 4 : 0)}`} />)}
      <path d="M82 186L76 204H124L118 186" /><Leaf x={50} y={206} r={-58} len={34} w={12} />
    </g>
  ),
  flower: (
    <g>
      <path d="M100 130C98 170 104 196 96 226" strokeWidth="1.6" /><Leaf x={100} y={196} r={-58} len={46} w={19} /><Leaf x={100} y={186} r={62} len={42} w={17} />
      <g transform="translate(100 108)">
        {[0, 72, 144, 216, 288].map((r) => (
          <g key={r} transform={`rotate(${r})`}>
            <path d="M0 0C-10-14-34-28-32-48C-31-58-22-56-18-62C-12-70-4-62 2-67C10-72 14-60 21-60C31-58 34-48 30-40C26-26 10-14 0 0Z" fill={GOLD} fillOpacity=".08" />
            {[-20, -10, 0, 10, 20].map((v) => <path key={v} strokeWidth=".55" d={`M0-8Q${v * 0.35}-30 ${v}-52`} />)}
          </g>
        ))}
        <path d="M0 0C10-16 22-28 40-40" strokeWidth="2" />
        {[[40, -42], [46, -36], [36, -48], [33, -38], [41, -32]].map(([x, y]) => <circle key={x + y * 3} cx={x} cy={y} r="2" fill={GOLD} />)}
      </g>
    </g>
  ),
};

export const ART_GROUND: Record<Product["art"], string> = {
  leaf: "bg-[#0A3B2A]", capsule: "bg-[#123B3F]", tea: "bg-[#3D2B14]", powder: "bg-[#3A3A1C]", flower: "bg-[#431626]",
};

export function ProductArt({ art, className = "" }: { art: Product["art"]; className?: string }) {
  return (
    <svg viewBox="0 0 200 256" className={className} fill="none" stroke={GOLD} strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ART[art] ?? ART.leaf}
    </svg>
  );
}
