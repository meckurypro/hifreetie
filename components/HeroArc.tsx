export function HeroArc() {
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="arcGold" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#C9A24B" stopOpacity="0" />
          <stop offset=".25" stopColor="#E8D39A" />
          <stop offset="1" stopColor="#C9A24B" />
        </linearGradient>
      </defs>
      <path className="arc-draw animate-draw" pathLength={1} vectorEffect="non-scaling-stroke" d="M-40 860 C 300 700, 700 640, 1020 470 S 1380 200, 1500 140" fill="none" stroke="url(#arcGold)" strokeWidth="3" strokeLinecap="round" />
      <path className="arc-draw animate-draw2" pathLength={1} vectorEffect="non-scaling-stroke" d="M-40 895 C 340 770, 760 710, 1060 550 S 1400 290, 1500 232" fill="none" stroke="url(#arcGold)" strokeWidth="1.2" strokeLinecap="round" opacity=".6" />
    </svg>
  );
}
