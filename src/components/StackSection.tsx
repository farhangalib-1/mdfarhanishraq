"use client";

import { motion } from "framer-motion";
import { Cpu } from "lucide-react";
import { STACK_CATEGORIES } from "@/data/portfolio";

export function StackSection() {
  return (
    <section
      id="stack"
      className="relative border-y border-slate-800/70 bg-[#070d1b]/55 py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-pattern opacity-35 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,#000_25%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
              <Cpu className="h-3.5 w-3.5" />
              Technical Arsenal
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Skills &{" "}
              <span className="bg-gradient-to-r from-sky-300 via-teal-200 to-emerald-300 bg-clip-text text-transparent">
                tech stack
              </span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Every language, framework, database, and design tool I use and
              actively sharpen to ship reliable digital products.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-sky-500/10 px-3 py-1 text-sky-300">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              Core
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Expanding
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/25 bg-amber-500/10 px-3 py-1 text-amber-300">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              Tooling
            </span>
          </div>
        </motion.div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {STACK_CATEGORIES.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: catIdx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass-surface relative overflow-hidden rounded-3xl p-6 sm:p-7"
            >
              {/* Top subtle color edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                style={{
                  background: `linear-gradient(90deg, transparent, ${category.accent}90, transparent)`,
                }}
              />

              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                    {category.subtitle}
                  </p>
                </div>
                <span className="rounded-lg border border-slate-800 bg-slate-900/90 px-2.5 py-1 font-mono text-xs text-slate-400">
                  {String(category.items.length).padStart(2, "0")}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-800/85 bg-[#060c1b]/80 px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-600/90 hover:bg-[#0c162d]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border transition-colors ${
                          item.logoBgLight
                            ? "border-slate-300/60 bg-slate-100 p-1.5 shadow-sm"
                            : "border-slate-800 bg-slate-900/90 p-1.5 group-hover:border-slate-700"
                        }`}
                      >
                        {item.logo ? (
                          <img
                            src={item.logo}
                            alt={`${item.name} logo`}
                            loading="lazy"
                            className="h-full w-full object-contain"
                          />
                        ) : (
                          <span
                            aria-hidden="true"
                            className="h-2.5 w-2.5 rounded-full shadow-[0_0_10px_currentColor]"
                            style={{
                              backgroundColor: item.color,
                              color: item.color,
                            }}
                          />
                        )}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-100 group-hover:text-white">
                          {item.name}
                        </p>
                        <p className="truncate text-[11px] text-slate-400">
                          {item.note}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
