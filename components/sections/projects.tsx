"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { ProjectDetails, ProjectImage } from "@/components/ui/project-parts";
import { projects } from "@/data/site";

const featuredIndices = [0, 1, 6];
const featured = featuredIndices.map((i) => ({ project: projects[i], index: i }));
const rest = projects
  .map((project, index) => ({ project, index }))
  .filter(({ index }) => !featuredIndices.includes(index));

const stackCounts = new Map<string, number>();
projects.forEach((project) =>
  project.technologies.forEach((tech) => stackCounts.set(tech, (stackCounts.get(tech) ?? 0) + 1))
);
const stacks = [...stackCounts.entries()]
  .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  .map(([tech]) => tech)
  .slice(0, 12);

function openProjectEvent(index: number) {
  window.dispatchEvent(new CustomEvent("open-project", { detail: index }));
}

export function Projects() {
  return (
    <section id="projects" className="section-shell bg-[var(--bg-2)]">
      <div className="section-inner">
        <SectionHeader
          index="05"
          eyebrow="Featured Projects"
          title={
            <>
              <span className="block">Work that</span>
              <span className="block muted-word">
                ships<span className="text-[var(--accent)]">.</span>
              </span>
            </>
          }
          description={
            <p>
              A selection of backend and full-stack systems built with practical architecture,
              security, and performance in mind.
            </p>
          }
        />

        <div className="mt-16 space-y-24 lg:space-y-32">
          {featured.map(({ project, index }, i) => (
            <Reveal key={project.name} delay={i * 0.04}>
              <article className="group border-t border-white/10 pt-10">
                {i < 2 ? (
                  <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
                    {i === 0 ? (
                      <>
                        <div className="lg:col-span-6">
                          <ProjectDetails
                            project={project}
                            index={index}
                            onOpen={() => openProjectEvent(index)}
                          />
                        </div>
                        <div className="lg:col-span-6 lg:sticky lg:top-28">
                          <ProjectImage
                            project={project}
                            index={index}
                            aspect="aspect-[4/3.4]"
                            onOpen={() => openProjectEvent(index)}
                          />
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="order-2 lg:order-1 lg:col-span-6 lg:sticky lg:top-28">
                          <ProjectImage
                            project={project}
                            index={index}
                            aspect="aspect-[4/3.4]"
                            onOpen={() => openProjectEvent(index)}
                          />
                        </div>
                        <div className="order-1 lg:order-2 lg:col-span-6">
                          <ProjectDetails
                            project={project}
                            index={index}
                            onOpen={() => openProjectEvent(index)}
                          />
                        </div>
                      </>
                    )}
                  </div>
                ) : (
                  <div>
                    <ProjectImage
                      project={project}
                      index={index}
                      aspect="aspect-[16/8] sm:aspect-[21/8]"
                      onOpen={() => openProjectEvent(index)}
                    />
                    <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-14">
                      <div className="lg:col-span-5">
                        <p className="font-mono text-[10px] tracking-[0.18em] text-[var(--accent)] uppercase">
                          {project.context}
                        </p>
                        <h3 className="mt-5 font-display text-[clamp(2rem,3.8vw,3.6rem)] font-600 leading-[1.04] tracking-[-0.035em] text-[var(--text)]">
                          {project.name}
                        </h3>
                        <p className="mt-5 text-[16px] leading-8 text-[var(--muted)] sm:text-[18px]">
                          {project.description}
                        </p>
                        <button
                          type="button"
                          onClick={() => openProjectEvent(index)}
                          data-cursor="hover"
                          className="mt-7 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[var(--accent)] uppercase transition-colors hover:text-[var(--accent-cyan)]"
                        >
                          View case details ↗
                        </button>
                      </div>
                      <div className="lg:col-span-7">
                        <ProjectDetails
                          project={project}
                          index={index}
                          hideHeader
                          hideDescription
                        />
                      </div>
                    </div>
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
            <p className="font-mono text-[11px] tracking-[0.14em] text-[var(--dim)] uppercase">
              More systems in the archive
            </p>
            <a href="#all-projects" className="hover-link" data-cursor="hover">
              View all projects
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function AllProjects() {
  const [activeStack, setActiveStack] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onOpen = (event: Event) => {
      const index = (event as CustomEvent<number>).detail;
      if (Number.isInteger(index) && index >= 0 && index < projects.length) {
        setActiveIndex(index);
      }
    };
    window.addEventListener("open-project", onOpen);
    return () => window.removeEventListener("open-project", onOpen);
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    document.body.style.overflow = "hidden";
    const frame = requestAnimationFrame(() => closeRef.current?.focus());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIndex]);

  const activeProject = activeIndex === null ? null : projects[activeIndex];
  const matchingCount = useMemo(
    () =>
      activeStack
        ? projects.filter((project) => project.technologies.includes(activeStack)).length
        : projects.length,
    [activeStack]
  );

  return (
    <section id="all-projects" className="section-shell bg-[var(--bg)]">
      <div className="section-inner">
        <SectionHeader
          index="06"
          eyebrow="All Projects"
          title={
            <>
              <span className="block">Complete</span>
              <span className="block muted-word">
                project index<span className="text-[var(--accent)]">.</span>
              </span>
            </>
          }
          description={
            <p>
              Every project built across backend APIs, full-stack platforms, authentication flows,
              and financial systems.
            </p>
          }
        />

        <div className="mt-12 flex flex-wrap items-center gap-2 border-y border-white/10 py-5">
          <span className="mr-2 font-mono text-[10px] tracking-[0.16em] text-[var(--dim)] uppercase">
            Stack filter
          </span>
          <button
            type="button"
            onClick={() => setActiveStack(null)}
            aria-pressed={activeStack === null}
            data-cursor="hover"
            className={`border px-3 py-1.5 font-mono text-[10px] tracking-[0.1em] uppercase transition-colors ${
              activeStack === null
                ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]"
                : "border-white/12 text-[var(--muted)] hover:border-[var(--accent)]/40 hover:text-[var(--accent)]"
            }`}
          >
            All
          </button>
          {stacks.map((tech) => {
            const isActive = activeStack === tech;
            return (
              <button
                key={tech}
                type="button"
                onClick={() => setActiveStack(isActive ? null : tech)}
                aria-pressed={isActive}
                data-cursor="hover"
                className={`border px-3 py-1.5 font-mono text-[10px] tracking-[0.1em] uppercase transition-colors ${
                  isActive
                    ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]"
                    : "border-white/12 text-[var(--muted)] hover:border-[var(--accent)]/40 hover:text-[var(--accent)]"
                }`}
              >
                {tech}
              </button>
            );
          })}
          {activeStack && (
            <span className="ml-auto font-mono text-[10px] tracking-[0.12em] text-[var(--accent-cyan)] uppercase">
              {matchingCount} match{matchingCount === 1 ? "" : "es"} · {activeStack}
            </span>
          )}
        </div>

        <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-x-14 lg:gap-y-20">
          {rest.map(({ project, index }, i) => {
            const dimmed = Boolean(activeStack && !project.technologies.includes(activeStack));
            return (
              <Reveal key={project.name} delay={i * 0.05}>
                <article
                  className={`group flex h-full flex-col transition-all duration-300 ${
                    dimmed ? "opacity-25 saturate-0 hover:opacity-60 hover:saturate-100" : "opacity-100"
                  }`}
                >
                  <ProjectImage
                    project={project}
                    index={index}
                    aspect="aspect-[16/10]"
                    onOpen={() => openProjectEvent(index)}
                  />
                  <div className="mt-7 flex-1">
                    <ProjectDetails
                      project={project}
                      index={index}
                      titleClass="text-[clamp(1.7rem,2.8vw,2.6rem)]"
                      onOpen={() => openProjectEvent(index)}
                    />
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
            <p className="text-[15px] text-[var(--muted)]">
              Interested in the architecture or source of a specific project?
            </p>
            <a href="#contact" className="hover-link" data-cursor="hover">
              Start a conversation
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </Reveal>
      </div>

      <AnimatePresence>
        {activeProject && activeIndex !== null && (
          <motion.div
            className="fixed inset-0 z-[75] flex items-center justify-center p-4 sm:p-8"
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <button
              type="button"
              aria-label="Close case details"
              onClick={() => setActiveIndex(null)}
              className="absolute inset-0 bg-[#080A0C]/85 backdrop-blur-md"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${activeProject.name} case details`}
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-h-[90vh] w-full max-w-[980px] overflow-y-auto border border-white/15 bg-[#101418] shadow-[0_30px_100px_rgba(0,0,0,0.7)]"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#101418]/95 px-5 py-3.5 backdrop-blur-md sm:px-8">
                <p className="font-mono text-[10px] tracking-[0.16em] text-[var(--accent)] uppercase">
                  Case {String(activeIndex + 1).padStart(2, "0")} / {activeProject.context}
                </p>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close case details"
                  data-cursor="hover"
                  className="flex h-8 w-8 items-center justify-center border border-white/15 text-[var(--dim)] transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--accent)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="p-5 sm:p-8">
                <ProjectImage
                  project={activeProject}
                  index={activeIndex}
                  aspect="aspect-[16/9]"
                />
                <div className="mt-8">
                  <ProjectDetails
                    project={activeProject}
                    index={activeIndex}
                    titleClass="text-[clamp(1.8rem,3.4vw,3rem)]"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
