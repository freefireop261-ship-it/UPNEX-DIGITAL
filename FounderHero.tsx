"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Particles from "./Particles";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function FounderHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yText = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const yOrb = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -80]);
  const fade = useTransform(scrollYProgress, [0, 0.9], [1, 0.15]);

  const words = ["MUNIB", "UR", "REHMAN"];

  return (
    <section ref={ref} aria-labelledby="founder-name" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_35%,rgba(47,123,255,0.22),transparent_55%),radial-gradient(ellipse_at_10%_90%,rgba(111,227,255,0.08),transparent_50%)]" />
      <div aria-hidden="true" className="absolute left-[72%] top-0 -z-10 h-[70%] w-[min(60vw,520px)] -translate-x-1/2 bg-gradient-to-b from-cyan-soft/20 via-electric/5 to-transparent [clip-path:polygon(46%_0,54%_0,100%_100%,0_100%)]" />
      <Particles density={0.35} className="-z-10" />

      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
        <motion.div style={{ y: yText, opacity: fade }}>
          <motion.p initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease: EASE }} className="eyebrow mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-cyan-soft" /> The Co-Founder
          </motion.p>

          <h1 id="founder-name" className="font-display font-bold leading-[0.92] tracking-tight text-[clamp(2.8rem,9.5vw,7.6rem)]">
            {words.map((w, i) => (
              <span key={w} className="block overflow-hidden pb-2">
                <motion.span
                  initial={{ y: "110%", rotate: 4 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ duration: 1.1, delay: 0.25 + i * 0.14, ease: EASE }}
                  className={`block ${i === 1 ? "text-silver/60 text-[0.55em] tracking-[0.3em]" : "text-gradient"}`}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9, ease: EASE }}
            className="mt-8 inline-flex items-center gap-3 rounded-full border border-electric/40 bg-electric/10 px-5 py-3 font-display text-[11px] font-semibold uppercase tracking-[0.28em] text-cyan-soft sm:text-xs"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-soft shadow-[0_0_12px_3px_rgba(111,227,255,0.8)]" />
            Co-Founder of UPNEX DIGITAL
          </motion.p>
        </motion.div>

        <motion.div style={{ y: yOrb }} className="relative mx-auto aspect-square w-full max-w-[420px]" aria-hidden="true">
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, delay: 0.3, ease: EASE }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 animate-float rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(111,227,255,0.55),rgba(47,123,255,0.35)_35%,rgba(7,16,38,0.9)_70%)] shadow-[0_0_120px_10px_rgba(47,123,255,0.35),inset_0_0_60px_rgba(111,227,255,0.25)]" />
            <div className="absolute inset-[6%] rounded-full border border-white/10" />
            <div className="absolute inset-[-8%] animate-[spin_40s_linear_infinite] rounded-full border border-dashed border-electric/30" />
            <div className="absolute inset-[-16%] animate-[spin_70s_linear_infinite_reverse] rounded-full border border-cyan-soft/15" />
            <span className="absolute left-[8%] top-[18%] h-3 w-3 rounded-full bg-cyan-soft shadow-[0_0_20px_6px_rgba(111,227,255,0.8)]" />
            <span className="absolute bottom-[10%] right-[14%] h-2 w-2 rounded-full bg-white shadow-[0_0_16px_4px_rgba(255,255,255,0.7)]" />
            <div className="absolute inset-0 grid place-items-center">
              <span className="font-display text-[clamp(7rem,22vw,12rem)] font-bold leading-none text-white/95 drop-shadow-[0_0_40px_rgba(111,227,255,0.8)]">M</span>
            </div>
            <span className="absolute inset-0 overflow-hidden rounded-full">
              <span className="absolute inset-y-0 left-0 w-1/4 animate-sweep bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </span>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center font-display text-[10px] uppercase tracking-[0.3em] text-silver/60"
      >
        Scroll
        <span className="mx-auto mt-2 block h-8 w-px animate-pulse bg-gradient-to-b from-cyan-soft to-transparent" />
      </motion.div>
    </section>
  );
}
