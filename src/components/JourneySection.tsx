"use client";

import { motion } from "framer-motion";
import {
  Award,
  Briefcase,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { EDUCATION, EXPERIENCES } from "@/data/portfolio";

export function JourneySection() {
  return (
    <section id="journey" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
            <Award className="h-3.5 w-3.5" />
            Academic & Leadership Path
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Journey &{" "}
            <span className="bg-gradient-to-r from-amber-200 via-sky-300 to-cyan-200 bg-clip-text text-transparent">
              experience
            </span>
          </h2>
        </motion.div>

        {/* Dual Column Timeline */}
        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          {/* Leadership & Experience */}
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/12 text-sky-300">
                <Briefcase className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Leadership & Campus Roles
                </h3>
                <p className="text-xs text-slate-400">
                  Student governance, outreach & event leadership
                </p>
              </div>
            </div>

            <div className="relative space-y-5 border-l border-slate-800 pl-6">
              {EXPERIENCES.map((exp, idx) => (
                <motion.div
                  key={exp.role}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="glass-surface relative rounded-2xl p-5 sm:p-6"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-[#050914] bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.8)]"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-sky-400/25 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-sky-300">
                      {exp.badge}
                    </span>
                    <span className="font-mono text-xs text-slate-400">
                      {exp.period}
                    </span>
                  </div>
                  <h4 className="mt-3 font-display text-lg font-bold text-white">
                    {exp.role}
                  </h4>
                  <p className="text-sm font-medium text-sky-200/90">
                    {exp.organization}
                  </p>
                  <ul className="mt-3.5 space-y-2">
                    {exp.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-300 sm:text-sm"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400/80" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-500/12 text-amber-300">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Education
                </h3>
                <p className="text-xs text-slate-400">
                  Consistent academic excellence from SSC to RUET
                </p>
              </div>
            </div>

            <div className="relative space-y-5 border-l border-slate-800 pl-6">
              {EDUCATION.map((edu, idx) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="glass-surface relative rounded-2xl p-5 sm:p-6"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-[#050914] ${
                      edu.current
                        ? "bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]"
                        : "bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.75)]"
                    }`}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                        edu.current
                          ? "border-emerald-400/30 bg-emerald-500/12 text-emerald-300"
                          : "border-amber-400/30 bg-amber-500/12 text-amber-300"
                      }`}
                    >
                      {edu.period}
                    </span>
                    <span className="font-mono text-xs font-semibold text-white">
                      {edu.score}
                    </span>
                  </div>
                  <h4 className="mt-3 font-display text-lg font-bold text-white">
                    {edu.institution}
                  </h4>
                  <p className="text-sm font-medium text-sky-300">
                    {edu.degree}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="h-3 w-3" />
                    {edu.location}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {edu.details}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
