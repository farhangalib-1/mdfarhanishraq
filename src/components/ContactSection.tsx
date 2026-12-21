"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface ContactSectionProps {
  onOpenResume: () => void;
}

export function ContactSection({ onOpenResume }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sentNotice, setSentNotice] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Hi Farhan,\n\n${message.trim()}\n\nBest,\n${name.trim()}${
        email.trim() ? `\nReply-to: ${email.trim()}` : ""
      }`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
    window.setTimeout(() => setSentNotice(false), 5000);
  };

  return (
    <>
      <section
        id="contact"
        className="relative overflow-hidden border-t border-slate-800/80 bg-[#060c1b] py-20 sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-sky-500/12 blur-[130px]"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5"
            >
              <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
                <Mail className="h-3.5 w-3.5" />
                Get In Touch
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Let&apos;s build something{" "}
                <span className="bg-gradient-to-r from-sky-300 to-cyan-200 bg-clip-text text-transparent">
                  meaningful
                </span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                Whether you&apos;re looking for a motivated web developer, a
                collaborator for a startup or campus initiative, or just want to
                connect — my inbox is always open.
              </p>

              {/* Contact Cards */}
              <div className="mt-8 space-y-3">
                <div className="glass-surface flex items-center justify-between gap-3 rounded-2xl p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-300">
                      <Mail className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        Email
                      </p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="block truncate text-sm font-medium text-white transition-colors hover:text-sky-300"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/90 px-3 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/60 hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-surface group flex items-center justify-between gap-3 rounded-2xl p-4 transition-colors hover:border-sky-400/45"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300">
                      <Linkedin className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        LinkedIn
                      </p>
                      <p className="truncate text-sm font-medium text-white group-hover:text-sky-300">
                        {PROFILE.linkedinLabel}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300" />
                </a>

                <a
                  href={PROFILE.phoneHref}
                  className="glass-surface group flex items-center justify-between gap-3 rounded-2xl p-4 transition-colors hover:border-sky-400/45"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
                      <Phone className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        Phone
                      </p>
                      <p className="text-sm font-medium text-white group-hover:text-sky-300">
                        {PROFILE.phone}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5" />
                    Rajshahi
                  </span>
                </a>
              </div>
            </motion.div>

            {/* Right Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="lg:col-span-7"
            >
              <form
                onSubmit={handleSubmit}
                className="glass-surface rounded-3xl p-6 sm:p-8"
              >
                <div className="mb-6 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      Send a Quick Message
                    </h3>
                    <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                      Opens your email client pre-filled and ready to send.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="hidden cursor-pointer items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/75 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/60 hover:text-white sm:inline-flex"
                  >
                    <FileText className="h-3.5 w-3.5 text-sky-300" />
                    Resume
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-300">
                      Your Name
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Tanvir Ahmed"
                      className="w-full rounded-xl border border-slate-700/80 bg-[#050a18] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/25"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-300">
                      Email Address
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-700/80 bg-[#050a18] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/25"
                    />
                  </label>
                </div>

                <label className="mt-4 block">
                  <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-300">
                    Message
                  </span>
                  <textarea
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your project, role, or idea..."
                    className="w-full resize-y rounded-xl border border-slate-700/80 bg-[#050a18] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/25"
                  />
                </label>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_28px_-8px_rgba(56,189,248,0.85)] transition-all hover:bg-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                  >
                    <Send className="h-4 w-4" />
                    Draft Email Message
                  </button>

                  {sentNotice && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
                      <Check className="h-4 w-4" />
                      Opening your email app…
                    </span>
                  )}
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-[#040812] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2.5 text-xs text-slate-400 sm:text-sm">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-sky-400/30 bg-sky-500/12 font-display text-xs font-bold text-sky-300">
              {PROFILE.monogram}
            </span>
            <span>
              © {new Date().getFullYear()} {PROFILE.fullName}. Crafted with
              Next.js &amp; Tailwind CSS.
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-400">
            <a href="#projects" className="transition-colors hover:text-white">
              Projects
            </a>
            <a href="#stack" className="transition-colors hover:text-white">
              Stack
            </a>
            <a href="#journey" className="transition-colors hover:text-white">
              Journey
            </a>
            <a
              href="#top"
              aria-label="Back to top"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors hover:border-sky-400/60 hover:text-white"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
