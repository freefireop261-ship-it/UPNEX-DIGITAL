import Link from "next/link";

export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="lg-u" x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6FE3FF" />
          <stop offset="1" stopColor="#2F7BFF" />
        </linearGradient>
      </defs>
      <rect x="1.5" y="1.5" width="45" height="45" rx="13" stroke="url(#lg-u)" strokeWidth="1.5" fill="rgba(47,123,255,0.08)" />
      <path d="M14 12v15a10 10 0 0 0 20 0V12" stroke="url(#lg-u)" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M24 31V19m0 0-5 5m5-5 5 5" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="UPNEX DIGITAL — intro" className={`group inline-flex items-center gap-3 ${className}`}>
      <LogoMark />
      <span className="font-display text-[15px] font-bold tracking-[0.22em] text-paper">
        UPNEX <span className="text-cyan-soft">DIGITAL</span>
      </span>
    </Link>
  );
}
