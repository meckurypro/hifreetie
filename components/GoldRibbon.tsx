// The gold swoosh from the Hifreety logo, drawn as an engraved ribbon of fine lines.
// Pure geometry: two edge curves with a twist, and every line between them interpolated.
type Pt = [number, number];
const LINES = 46;
const A: Pt[] = [[-60, 742], [300, 560], [560, 250], [900, 330], [1160, 392], [1290, 210], [1500, 40]];
const B: Pt[] = [[-60, 800], [260, 800], [640, 560], [930, 452], [1210, 350], [1330, 330], [1500, 250]];

const mix = (a: number, b: number, t: number) => Math.round((a + (b - a) * t) * 10) / 10;
const paths = Array.from({ length: LINES }, (_, i) => {
  const t = i / (LINES - 1);
  const q = A.map(([x, y], k): Pt => [mix(x, B[k][0], t), mix(y, B[k][1], t)]);
  const s = q.map((p) => p.join(" "));
  return { d: `M${s[0]} C${s[1]} ${s[2]} ${s[3]} S${s[5]} ${s[6]}`, o: 0.2 + 0.8 * Math.pow(Math.abs(Math.sin(t * Math.PI * 1.5 + 0.35)), 1.6) };
});

export function GoldRibbon({ className = "", animate = false }: { className?: string; animate?: boolean }) {
  return (
    <svg viewBox="0 0 1440 820" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${animate ? "ribbon-unfurl" : ""} ${className}`}>
      <defs>
        <linearGradient id="ribbon-gold" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1440" y2="0">
          <stop offset="0" stopColor="#8F6F31" stopOpacity="0" />
          <stop offset=".3" stopColor="#A78542" />
          <stop offset=".58" stopColor="#F3E4BC" />
          <stop offset=".78" stopColor="#C2A05A" />
          <stop offset="1" stopColor="#E6D3A3" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#ribbon-gold)" strokeWidth="1.1">
        {paths.map((p, i) => <path key={i} d={p.d} opacity={p.o.toFixed(2)} />)}
      </g>
    </svg>
  );
}
