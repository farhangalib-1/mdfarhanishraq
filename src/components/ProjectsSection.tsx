"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Mail,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "Web App",
  "Community",
  "Frontend",
];

function ProjectPreviewMedia({
  project,
  priority = false,
  expanded = false,
}: {
  project: ProjectItem;
  priority?: boolean;
  expanded?: boolean;
}) {
  if (project.isPortrait) {
    return (
      <div
        className={`relative flex w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0e1530] via-[#131b3d] to-[#090d1f] ${
          expanded ? "h-[360px] sm:h-[420px]" : "aspect-[16/10]"
        }`}
      >
        <div
          aria-hidden="true"
          className="absolute h-44 w-44 rounded-full blur-3xl opacity-35"
          style={{ backgroundColor: project.accent }}
        />
        <div
          className={`relative overflow-hidden rounded-[1.5rem] border-[4px] border-slate-700/90 bg-white shadow-[0_22px_50px_-12px_rgba(0,0,0,0.85)] transition-transform duration-500 ${
            expanded
              ? "h-[310px] w-[178px] sm:h-[360px] sm:w-[208px]"
              : "h-[88%] w-[36%] min-w-[116px] group-hover:-translate-y-1 group-hover:scale-[1.03]"
          }`}
        >
          {/* Phone notch */}
          <div className="absolute top-1.5 left-1/2 z-10 h-1.5 w-10 -translate-x-1/2 rounded-full bg-slate-900/25" />
          {expanded ? (
            <img
              src={project.image}
              alt={project.alt}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <Image
              src={project.image}
              alt={project.alt}
              fill
              priority={priority}
              sizes="180px"
              className="object-cover object-top"
            />
          )}
        </div>
        <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full border border-indigo-400/35 bg-slate-950/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-indigo-200 backdrop-blur-md">
          <Smartphone className="h-3 w-3" />
          Mobile UI
        </span>
      </div>
    );
  }

  if (expanded) {
    return (
      <div className="relative h-[220px] w-full overflow-hidden bg-[#0a1224] sm:h-[340px] md:h-[400px]">
        <img
          src={project.image}
          alt={project.alt}
          className="h-full w-full object-cover object-top"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#081022]/65 to-transparent"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a1224]">
      <Image
        src={project.image}
        alt={project.alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 95vw, (max-width: 1200px) 48vw, 380px"
        className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#081022]/65 to-transparent"
      />
    </div>
  );
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const dialogRef = useRef<HTMLDialogElement>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const openProjectModal = (project: ProjectItem) => {
    setSelectedProject(project);
  };

  // Open <dialog> AFTER React commits selectedProject into the DOM
  useEffect(() => {
    const dialog = dialogRef.current;
    if (selectedProject && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [selectedProject]);

  const closeProjectModal = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
  };

  // Native <dialog> light-dismiss fallback for browsers without closedby
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setSelectedProject(null);
    };
    dialog.addEventListener("close", handleClose);

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      let pressedOutside = false;
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e)) dialog.close();
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      return () => {
        dialog.removeEventListener("close", handleClose);
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
    };
  }, []);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
              <Layers className="h-3.5 w-3.5" />
              Selected Work
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Built to be{" "}
              <span className="bg-gradient-to-r from-sky-300 to-cyan-200 bg-clip-text text-transparent">
                experienced
              </span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              All 10 projects from my portfolio folder — spanning campus
              communities, startup platforms, social impact apps, bilingual
              edtech, and sleek UI experiences. Click any project to inspect it
              in detail.
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <span className="rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 tabular-nums text-sky-300">
              {String(filteredProjects.length).padStart(2, "0")} / 10
            </span>
            <span>Projects Shown</span>
          </div>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            const count =
              category === "All"
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`relative cursor-pointer rounded-xl px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 sm:text-sm ${
                  active
                    ? "text-slate-950"
                    : "border border-slate-800/90 bg-slate-900/50 text-slate-300 hover:border-slate-700 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-sky-400 shadow-[0_0_24px_-6px_rgba(56,189,248,0.85)]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  {category}
                  <span
                    className={`font-mono text-[11px] ${
                      active ? "text-slate-900/80" : "text-slate-500"
                    }`}
                  >
                    {count}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <motion.div
          layout
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.04, 0.28),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group glass-surface relative flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/45 hover:shadow-[0_24px_56px_-20px_rgba(14,165,233,0.3)]"
              >
                {/* Media Preview */}
                <button
                  type="button"
                  onClick={() => openProjectModal(project)}
                  aria-label={`Inspect ${project.title} project details`}
                  className="relative block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-400"
                >
                  <ProjectPreviewMedia project={project} priority={idx < 3} />

                  {/* Top-right category / featured pill */}
                  <div className="absolute top-3 right-3 flex items-center gap-1.5">
                    {project.featured && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-slate-950/80 px-2.5 py-0.5 font-mono text-[10px] font-medium text-amber-300 backdrop-blur-md">
                        <Sparkles className="h-2.5 w-2.5" />
                        Featured
                      </span>
                    )}
                    <span className="rounded-full border border-white/15 bg-slate-950/80 px-2.5 py-0.5 font-mono text-[10px] font-medium text-slate-200 backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>
                </button>

                {/* Content */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-bold tracking-tight text-white transition-colors group-hover:text-sky-200">
                        {project.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => openProjectModal(project)}
                      aria-label={`Open ${project.title} case study`}
                      className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/70 text-slate-300 transition-all group-hover:border-sky-400/60 group-hover:bg-sky-500/15 group-hover:text-sky-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>

                  <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-slate-400">
                    {project.summary}
                  </p>

                  {/* Tech badges & optional direct live link */}
                  <div className="mt-auto pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-800 bg-slate-900/80 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {project.liveUrl && (
                      <div className="mt-3.5 border-t border-slate-800/80 pt-3">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 transition-colors hover:text-sky-200"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Visit Live Website
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                {/* Bottom subtle accent line */}
                <span
                  aria-hidden="true"
                  className="h-[2px] w-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)`,
                  }}
                />
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Native <dialog> Case-Study Modal (modern-web-guidance) */}
      <dialog
        ref={dialogRef}
        aria-labelledby="project-modal-title"
        closedby="any"
        className="w-[min(92vw,920px)] rounded-3xl"
      >
        {selectedProject && (
          <div className="relative overflow-hidden rounded-3xl border border-slate-700/80 bg-[#080f20] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.95)]">
            {/* Close button */}
            <button
              type="button"
              onClick={closeProjectModal}
              autoFocus
              aria-label="Close project details"
              className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-600/80 bg-slate-950/85 text-slate-200 backdrop-blur-md transition-colors hover:border-sky-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            <div className="max-h-[88dvh] overflow-y-auto">
              {/* Hero Preview */}
              <ProjectPreviewMedia project={selectedProject} expanded />

              {/* Body */}
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span
                    className="rounded-full px-3 py-1 font-medium text-slate-950"
                    style={{ backgroundColor: selectedProject.accent }}
                  >
                    {selectedProject.category}
                  </span>
                  <span className="rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1 text-slate-300">
                    {selectedProject.role}
                  </span>
                </div>

                <h1
                  id="project-modal-title"
                  className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl"
                >
                  {selectedProject.title}
                </h1>
                <p className="mt-1.5 text-base font-medium text-sky-300">
                  {selectedProject.tagline}
                </p>

                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  {selectedProject.description}
                </p>

                {/* Highlights + Stack */}
                <div className="mt-7 grid gap-6 md:grid-cols-12">
                  <div className="rounded-2xl border border-slate-800/90 bg-slate-900/45 p-5 md:col-span-7">
                    <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
                      Key Highlights
                    </h2>
                    <ul className="mt-3.5 space-y-2.5">
                      {selectedProject.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-slate-800/90 bg-slate-900/45 p-5 md:col-span-5">
                    <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
                      Tech Stack & Tags
                    </h2>
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {selectedProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-sky-400/25 bg-sky-500/10 px-3 py-1.5 font-mono text-xs font-medium text-sky-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-800 pt-4">
                      {selectedProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-slate-800/80 px-2.5 py-1 text-[11px] text-slate-300"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Dedicated Project Links Section */}
                <div className="mt-6 rounded-2xl border border-slate-800/90 bg-[#070e1f]/80 p-4 sm:p-5">
                  <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
                    Project Links
                  </h2>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    {selectedProject.liveUrl ? (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Visit Live Website
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 rounded-xl border border-slate-700/70 bg-slate-900/60 px-4 py-2.5 text-xs font-medium text-slate-400 sm:text-sm">
                        <ExternalLink className="h-4 w-4 text-slate-500" />
                        Live Website Link Coming Soon
                      </span>
                    )}

                    {selectedProject.githubUrl ? (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-sky-400/60 hover:text-white"
                      >
                        <Github className="h-4 w-4" />
                        View Source Code
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 rounded-xl border border-slate-700/70 bg-slate-900/60 px-4 py-2.5 text-xs font-medium text-slate-400 sm:text-sm">
                        <Github className="h-4 w-4 text-slate-500" />
                        GitHub Repo Link Coming Soon
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/90 pt-5">
                  <a
                    href="#contact"
                    onClick={closeProjectModal}
                    className="inline-flex items-center gap-2 rounded-xl border border-sky-400/40 bg-sky-500/12 px-4 py-2.5 text-sm font-semibold text-sky-100 transition-colors hover:bg-sky-500/22"
                  >
                    <Mail className="h-4 w-4" />
                    Discuss or Request Demo
                  </a>

                  <button
                    type="button"
                    onClick={closeProjectModal}
                    className="cursor-pointer rounded-xl border border-slate-700/80 px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
