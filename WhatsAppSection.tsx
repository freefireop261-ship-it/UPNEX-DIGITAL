"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { WhatsAppIcon } from "./Icons";
import Particles from "./Particles";
import { SITE, isWhatsAppConfigured } from "@/lib/config";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function WhatsAppSection() {
  const [ripples, setRipples] = useState<number[]>([]);

  const burst = () => {
    const id = Date.now();
    setRipples((r) => [...r, id]);
    window.setTimeout(() => setRipples((r) => r.filter((x) => x !== id)), 900);
  };

  const orb = (
    <motion.span
      whileHover={{ scale: 1.08, rotate: -4 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: "spring", stiffness: 300, damping: 16 }}
      className="group/orb relative grid h-44 w-44 place-items-center rounded-full sm:h-52 sm:w-52"
    >
      {/* soft pulses */}
      <span aria-hidden="true" className="absolute inset-0 animate-pulse-ring rounded-full border border-[#25D366]/60" />
      <span aria-hidden="true" className="absolute inset-0 animate-pulse-ring rounded-full border border-[#25D366]/40 [animation-delay:1.4s]" />
      {/* rotating light edge */}
      <span aria-hidden="true" className="absolute -inset-[5px] animate-[spin_7s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,#6fe3ff_70deg,#25D366_130deg,transparent_200deg)] opacity-80 blur-[1px]" />
      <span aria-hidden="true" className="absolute -inset-10 rounded-full bg-[#25D366]/25 blur-3xl transition duration-500 group-hover/orb:bg-[#25D366]/45" />
      {/* the disc */}
      <span className="relative grid h-full w-full place-items-center overflow-hidden rounded-full bg-[radial-gradient(circle_at_30%_25%,#5af08f_0%,#25D366_38%,#0b8a47_100%)] shadow-[inset_0_6px_20px_rgba(255,255,255,0.45),inset_0_-14px_30px_rgba(0,60,30,0.55),0_30px_80px_-20px_rgba(37,211,102,0.8)]">
        <span aria-hidden="true" className="absolute inset-x-[12%] top-[6%] h-[34%] rounded-full bg-gradient-to-b from-white/50 to-transparent" />
        <span aria-hidden="true" className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 animate-sweep bg-gradient-to-r from-transparent via-white/40 to-transparent" />
        <WhatsAppIcon className="relative h-[58%] w-[58%] animate-float text-white drop-shadow-[0_6px_14px_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover/orb:scale-110" />
      </span>
      <AnimatePresence>
        {ripples.map((id) => (
          <motion.span
            key={id}
            aria-hidden="true"
            initial={{ scale: 0.9, opacity: 0.8 }}
            animate={{ scale: 2.2, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="absolute inset-0 rounded-full border-2 border-[#25D366]"
          />
        ))}
      </AnimatePresence>
    </motion.span>
  );

  return (
    <section aria-labelledby="whatsapp-heading" className="relative isolate overflow-hidden pb-24 pt-36 sm:pt-44">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_35%,rgba(37,211,102,0.14),transparent_55%),radial-gradient(ellipse_at_50%_100%,rgba(47,123,255,0.18),transparent_60%)]" />
      <Particles density={0.3} className="-z-10" />

      <div className="container-x flex flex-col items-center text-center">
        <motion.div initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, ease: EASE }}>
          {isWhatsAppConfigured ? (
            <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat with UPNEX DIGITAL on WhatsApp" onClick={burst} className="block rounded-full">
              {orb}
            </a>
          ) : (
            <span aria-hidden="true" className="block">{orb}</span>
          )}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.25, ease: EASE }} className="mt-14 max-w-2xl">
          <p className="eyebrow mb-4">Get in touch</p>
          <h1 id="whatsapp-heading" className="font-display text-[clamp(2.1rem,6vw,4.2rem)] font-bold uppercase leading-[1.05] tracking-tight">
            Let&apos;s connect on <span className="text-gradient">WhatsApp</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-silver">
            Have a question about our courses or want to begin your learning journey? Connect with us directly.
          </p>

          <div className="mt-10">
            {isWhatsAppConfigured ? (
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={burst}
                className="btn !min-h-[56px] !px-10 !text-sm text-white shadow-[0_0_0_1px_rgba(37,211,102,0.5),0_14px_50px_-12px_rgba(37,211,102,0.9)] transition hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_rgba(90,240,143,0.8),0_18px_60px_-10px_rgba(37,211,102,1)]"
                style={{ background: "linear-gradient(135deg,#25D366,#128C7E)" }}
              >
                <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp <ArrowUpRight size={18} />
              </a>
            ) : (
              <>
                <button type="button" disabled className="btn btn-ghost !min-h-[56px] !px-10 !text-sm">
                  <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
                </button>
                <p role="status" className="mt-4 text-sm text-silver">
                  WhatsApp chat will be available here soon.
                </p>
                {process.env.NODE_ENV !== "production" && (
                  <p className="mt-2 text-xs text-amber-300/90">
                    Developer note: set NEXT_PUBLIC_WHATSAPP_URL (e.g. https://wa.me/your-number) in .env.local to enable this button.
                  </p>
                )}
              </>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
