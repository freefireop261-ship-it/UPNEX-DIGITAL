"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, LayoutDashboard, LogIn } from "lucide-react";
import { Logo } from "./Logo";
import { InstagramIcon, TikTokIcon } from "./Icons";
import { useAuth } from "./AuthProvider";
import { JOURNEY, SITE } from "@/lib/config";

export default function Navbar() {
  const pathname = usePathname();
  const { user, loading } = useAuth();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (pathname === "/") return null; // the cinematic intro is full-screen

  const isActive = (href: string) =>
    href === "/courses" ? pathname.startsWith("/courses") : pathname === href || (href === "/connect" && pathname.startsWith("/dashboard"));

  const accountHref = user ? "/dashboard" : "/connect#account";
  const accountLabel = user ? "Dashboard" : "Sign in";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? "border-b border-white/10 bg-midnight/80 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <nav aria-label="Main" className="container-x flex h-[72px] items-center justify-between gap-4">
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {JOURNEY.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`relative rounded-full px-4 py-2 font-display text-[12px] font-medium uppercase tracking-[0.18em] transition-colors ${
                  isActive(l.href) ? "text-white" : "text-silver hover:text-white"
                }`}
              >
                {isActive(l.href) && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full border border-electric/40 bg-electric/15"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1 md:flex">
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="UPNEX DIGITAL on Instagram" className="grid h-10 w-10 place-items-center rounded-full text-silver transition hover:bg-white/10 hover:text-white">
              <InstagramIcon className="h-[18px] w-[18px]" />
            </a>
            <a href={SITE.tiktok} target="_blank" rel="noopener noreferrer" aria-label="UPNEX DIGITAL on TikTok" className="grid h-10 w-10 place-items-center rounded-full text-silver transition hover:bg-white/10 hover:text-white">
              <TikTokIcon className="h-[18px] w-[18px]" />
            </a>
          </div>
          <Link href={accountHref} className="btn btn-ghost !min-h-[40px] !px-4 !text-[11px]" aria-busy={loading}>
            {user ? <LayoutDashboard size={15} /> : <LogIn size={15} />}
            <span className="hidden sm:inline">{accountLabel}</span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 lg:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100svh - 72px)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-midnight/95 lg:hidden"
          >
            <div className="container-x flex h-full flex-col justify-between py-8">
              <ul className="space-y-2">
                {JOURNEY.map((l, i) => (
                  <motion.li key={l.href} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 * i + 0.1 }}>
                    <Link
                      href={l.href}
                      aria-current={isActive(l.href) ? "page" : undefined}
                      className={`flex items-center gap-4 rounded-2xl px-4 py-4 font-display text-2xl font-semibold ${
                        isActive(l.href) ? "bg-electric/15 text-white" : "text-silver"
                      }`}
                    >
                      <span className="text-sm text-cyan-soft">0{i + 1}</span>
                      {l.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="flex items-center gap-3 pb-6">
                <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost flex-1">
                  <InstagramIcon className="h-4 w-4" /> Instagram
                </a>
                <a href={SITE.tiktok} target="_blank" rel="noopener noreferrer" className="btn btn-ghost flex-1">
                  <TikTokIcon className="h-4 w-4" /> TikTok
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
