import type { ReactNode } from "react";
import type { ArtKey } from "@/lib/courses";

interface Props {
  art: ArtKey;
  accent: [string, string];
  uid: string;
  className?: string;
}

/** Original, course-specific SVG illustrations (each course has its own motif and colour pair). */
export default function CourseArt({ art, accent, uid, className = "" }: Props) {
  const [a, b] = accent;
  const g = `g-${uid}`;
  const glow = `glow-${uid}`;
  const f = `url(#${g})`;

  const motifs: Record<ArtKey, ReactNode> = {
    network: (
      <>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const ang = (i / 6) * Math.PI * 2 - Math.PI / 2;
          const x = 200 + Math.cos(ang) * 82;
          const y = 120 + Math.sin(ang) * 62;
          return (
            <g key={i}>
              <line x1="200" y1="120" x2={x} y2={y} stroke={f} strokeWidth="1.6" opacity=".7" />
              <circle cx={x} cy={y} r="11" fill="#050b1c" stroke={f} strokeWidth="2" />
              <circle cx={x} cy={y} r="3.5" fill={a} />
            </g>
          );
        })}
        <circle cx="200" cy="120" r="30" fill="#050b1c" stroke={f} strokeWidth="2.5" />
        <text x="200" y="131" textAnchor="middle" fontSize="32" fontWeight="700" fill={f} fontFamily="Space Grotesk, sans-serif">$</text>
      </>
    ),
    speech: (
      <>
        <path d="M70 70h150a16 16 0 0 1 16 16v44a16 16 0 0 1-16 16h-82l-30 24v-24H70a16 16 0 0 1-16-16V86a16 16 0 0 1 16-16Z" fill="none" stroke={f} strokeWidth="2.5" />
        <path d="M250 112h80a14 14 0 0 1 14 14v34a14 14 0 0 1-14 14h-10v20l-26-20h-44a14 14 0 0 1-14-14v-34a14 14 0 0 1 14-14Z" fill={f} opacity=".22" stroke={f} strokeWidth="2" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect key={i} x={84 + i * 20} y={108 - [10, 22, 14, 30, 18, 26, 12][i] / 2 - 4} width="8" height={[10, 22, 14, 30, 18, 26, 12][i]} rx="4" fill={f} />
        ))}
      </>
    ),
    funnel: (
      <>
        <path d="M90 56h220l-72 74v52l-76 18v-70L90 56Z" fill={f} opacity=".18" stroke={f} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M120 56l80 80 80-80" fill="none" stroke={f} strokeWidth="1.4" opacity=".5" />
        {[[130, 38], [170, 30], [210, 36], [250, 28], [290, 40]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="5" fill={i % 2 ? a : b} />
        ))}
        <circle cx="200" cy="206" r="9" fill={f} />
        <path d="M150 90h100M164 112h72" stroke={f} strokeWidth="2" strokeLinecap="round" opacity=".7" />
      </>
    ),
    timeline: (
      <>
        <rect x="50" y="60" width="300" height="120" rx="14" fill="#050b1c" stroke={f} strokeWidth="2" />
        <rect x="64" y="76" width="120" height="22" rx="6" fill={f} opacity=".85" />
        <rect x="190" y="76" width="70" height="22" rx="6" fill={a} opacity=".45" />
        <rect x="76" y="108" width="80" height="22" rx="6" fill={b} opacity=".6" />
        <rect x="162" y="108" width="150" height="22" rx="6" fill={f} opacity=".4" />
        <path d="M64 152q20-18 40 0t40 0 40 0 40 0 40 0 40 0" fill="none" stroke={f} strokeWidth="2" />
        <line x1="236" y1="52" x2="236" y2="188" stroke="#fff" strokeWidth="2" />
        <path d="M228 50h16l-8 12Z" fill="#fff" />
      </>
    ),
    phone: (
      <>
        <rect x="150" y="26" width="100" height="188" rx="20" fill="#050b1c" stroke={f} strokeWidth="2.5" />
        <rect x="190" y="34" width="20" height="5" rx="2.5" fill={f} opacity=".6" />
        <path d="M185 100l34 20-34 20Z" fill={f} />
        <path d="M166 184h68" stroke={f} strokeWidth="3" strokeLinecap="round" opacity=".6" />
        <path d="M166 196h40" stroke={f} strokeWidth="3" strokeLinecap="round" opacity=".35" />
        <path d="M282 150c-10-9-18-17-18-25a10 10 0 0 1 18-6 10 10 0 0 1 18 6c0 8-8 16-18 25Z" fill={a} opacity=".9" />
        <circle cx="108" cy="90" r="6" fill={b} />
        <circle cx="96" cy="150" r="4" fill={a} opacity=".7" />
      </>
    ),
    growth: (
      <>
        {[40, 70, 56, 100, 128].map((h, i) => (
          <rect key={i} x={86 + i * 52} y={200 - h} width="32" height={h} rx="8" fill={f} opacity={0.35 + i * 0.13} />
        ))}
        <path d="M80 150l60-36 52 22 70-64 40-6" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M290 62l22 4-6 21" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
    circuit: (
      <>
        <rect x="150" y="70" width="100" height="100" rx="18" fill="#050b1c" stroke={f} strokeWidth="2.5" />
        <rect x="174" y="94" width="52" height="52" rx="10" fill={f} opacity=".25" stroke={f} strokeWidth="1.5" />
        <path d="M200 102l5 13 13 5-13 5-5 13-5-13-13-5 13-5Z" fill="#fff" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <path d={`M150 ${92 + i * 28}H${110 - i * 12}V${60 + i * 8}`} fill="none" stroke={f} strokeWidth="2" />
            <circle cx={110 - i * 12} cy={60 + i * 8} r="5" fill={a} />
            <path d={`M250 ${92 + i * 28}H${290 + i * 12}V${180 - i * 8}`} fill="none" stroke={f} strokeWidth="2" />
            <circle cx={290 + i * 12} cy={180 - i * 8} r="5" fill={b} />
          </g>
        ))}
      </>
    ),
    layers: (
      <>
        <rect x="96" y="58" width="130" height="110" rx="18" fill={a} opacity=".5" transform="rotate(-8 161 113)" />
        <circle cx="236" cy="120" r="56" fill={b} opacity=".55" />
        <path d="M200 66l62 108H138Z" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="200" cy="140" r="6" fill="#fff" />
      </>
    ),
    target: (
      <>
        {[78, 56, 34, 12].map((r, i) => (
          <circle key={r} cx="190" cy="120" r={r} fill={i % 2 ? "#050b1c" : "none"} stroke={f} strokeWidth="2.5" opacity={0.5 + i * 0.16} />
        ))}
        <path d="M190 120L300 40" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        <path d="M300 40l-4 20m4-20l-20 4M296 52l10 6m-6-10l10 6" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
      </>
    ),
    grid: (
      <>
        <rect x="60" y="46" width="280" height="150" rx="14" fill="#050b1c" stroke={f} strokeWidth="2" />
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2, 3, 4].map((c) => (
            <rect key={`${r}${c}`} x={72 + c * 54} y={58 + r * 34} width="48" height="28" rx="5" fill={f} opacity={r === 0 ? 0.55 : (r + c) % 3 === 0 ? 0.3 : 0.1} />
          ))
        )}
        <path d="M80 176l50-18 40 10 60-34 60 8" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
    ledger: (
      <>
        <path d="M70 52h110q20 0 20 20v124q0-14-20-14H70Z" fill="#050b1c" stroke={f} strokeWidth="2.2" />
        <path d="M330 52H220q-20 0-20 20v124q0-14 20-14h110Z" fill="#050b1c" stroke={f} strokeWidth="2.2" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <path d={`M88 ${86 + i * 20}h78`} stroke={f} strokeWidth="2" strokeLinecap="round" opacity=".5" />
            <path d={`M236 ${86 + i * 20}h40`} stroke={f} strokeWidth="2" strokeLinecap="round" opacity=".5" />
            <path d={`M290 ${86 + i * 20}h24`} stroke={a} strokeWidth="2.6" strokeLinecap="round" />
          </g>
        ))}
        <path d="M96 66h50" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      </>
    ),
    document: (
      <>
        <path d="M120 30h110l50 50v130a10 10 0 0 1-10 10H120a10 10 0 0 1-10-10V40a10 10 0 0 1 10-10Z" fill="#050b1c" stroke={f} strokeWidth="2.5" />
        <path d="M230 30v50h50" fill="none" stroke={f} strokeWidth="2.5" />
        <path d="M134 108h132M134 128h132M134 148h96" stroke={f} strokeWidth="3" strokeLinecap="round" opacity=".55" />
        <rect x="134" y="62" width="70" height="14" rx="4" fill={f} />
        <rect x="236" y="144" width="3" height="18" fill="#fff" />
      </>
    ),
    type: (
      <>
        <path d="M50 190h300M50 70h300M50 130h300" stroke={f} strokeWidth="1" opacity=".3" strokeDasharray="4 6" />
        <text x="200" y="176" textAnchor="middle" fontSize="150" fontWeight="700" fill={f} fontFamily="Space Grotesk, sans-serif">Aa</text>
        <circle cx="86" cy="190" r="4" fill="#fff" />
        <circle cx="314" cy="70" r="4" fill="#fff" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 400 240" role="img" aria-hidden="true" className={className} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
        <radialGradient id={glow} cx="50%" cy="48%" r="60%">
          <stop offset="0" stopColor={a} stopOpacity=".35" />
          <stop offset="1" stopColor={a} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="240" fill="#040918" />
      <rect width="400" height="240" fill={`url(#${glow})`} />
      <g opacity=".18" stroke={f} strokeWidth="1">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="240" />
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 48} x2="400" y2={i * 48} />
        ))}
      </g>
      {motifs[art]}
    </svg>
  );
}
