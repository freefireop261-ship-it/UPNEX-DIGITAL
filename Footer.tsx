"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { InstagramIcon, TikTokIcon } from "./Icons";
import { JOURNEY, SITE } from "@/lib/config";

export default function Footer() {
  const pathname = usePathname();
  if (pathname === "/") return null;
  return (
    <footer className="relative mt-24 border-t border-white/10 bg-gradient-to-b from-transparent to-navy/60">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <Logo />
          <p className="font-serif text-2xl italic text-silver">{SITE.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow mb-4">Explore</p>
          <ul className="space-y-2 text-sm text-silver">
            {JOURNEY.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="eyebrow mb-4">Follow us</p>
          <div className="flex gap-3">
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="UPNEX DIGITAL on Instagram" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-silver transition hover:border-cyan-soft/60 hover:text-white">
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a href={SITE.tiktok} target="_blank" rel="noopener noreferrer" aria-label="UPNEX DIGITAL on TikTok" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-silver transition hover:border-cyan-soft/60 hover:text-white">
              <TikTokIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/5 py-6 text-center text-xs text-silver/70">
        © {new Date().getFullYear()} UPNEX DIGITAL. All rights reserved.
      </div>
    </footer>
  );
}
