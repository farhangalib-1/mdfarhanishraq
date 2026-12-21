"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { MARQUEE_ITEMS } from "@/data/portfolio";

export function TechMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div
      aria-label="Core technologies and skills marquee"
      className="relative overflow-hidden border-y border-slate-800/80 bg-[#070d1b]/80 py-3.5"
    >
      <div className="flex items-center">
        <div
          className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
        >
          <div className="marquee-track items-center gap-8" data-paused={paused}>
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="flex items-center gap-8 font-mono text-xs font-medium tracking-[0.22em] text-slate-400 whitespace-nowrap sm:text-[13px]"
              >
                <span className="transition-colors hover:text-sky-300">
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-sky-400/60"
                />
              </span>
            ))}
          </div>
        </div>

        {/* Visible Pause/Play control for WCAG 2.2.2 accessibility */}
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Resume scrolling banner" : "Pause scrolling banner"}
          title={paused ? "Resume" : "Pause"}
          className="mr-3 ml-2 inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-700/70 bg-slate-900/90 text-slate-300 transition-colors hover:border-sky-400/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 sm:mr-5"
        >
          {paused ? (
            <Play className="h-3 w-3 fill-current" />
          ) : (
            <Pause className="h-3 w-3" />
          )}
        </button>
      </div>
    </div>
  );
}
