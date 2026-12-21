"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface IntroCurtainProps {
  onComplete: () => void;
  replayKey?: number;
}

export function IntroCurtain({ onComplete }: IntroCurtainProps) {
  const prefersReducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "exit" | "done">("loading");

  useEffect(() => {
    if (prefersReducedMotion) {
      setProgress(100);
      const t = window.setTimeout(() => {
        setPhase("done");
        onComplete();
      }, 150);
      return () => window.clearTimeout(t);
    }

    const duration = 1750;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / duration, 1);
      // Smooth easeOutExpo curve
      const eased = ratio === 1 ? 1 : 1 - Math.pow(2, -10 * ratio);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setPhase("exit");
        window.setTimeout(() => {
          setPhase("done");
          onComplete();
        }, 720);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [onComplete, prefersReducedMotion]);

  const handleSkip = () => {
    setProgress(100);
    setPhase("exit");
    window.setTimeout(() => {
      setPhase("done");
      onComplete();
    }, 320);
  };

  if (phase === "done") return null;

  return (
    <AnimatePresence>
      <motion.div
        key="intro-curtain"
        role="status"
        aria-live="polite"
        aria-label="Loading portfolio"
        initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
        animate={
          phase === "exit"
            ? { clipPath: "inset(0% 0% 100% 0%)" }
            : { clipPath: "inset(0% 0% 0% 0%)" }
        }
        transition={{
          duration: 0.72,
          ease: [0.76, 0, 0.24, 1],
        }}
        className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-[#040812] px-6 py-8 sm:px-10 sm:py-10"
      >
        {/* Subtle grid & radial ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60"
        />
        <motion.div
          aria-hidden="true"
          initial={{ scale: 0.8, opacity: 0.2 }}
          animate={{ scale: 1.15, opacity: 0.55 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/20 blur-[110px]"
        />

        {/* Top bar */}
        <div className="relative z-10 flex items-center justify-between text-xs font-mono uppercase tracking-[0.22em] text-slate-400">
          <motion.span
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="flex items-center gap-2"
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-sky-400" />
            Portfolio · 2026
          </motion.span>
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.25 }}
            onClick={handleSkip}
            className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/70 px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-slate-300 transition-colors hover:border-sky-400/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            Skip
            <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
          </motion.button>
        </div>

        {/* Center Monogram & Name Reveal */}
        <div className="relative z-10 mx-auto flex flex-col items-center text-center">
          <div className="relative mb-7 flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
            <svg
              viewBox="0 0 120 120"
              className="h-full w-full"
              aria-hidden="true"
            >
              {/* Subtle outer frame */}
              <motion.rect
                x="8"
                y="8"
                width="104"
                height="104"
                rx="28"
                fill="rgba(12, 22, 45, 0.72)"
                stroke="rgba(56, 189, 248, 0.3)"
                strokeWidth="1.2"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              />
              {/* Animated trace arc */}
              <motion.rect
                x="8"
                y="8"
                width="104"
                height="104"
                rx="28"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.45, ease: [0.65, 0, 0.35, 1] }}
              />
              {/* FI Monogram letters */}
              <motion.path
                d="M36 82V38H64M36 59H58"
                fill="none"
                stroke="#F8FAFC"
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.path
                d="M78 38V82M71 38H85M71 82H85"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>
          </div>

          <div className="overflow-hidden">
            <motion.p
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
            >
              {PROFILE.fullName.toUpperCase()}
            </motion.p>
          </div>

          <div className="mt-3 overflow-hidden">
            <motion.p
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono text-xs uppercase tracking-[0.26em] text-sky-300/90 sm:text-sm"
            >
              ECE @ RUET · Builder · FDE Enthusiast
            </motion.p>
          </div>
        </div>

        {/* Bottom Progress Rail & Numeric Counter */}
        <div className="relative z-10 mx-auto w-full max-w-5xl">
          <div className="mb-3 flex items-end justify-between font-mono">
            <span className="text-[11px] uppercase tracking-[0.2em] text-slate-400">
              Initializing Experience
            </span>
            <span className="text-3xl font-semibold tabular-nums text-white sm:text-4xl">
              {String(progress).padStart(2, "0")}
              <span className="ml-0.5 text-lg text-sky-400">%</span>
            </span>
          </div>
          <div className="h-[2px] w-full overflow-hidden rounded-full bg-slate-800/90">
            <div
              className="h-full origin-left bg-gradient-to-r from-sky-500 via-sky-300 to-amber-300 transition-[width] duration-75 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
