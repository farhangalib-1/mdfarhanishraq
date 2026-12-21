"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  FileText,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface HeroProps {
  introDone: boolean;
  onOpenResume: () => void;
}

export function Hero({ introDone, onOpenResume }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.headlineRoles.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  const reveal = introDone
    ? { opacity: 1, y: 0 }
    : { opacity: 0, y: 26 };

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:min-h-[94dvh] lg:pt-36 lg:pb-20"
    >
      {/* Atmospheric background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_35%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-sky-500/14 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 right-0 h-[440px] w-[440px] rounded-full bg-indigo-500/12 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Intro */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-200"
            >
              <span className="relative flex h-2 w-2">
                <span className="status-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to Collaborations & Opportunities
              <span className="hidden text-emerald-300/60 sm:inline">·</span>
              <span className="hidden items-center gap-1 text-slate-300 sm:inline-flex">
                <MapPin className="h-3 w-3 text-emerald-300" />
                {PROFILE.location}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={reveal}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="mb-2 font-mono text-xs uppercase tracking-[0.24em] text-sky-300/90 sm:text-sm">
                Hello, I&apos;m
              </p>
              <h1 className="font-display text-4xl font-bold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]">
                Md. Farhan{" "}
                <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-indigo-300 bg-clip-text text-transparent">
                  Ishraq
                </span>
              </h1>
            </motion.div>

            {/* Rotating role line */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={reveal}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 flex min-h-9 items-center overflow-hidden sm:min-h-10"
            >
              <span className="mr-3 shrink-0 font-mono text-sm text-sky-400">~/</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={PROFILE.headlineRoles[roleIndex]}
                  initial={{ y: 18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -18, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-base font-medium leading-snug text-slate-200 sm:text-2xl"
                >
                  {PROFILE.headlineRoles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={reveal}
              transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-slate-300/95 sm:text-lg"
            >
              Electrical &amp; Computer Engineering undergraduate at{" "}
              <strong className="font-semibold text-white">RUET</strong>{" "}
              crafting fast, modern web experiences with{" "}
              <span className="text-sky-300">Next.js</span>,{" "}
              <span className="text-sky-300">React</span>, and the{" "}
              <span className="text-sky-300">MERN stack</span>, with a growing passion for <span className="text-sky-300"> Full-Stack Engineering (FDE) </span> and end-to-end product development.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={reveal}
              transition={{ duration: 0.65, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_32px_-8px_rgba(56,189,248,0.8)] transition-all hover:bg-sky-300 hover:shadow-[0_0_38px_-6px_rgba(56,189,248,0.95)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050914]"
              >
                Explore 10 Projects
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="group inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-700/90 bg-slate-900/75 px-5 py-3 text-sm font-semibold text-slate-100 transition-all hover:border-sky-400/60 hover:bg-slate-800/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <FileText className="h-4 w-4 text-sky-300" />
                View Modern Resume
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-xl px-4 py-3 text-sm font-medium text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                Get in touch
                <ArrowUpRight className="h-4 w-4 text-sky-400" />
              </a>
            </motion.div>

            {/* Quick contact bar */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={reveal}
              transition={{ duration: 0.65, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-slate-800/80 pt-6 text-xs text-slate-400 sm:text-sm"
            >
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-sky-300"
              >
                <Mail className="h-4 w-4 text-sky-400" />
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-sky-300"
              >
                <Linkedin className="h-4 w-4 text-sky-400" />
                LinkedIn
              </a>
              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-2 transition-colors hover:text-sky-300"
              >
                <Phone className="h-4 w-4 text-sky-400" />
                {PROFILE.phone}
              </a>
            </motion.div>
          </div>

          {/* Right Column: Editorial Framed Portrait */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={
                introDone
                  ? { opacity: 1, scale: 1, y: 0 }
                  : { opacity: 0, scale: 0.94, y: 24 }
              }
              transition={{ duration: 0.78, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="relative mx-auto max-w-[390px] lg:max-w-none"
            >
              {/* Subtle glowing halo behind frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-sky-500/20 via-transparent to-amber-400/15 blur-2xl"
              />

              {/* Outer architectural card */}
              <div className="relative overflow-hidden rounded-[1.75rem] border border-slate-700/70 bg-gradient-to-b from-slate-800/40 to-slate-950/90 p-2.5 shadow-2xl">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.25rem] bg-[#081022]">
                  <Image
                    src={PROFILE.portrait}
                    alt="Portrait of Md. Farhan Ishraq (Galib)"
                    fill
                    priority
                    sizes="(max-width: 1024px) 92vw, 420px"
                    className="object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                  {/* Soft bottom gradient for clean badge legibility */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050914]/90 via-[#050914]/35 to-transparent"
                  />

                  {/* Bottom inside card caption */}
                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-sky-300">
                        Known as {PROFILE.handle}
                      </p>
                      <p className="font-display text-base font-semibold text-white">
                        {PROFILE.shortName}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Top-Left Chip (no GPA on portrait) */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={introDone ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
                transition={{ duration: 0.6, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="glass-surface absolute -left-3 top-6 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-xl sm:flex lg:-left-7"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/18 text-sky-300">
                  <GraduationCap className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    RUET · ECE
                  </p>
                  <p className="font-display text-sm font-bold text-white">
                    Engineering Student
                  </p>
                </div>
              </motion.div>

              {/* Floating Bottom-Right Metric Chip */}
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={introDone ? { opacity: 1, x: 0 } : { opacity: 0, x: 16 }}
                transition={{ duration: 0.6, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="glass-surface absolute -right-2 -bottom-4 hidden items-center gap-3 rounded-2xl px-4 py-2.5 shadow-xl sm:flex lg:-right-5"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Shipped Web Apps
                  </p>
                  <p className="font-display text-sm font-bold text-white">
                    10+ Portfolio Projects
                  </p>
                </div>
                <span className="h-7 w-[1px] bg-slate-700/80" />
                <span className="font-mono text-lg font-bold text-sky-300">
                  10
                </span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
