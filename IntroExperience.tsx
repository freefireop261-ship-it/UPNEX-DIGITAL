"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type Variants } from "framer-motion";
import { ArrowRight, SkipForward, Volume2, VolumeX } from "lucide-react";
import Particles from "./Particles";
import { LogoMark } from "./Logo";
import { useAmbientSound } from "@/lib/sound";
import { SITE } from "@/lib/config";

const EASE = [0.22, 1, 0.36, 1] as const;

function Letters({ text, start, className = "" }: { text: string; start: number; className?: string }) {
  const reduce = useReducedMotion();
  const v: Variants = {
    hidden: { opacity: 0, y: 46, filter: "blur(14px)" },
    show: (i: number) => ({
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { delay: reduce ? 0 : start + i * 0.075, duration: reduce ? 0 : 1, ease: EASE },
    }),
  };
  return (
    <span className={`inline-flex ${className}`} aria-hidden="true">
      {text.split("").map((ch, i) => (
        <motion.span key={i} custom={i} variants={v} initial="hidden" animate="show" className="inline-block">
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

export default function IntroExperience() {
  const router = useRouter();
  const reduce = useReducedMotion();
  const { on, toggle } = useAmbientSound();
  const [leaving, setLeaving] = useState(false);
  const timer = useRef<number | null>(null);

  // camera-style parallax from the pointer
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const rotY = useTransform(sx, [-0.5, 0.5], [-16, 16]);
  const rotX = useTransform(sy, [-0.5, 0.5], [12, -12]);
  const glowX = useTransform(sx, [-0.5, 0.5], [-40, 40]);
  const glowY = useTransform(sy, [-0.5, 0.5], [-24, 24]);

  useEffect(() => {
    router.prefetch("/founder");
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [router]);

  const go = useCallback(
    (instant: boolean) => {
      if (leaving) return;
      if (instant || reduce) {
        router.push("/founder");
        return;
      }
      setLeaving(true);
      timer.current = window.setTimeout(() => router.push("/founder"), 950);
    },
    [leaving, reduce, router],
  );

  const t = (s: number) => (reduce ? 0 : s);

  return (
    <section
      aria-label="UPNEX DIGITAL cinematic introduction"
      className="relative isolate flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-midnight"
      onPointerMove={(e) => {
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      }}
    >
      {/* colour-graded atmosphere */}
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,#0b1d4d_0%,#050b1f_42%,#02040a_75%)]" />
      <div aria-hidden="true" className="absolute left-1/2 top-[38%] h-[60vmax] w-[60vmax] -translate-x-1/2 -translate-y-1/2">
        <motion.div
          style={{ x: glowX, y: glowY }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: t(0.4), duration: t(2.4) }}
          className="h-full w-full rounded-full bg-[radial-gradient(circle,rgba(47,123,255,0.28)_0%,rgba(47,123,255,0.08)_35%,transparent_65%)] blur-2xl"
        />
      </div>

      {/* perspective floor */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.55 }}
        transition={{ delay: t(0.8), duration: t(2) }}
        className="absolute inset-x-[-20%] bottom-0 h-[46%] overflow-hidden"
      >
        <div className="perspective-grid absolute inset-0" />
      </motion.div>

      {/* the beam of light */}
      <div aria-hidden="true" className="absolute left-1/2 top-0 h-[62%] w-[2px] -translate-x-1/2">
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: t(0.2), duration: t(1.3), ease: EASE }}
          style={{ transformOrigin: "top" }}
          className="h-full w-full bg-gradient-to-b from-white via-cyan-soft to-transparent shadow-[0_0_24px_6px_rgba(111,227,255,0.55)]"
        />
      </div>
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: t(1), duration: t(1.6) }}
        className="absolute left-1/2 top-0 h-[78%] w-[min(90vw,780px)] -translate-x-1/2 bg-gradient-to-b from-cyan-soft/25 via-electric/10 to-transparent [clip-path:polygon(47%_0,53%_0,100%_100%,0_100%)]"
      />

      {/* 3D rings */}
      <div aria-hidden="true" className="absolute left-1/2 top-[42%] h-[min(80vw,620px)] w-[min(80vw,620px)] -translate-x-1/2 -translate-y-1/2" style={{ perspective: 1000 }}>
        <motion.div style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }} className="relative h-full w-full">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1, rotateZ: reduce ? 0 : i % 2 ? -360 : 360 }}
              transition={{
                opacity: { delay: t(0.9 + i * 0.25), duration: t(1.6) },
                scale: { delay: t(0.9 + i * 0.25), duration: t(1.8), ease: EASE },
                rotateZ: { duration: 60 + i * 25, ease: "linear", repeat: Infinity },
              }}
              style={{ inset: `${i * 11}%`, rotateX: 68 - i * 6 }}
              className="absolute rounded-full border border-electric/30"
            >
              <span className="absolute -top-[3px] left-1/2 h-1.5 w-1.5 rounded-full bg-cyan-soft shadow-[0_0_14px_3px_rgba(111,227,255,0.9)]" />
            </motion.div>
          ))}
        </motion.div>
      </div>

      <Particles />

      {/* top controls */}
      <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-5 sm:px-8">
        <motion.button
          type="button"
          onClick={toggle}
          aria-pressed={on}
          aria-label={on ? "Turn ambient sound off" : "Turn ambient sound on"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: t(1.2) }}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 font-display text-[11px] uppercase tracking-[0.2em] text-silver backdrop-blur transition hover:text-white"
        >
          {on ? <Volume2 size={15} /> : <VolumeX size={15} />}
          Sound {on ? "on" : "off"}
        </motion.button>
        <motion.button
          type="button"
          onClick={() => go(true)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: t(0.5) }}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 font-display text-[11px] uppercase tracking-[0.2em] text-silver backdrop-blur transition hover:border-cyan-soft/50 hover:text-white"
        >
          Skip intro <SkipForward size={15} />
        </motion.button>
      </div>

      {/* identity */}
      <motion.div
        animate={leaving ? { scale: 1.35, opacity: 0, filter: "blur(10px)" } : { scale: 1, opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.9, ease: [0.7, 0, 0.84, 0] }}
        className="relative z-10 flex w-full flex-col items-center px-5 text-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.4, rotateY: -90 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ delay: t(1), duration: t(1.4), ease: EASE }}
          className="mb-8 drop-shadow-[0_0_30px_rgba(47,123,255,0.8)]"
        >
          <LogoMark size={72} />
        </motion.div>

        <h1 aria-label="UPNEX DIGITAL" className="font-display font-bold leading-[0.95] tracking-[0.04em] text-[clamp(2.9rem,12vw,8.5rem)]">
          <span className="block text-gradient">
            <Letters text="UPNEX" start={1.3} />
          </span>
          <span className="mt-1 block text-shimmer animate-shimmer text-[clamp(2rem,8.4vw,5.9rem)] tracking-[0.18em]">
            <Letters text="DIGITAL" start={1.75} />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.7em" }}
          animate={{ opacity: 1, letterSpacing: "0.34em" }}
          transition={{ delay: t(2.6), duration: t(1.6), ease: EASE }}
          className="mt-8 font-display text-[11px] font-medium uppercase text-silver sm:text-sm"
        >
          Learn Skills. Build Your Future.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: t(3.3), duration: t(1), ease: EASE }}
          className="mt-12"
        >
          <button type="button" onClick={() => go(false)} disabled={leaving} className="btn btn-primary group !min-h-[56px] !px-10 !text-sm">
            Enter Experience
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>
      </motion.div>

      {/* vignette + letterbox for a filmic frame */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(0,0,0,0.75)_100%)]" />
      <motion.div aria-hidden="true" initial={{ height: "14vh" }} animate={{ height: "0vh" }} transition={{ delay: t(0.3), duration: t(1.8), ease: EASE }} className="absolute inset-x-0 top-0 z-30 bg-black" />
      <motion.div aria-hidden="true" initial={{ height: "14vh" }} animate={{ height: "0vh" }} transition={{ delay: t(0.3), duration: t(1.8), ease: EASE }} className="absolute inset-x-0 bottom-0 z-30 bg-black" />

      <p className="absolute bottom-5 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap font-display text-[10px] uppercase tracking-[0.3em] text-silver/50">
        {SITE.name}
      </p>

      {/* transition flash */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ opacity: leaving ? 1 : 0 }}
        transition={{ duration: 0.8, delay: leaving ? 0.15 : 0, ease: "easeIn" }}
        className="pointer-events-none absolute inset-0 z-40 bg-[radial-gradient(circle_at_50%_45%,#bfe9ff_0%,#2f7bff_25%,#02040a_75%)]"
      />
    </section>
  );
}
