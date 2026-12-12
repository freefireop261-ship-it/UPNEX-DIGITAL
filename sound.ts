"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type WebkitWindow = Window & { webkitAudioContext?: typeof AudioContext };

/**
 * Optional, user-controlled ambient sound for the intro.
 * Synthesised with the Web Audio API (no audio files). Off by default; starts only on click.
 */
export function useAmbientSound() {
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const oscRef = useRef<OscillatorNode[]>([]);
  const [on, setOn] = useState(false);

  const stop = useCallback(() => {
    const ctx = ctxRef.current;
    const gain = gainRef.current;
    const oscs = oscRef.current;
    ctxRef.current = null;
    gainRef.current = null;
    oscRef.current = [];
    if (!ctx || !gain) return;
    try {
      gain.gain.cancelScheduledValues(ctx.currentTime);
      gain.gain.setTargetAtTime(0, ctx.currentTime, 0.2);
    } catch {
      /* ignore */
    }
    window.setTimeout(() => {
      oscs.forEach((o) => {
        try {
          o.stop();
        } catch {
          /* already stopped */
        }
      });
      ctx.close().catch(() => undefined);
    }, 900);
  }, []);

  const start = useCallback(() => {
    const AC = window.AudioContext || (window as WebkitWindow).webkitAudioContext;
    if (!AC) return false;
    const ctx = new AC();
    const master = ctx.createGain();
    master.gain.value = 0;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 520;
    filter.connect(master);
    master.connect(ctx.destination);

    const make = (type: OscillatorType, freq: number, level: number, detune = 0) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      osc.detune.value = detune;
      g.gain.value = level;
      osc.connect(g);
      g.connect(filter);
      osc.start();
      return osc;
    };

    const oscs = [
      make("sine", 55, 0.6),
      make("sine", 82.41, 0.35, 6),
      make("triangle", 110, 0.18, -5),
    ];

    // slow breathing movement on the filter
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.12;
    lfoGain.gain.value = 140;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();
    oscs.push(lfo);

    master.gain.setTargetAtTime(0.09, ctx.currentTime, 0.8);
    ctxRef.current = ctx;
    gainRef.current = master;
    oscRef.current = oscs;
    return true;
  }, []);

  const toggle = useCallback(() => {
    if (on) {
      stop();
      setOn(false);
    } else {
      setOn(start());
    }
  }, [on, start, stop]);

  useEffect(() => stop, [stop]);

  return { on, toggle };
}
