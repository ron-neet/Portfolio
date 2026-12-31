"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { TechIcon } from "@/components/ui/tech-icon";
import { skillGroups } from "@/data/site";

export function Skills() {
  const [focus, setFocus] = useState<string>("all");
  const reduce = useReducedMotion();

  return (
    <section id="skills" className="section-shell bg-[var(--bg-2)]">
      <div className="section-inner">
        <SectionHeader
          index="03"
          eyebrow="Technical Skills"
          title={
            <>
              <span className="block">Tools &amp;</span>
              <span className="block muted-word">
                expertise<span className="text-[var(--accent)]">.</span>
              </span>
            </>
          }
          description={
            <p>
              A practical stack shaped by real product work — from backend APIs and databases to
              deployment pipelines and infrastructure. No proficiency ratings are implied.
            </p>
          }
        />

        <Reveal delay={0.14}>
          <div className="mt-12 flex flex-wrap items-center gap-2 border-y border-white/10 py-4">
            <span className="mr-3 font-mono text-[10px] tracking-[0.16em] text-[var(--dim)] uppercase">
              Filter
            </span>
            <button
              type="button"
              onClick={() => setFocus("all")}
              aria-pressed={focus === "all"}
              className={`border px-3 py-2 font-mono text-[10px] tracking-[0.12em] uppercase transition-colors ${
                focus === "all"
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[#080A0C]"
                  : "border-white/10 text-[var(--muted)] hover:border-[var(--accent)]/40 hover:text-[var(--text)]"
              }`}
            >
              All
            </button>
            {skillGroups.map((group) => (
              <button
                key={group.id}
                type="button"
                onClick={() => setFocus(group.id)}
                aria-pressed={focus === group.id}
                className={`border px-3 py-2 font-mono text-[10px] tracking-[0.12em] uppercase transition-colors ${
                  focus === group.id
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[#080A0C]"
                    : "border-white/10 text-[var(--muted)] hover:border-[var(--accent)]/40 hover:text-[var(--text)]"
                }`}
              >
                {group.code}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid gap-px border border-white/10 bg-white/10 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, i) => {
            const dimmed = focus !== "all" && focus !== group.id;
            return (
              <Reveal key={group.id} delay={i * 0.04}>
                <motion.div
                  animate={{ opacity: dimmed ? 0.35 : 1 }}
                  transition={{ duration: reduce ? 0 : 0.25 }}
                  className={`group relative flex h-full flex-col bg-[var(--bg-2)] p-6 transition-colors duration-300 hover:bg-[var(--surface)] sm:p-8 ${
                    focus === group.id ? "bg-[var(--surface)]" : ""
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-[var(--accent)]">
                      {group.code}
                    </span>
                    <span className="font-mono text-[10px] text-[var(--dim)]">
                      0{i + 1} / {String(group.skills.length).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-[22px] font-600 tracking-[-0.025em] text-[var(--text)] sm:text-[25px]">
                    {group.title}
                  </h3>
                  {group.source && (
                    <p className="mt-1.5 font-mono text-[10px] tracking-[0.08em] text-[var(--dim)]">
                      {group.source}
                    </p>
                  )}
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li key={skill}>
                        <span className="tag-dark inline-flex items-center gap-2">
                          <TechIcon name={skill} className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                          <span>{skill}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
