"use client";

import { useEffect, useState } from "react";
import { FileText, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { href: "#projects", label: "Projects" },
  { href: "#stack", label: "Stack" },
  { href: "#journey", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

interface NavbarProps {
  onOpenResume: () => void;
}

export function Navbar({ onOpenResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [supportsScrollTimeline, setSupportsScrollTimeline] = useState(true);

  useEffect(() => {
    const supported =
      typeof CSS !== "undefined" &&
      CSS.supports("(animation-timeline: scroll()) and (animation-range: 0% 100%)");
    setSupportsScrollTimeline(supported);

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (!supported) {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(docHeight > 0 ? Math.min(1, y / docHeight) : 0);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Hairline scroll progress rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-[2px] w-full bg-transparent"
      >
        <div
          className={`h-full bg-gradient-to-r from-sky-500 via-cyan-300 to-amber-300 ${
            supportsScrollTimeline ? "scroll-progress-bar" : "origin-left"
          }`}
          style={
            !supportsScrollTimeline
              ? { transform: `scaleX(${scrollProgress})` }
              : undefined
          }
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 pt-3 sm:px-6">
        <nav
          aria-label="Primary navigation"
          className={`flex items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-300 sm:px-5 ${
            scrolled
              ? "border-slate-700/70 bg-[#070d1d]/88 shadow-[0_12px_40px_-14px_rgba(2,6,23,0.9)] backdrop-blur-xl"
              : "border-slate-800/60 bg-[#060b18]/65 backdrop-blur-md"
          }`}
        >
          {/* Brand */}
          <a
            href="#top"
            className="group flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-400/35 bg-sky-500/12 font-display text-sm font-bold tracking-tight text-sky-300 transition-colors group-hover:border-sky-300/70 group-hover:bg-sky-500/20">
              {PROFILE.monogram}
            </span>
            <span className="font-display text-sm font-semibold tracking-tight text-white sm:text-base">
              {PROFILE.shortName}
              <span className="text-sky-400">.</span>
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3.5 py-1.5 text-sm font-medium text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenResume}
              className="hidden cursor-pointer items-center gap-1.5 rounded-xl border border-sky-400/40 bg-sky-500/15 px-3.5 py-2 text-xs font-semibold text-sky-100 transition-all hover:border-sky-300/80 hover:bg-sky-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 sm:inline-flex"
            >
              <FileText className="h-3.5 w-3.5" />
              Resume
            </button>
            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/70 text-slate-200 transition-colors hover:border-sky-400/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="mt-2 overflow-hidden rounded-2xl border border-slate-700/70 bg-[#070e1f]/96 p-3 shadow-2xl backdrop-blur-xl md:hidden"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.07] hover:text-white"
                  >
                    {item.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="mt-1 inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-sky-400/40 bg-sky-500/18 px-4 py-2.5 text-sm font-semibold text-sky-100 transition-colors hover:bg-sky-500/28"
                >
                  <FileText className="h-4 w-4" />
                  View Full Resume
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
