import type { Product } from "@/lib/types";

export function ProductArt({ art, className = "" }: { art: Product["art"]; className?: string }) {
  const id = `pa-${art}`;
  return (
    <svg viewBox="0 0 200 240" className={className} role="img" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F3E2A8" /><stop offset=".55" stopColor="#C9A24B" /><stop offset="1" stopColor="#9C7A2C" /></linearGradient>
        <linearGradient id={`${id}-leaf`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#58B66F" /><stop offset="1" stopColor="#14663F" /></linearGradient>
        <radialGradient id={`${id}-glow`} cx=".5" cy=".45" r=".6"><stop offset="0" stopColor="#1E7A47" stopOpacity=".55" /><stop offset="1" stopColor="#1E7A47" stopOpacity="0" /></radialGradient>
      </defs>
      <circle cx="100" cy="112" r="92" fill={`url(#${id}-glow)`} />
      <circle cx="100" cy="112" r="78" fill="none" stroke={`url(#${id}-gold)`} strokeWidth=".8" opacity=".5" />
      {art === "leaf" && (
        <g>
          <path d="M100 205 C98 160 104 110 100 44" stroke={`url(#${id}-gold)`} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {[0, 1, 2, 3, 4].map((i) => {
            const y = 178 - i * 27; const s = 1 - i * 0.11;
            return (
              <g key={i}>
                <ellipse cx={100 - 22 * s} cy={y} rx={17 * s} ry={9 * s} transform={`rotate(-28 ${100 - 22 * s} ${y})`} fill={`url(#${id}-leaf)`} />
                <ellipse cx={100 + 22 * s} cy={y - 6} rx={17 * s} ry={9 * s} transform={`rotate(28 ${100 + 22 * s} ${y - 6})`} fill={`url(#${id}-leaf)`} />
              </g>
            );
          })}
          <ellipse cx="100" cy="40" rx="8" ry="12" fill={`url(#${id}-leaf)`} />
        </g>
      )}
      {art === "capsule" && (
        <g>
          <g transform="rotate(-32 100 112)">
            <rect x="58" y="92" width="84" height="40" rx="20" fill={`url(#${id}-leaf)`} />
            <path d="M100 92h22a20 20 0 0 1 0 40h-22Z" fill={`url(#${id}-gold)`} />
            <rect x="66" y="98" width="60" height="6" rx="3" fill="#fff" opacity=".22" />
          </g>
          <g transform="rotate(24 100 170) translate(6 40)">
            <rect x="70" y="150" width="60" height="28" rx="14" fill={`url(#${id}-gold)`} />
            <path d="M100 150h16a14 14 0 0 1 0 28h-16Z" fill={`url(#${id}-leaf)`} />
          </g>
        </g>
      )}
      {art === "tea" && (
        <g>
          <path d="M60 110h80l-8 62a14 14 0 0 1-14 12H82a14 14 0 0 1-14-12Z" fill={`url(#${id}-gold)`} />
          <path d="M140 122c22-2 24 28 0 30" stroke={`url(#${id}-gold)`} strokeWidth="6" fill="none" strokeLinecap="round" />
          <ellipse cx="100" cy="110" rx="40" ry="8" fill="#0B3A29" />
          <path d="M82 92c-8-10 8-14 0-26M100 92c-8-10 8-14 0-30M118 92c-8-10 8-14 0-26" stroke="#E8D39A" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity=".8" />
          <path d="M78 140c10 8 34 8 44 0" stroke="#0B3A29" strokeWidth="2" fill="none" opacity=".5" />
        </g>
      )}
      {art === "powder" && (
        <g>
          <path d="M44 138h112a50 44 0 0 1-112 0Z" fill={`url(#${id}-gold)`} />
          <path d="M58 138c10-34 34-52 42-52s32 18 42 52Z" fill={`url(#${id}-leaf)`} />
          <path d="M80 118c10-6 22-6 32 0" stroke="#fff" strokeWidth="2" fill="none" opacity=".25" strokeLinecap="round" />
          <path d="M150 74l-34 46" stroke={`url(#${id}-gold)`} strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="154" cy="68" rx="9" ry="12" transform="rotate(35 154 68)" fill={`url(#${id}-gold)`} />
        </g>
      )}
      {art === "flower" && (
        <g transform="translate(100 112)">
          {[0, 72, 144, 216, 288].map((r) => (
            <ellipse key={r} cx="0" cy="-34" rx="22" ry="40" transform={`rotate(${r})`} fill="#B3263E" opacity=".92" />
          ))}
          {[0, 72, 144, 216, 288].map((r) => (
            <path key={`v${r}`} d="M0 -6 L0 -62" stroke="#E8D39A" strokeWidth="1" opacity=".5" transform={`rotate(${r})`} />
          ))}
          <circle r="9" fill={`url(#${id}-gold)`} />
          <path d="M0 0 C14 -24 26 -38 38 -54" stroke={`url(#${id}-gold)`} strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="38" cy="-55" r="4" fill="#F3E2A8" />
        </g>
      )}
    </svg>
  );
}
