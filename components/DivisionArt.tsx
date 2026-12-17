// Drawn artwork for each line of work, shown until a photo is added in the admin console.
// Pure geometry in the service's own colours with the house gold. viewBox 800 x 600, cropped to fit.
import type { Tone } from "@/lib/divisions";

const G = "#C2A05A", L = "#E6D3A3";
const n = (k: number) => Array.from({ length: k }, (_, i) => i);
const r = (x: number) => Math.round(x * 10) / 10;

/** Points along a hanging string between two ends. */
const swag = (x1: number, y1: number, x2: number, y2: number, drop: number, count: number) =>
  n(count).map((i) => { const t = (i + 0.5) / count; return [r(x1 + (x2 - x1) * t), r(y1 + (y2 - y1) * t + drop * 4 * t * (1 - t))]; });

const ART: Record<string, (t: Tone) => React.ReactNode> = {
  travel: (t) => (<>
    <circle cx="560" cy="250" r="128" fill={G} /><circle cx="560" cy="250" r="168" fill="none" stroke={G} opacity=".45" /><circle cx="560" cy="250" r="212" fill="none" stroke={G} opacity=".25" />
    <path d="M0 372C140 300 250 318 372 372S640 440 800 340V600H0Z" fill={t.mid} />
    <path d="M0 440C170 380 300 470 460 448S700 380 800 430V600H0Z" fill={t.soft} opacity=".5" />
    <path d="M0 512C190 450 330 540 520 516S720 470 800 500V600H0Z" fill={t.deep} />
    <path d="M70 330C190 120 380 60 560 118" fill="none" stroke={L} strokeWidth="3" strokeDasharray="3 13" strokeLinecap="round" />
    <path d="M0-30C6-30 8-20 8-10L44 16V25L8 13V32L19 41V48L0 42-19 48V41L-8 32V13L-44 25V16L-8-10C-8-20-6-30 0-30Z" fill="#FCFDFB" transform="translate(590 130) rotate(108)" />
  </>),
  "event-planning": (t) => (<>
    <path d="M0 0H800V70C700 250 610 250 560 60 500 290 300 290 240 60 190 250 100 250 0 70Z" fill={t.mid} />
    <path d="M0 70C100 250 190 250 240 60M240 60C300 290 500 290 560 60M560 60C610 250 700 250 800 70" fill="none" stroke={G} strokeWidth="3" />
    {[[-20, 250, 400, 225, 70, 8], [400, 225, 820, 280, 80, 8], [-20, 350, 820, 340, 110, 15]].map(([a, b, c, d, e, k], s) => {
      const y = b, pts = swag(a, y, c, d, e, k);
      return <g key={s}><path d={`M${a} ${y}Q${(a + c) / 2} ${(y + d) / 2 + e * 2} ${c} ${d}`} fill="none" stroke={L} opacity=".55" strokeWidth="1.5" />
        {pts.map(([x, py]) => <g key={x}><circle cx={x} cy={py + 11} r="22" fill={L} opacity=".13" /><circle cx={x} cy={py + 11} r="8" fill={L} /></g>)}</g>;
    })}
    <ellipse cx="400" cy="640" rx="330" ry="130" fill={t.soft} opacity=".9" /><ellipse cx="400" cy="632" rx="330" ry="126" fill="none" stroke={G} strokeWidth="2" />
    {[[400, 0], [372, 22], [428, 22], [350, -6], [450, -6], [386, -34], [416, -36]].map(([x, y], i) => <circle key={i} cx={x} cy={492 + y} r="22" fill={i % 2 ? G : t.mid} />)}
  </>),
  catering: (t) => (<>
    <circle cx="400" cy="300" r="236" fill={t.mid} /><circle cx="400" cy="300" r="212" fill="#FCF6EE" /><circle cx="400" cy="300" r="200" fill="none" stroke={G} strokeWidth="3" /><circle cx="400" cy="300" r="146" fill="none" stroke={G} opacity=".5" />
    {n(24).map((i) => <ellipse key={i} cx="400" cy="126" rx="5" ry="15" fill={G} opacity=".8" transform={`rotate(${i * 15} 400 300)`} />)}
    <circle cx="400" cy="300" r="112" fill="#C9552B" />
    {n(46).map((i) => { const a = i * 2.4, d = 15 * Math.sqrt(i); return <ellipse key={i} cx={r(400 + d * Math.cos(a))} cy={r(300 + d * Math.sin(a))} rx="10" ry="4.5" fill={i % 5 ? "#F0A04B" : "#7FA04C"} transform={`rotate(${r(a * 80)} ${r(400 + d * Math.cos(a))} ${r(300 + d * Math.sin(a))})`} />; })}
    <g stroke={L} strokeWidth="7" strokeLinecap="round" fill="none"><path d="M88 130V206M106 130V206M124 130V206M88 206C88 240 124 240 124 206M106 234V472" /></g>
    <path d="M690 130C726 150 728 270 704 306V472" fill="none" stroke={L} strokeWidth="9" strokeLinecap="round" /><path d="M697 134C728 160 726 264 704 304H697Z" fill={L} />
  </>),
  education: (t) => (<>
    <rect y="470" width="800" height="130" fill={t.mid} />
    {[[226, G], [184, "#FCF6EE"], [142, t.soft], [100, "#A8622C"], [58, L]].map(([q, c]) => <path key={q} d={`M${300 - +q} 470A${q} ${q} 0 0 1 ${300 + +q} 470H${300 + +q - 34}A${+q - 34} ${+q - 34} 0 0 0 ${300 - +q + 34} 470Z`} fill={c as string} />)}
    {[[130, 470, "#A8622C"], [104, 340, G], [80, 236, "#FCF6EE"], [58, 156, t.soft], [38, 98, G]].map(([s, b, c]) => <rect key={b} x={650 - +s / 2} y={+b - +s} width={s} height={s} rx="4" fill={c as string} />)}
    <circle cx="300" cy="446" r="24" fill="#FCF6EE" />
    <path d="M0 470H800" stroke={G} strokeWidth="2" />
  </>),
  counselling: (t) => (<>
    {n(9).map((i) => <circle key={"a" + i} cx="290" cy="300" r={40 + i * 24} fill="none" stroke={L} strokeWidth="2" opacity={0.9 - i * 0.07} />)}
    {n(9).map((i) => <circle key={"b" + i} cx="510" cy="300" r={40 + i * 24} fill="none" stroke={t.soft} strokeWidth="2" opacity={0.9 - i * 0.07} />)}
    <path d="M400 105A223 223 0 0 1 400 495A223 223 0 0 1 400 105Z" fill={G} opacity=".22" />
    <circle cx="290" cy="300" r="40" fill={G} /><circle cx="510" cy="300" r="40" fill={t.soft} />
  </>),
  "business-advice": (t) => (<>
    <circle cx="640" cy="170" r="84" fill={G} />
    {n(7).map((i) => { const h = 70 + i * 52; return <g key={i}><rect x={60 + i * 100} y={600 - h} width="84" height={h} fill={i % 2 ? t.mid : t.soft} opacity={i % 2 ? 1 : 0.75} /><path d={`M${60 + i * 100} ${600 - h}H${144 + i * 100}`} stroke={L} strokeWidth="4" /></g>; })}
    <path d="M30 470C240 440 420 330 640 170" fill="none" stroke={L} strokeWidth="3" /><path d="M30 470C240 440 420 330 640 170" fill="none" stroke={L} strokeWidth="16" opacity=".12" />
    {[[102, 455], [302, 389], [502, 271]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="9" fill="#FCFDFB" />)}
  </>),
  herbal: (t) => (<>
    {[[400, 640, 0, 1.25], [230, 640, -30, 1], [570, 640, 30, 1], [90, 650, -54, 0.8], [710, 650, 54, 0.8]].map(([x, y, a, s], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
        <path d="M0 0C-130-120-120-300 0-430 120-300 130-120 0 0Z" fill={i % 2 ? t.soft : t.mid} opacity={i % 2 ? 0.75 : 1} />
        <path d="M0 0V-410" stroke={L} strokeWidth="3" />
        {n(7).map((k) => <path key={k} d={`M0 ${-60 - k * 48}Q${-46 + k * 3} ${-84 - k * 48} ${-72 + k * 5} ${-124 - k * 44}M0 ${-60 - k * 48}Q${46 - k * 3} ${-84 - k * 48} ${72 - k * 5} ${-124 - k * 44}`} fill="none" stroke={L} strokeWidth="1.6" opacity=".7" />)}
      </g>))}
    <circle cx="640" cy="120" r="56" fill={G} />
  </>),
};

export function DivisionArt({ slug, tone, className = "" }: { slug: string; tone: Tone; className?: string }) {
  return (
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
      <rect width="800" height="600" fill={tone.deep} /><rect width="800" height="600" fill={tone.mid} opacity=".4" />
      {ART[slug]?.(tone)}
    </svg>
  );
}
