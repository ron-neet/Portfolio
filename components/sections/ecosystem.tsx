import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { TechIcon } from "@/components/ui/tech-icon";
import { ecosystemGroups } from "@/data/site";

export function TechnologyEcosystem() {
  return (
    <section id="ecosystem" className="section-shell bg-[var(--bg)]">
      <div className="section-inner">
        <SectionHeader
          index="04"
          eyebrow="Technology Ecosystem"
          title={
            <>
              <span className="block">The stack</span>
              <span className="block muted-word">
                behind the work<span className="text-[var(--accent)]">.</span>
              </span>
            </>
          }
          description={
            <p>
              An honest map of technologies across professional work, stated skills, and foundational
              certification. Hover any tile to inspect.
            </p>
          }
        />

        <div className="mt-14 space-y-12">
          {ecosystemGroups.map((group, gi) => (
            <Reveal key={group.id} delay={gi * 0.06}>
              <div className="border-t border-white/10 pt-7">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
                  <div className="flex items-center gap-3">
                    <span className="h-2 w-2 rotate-45 bg-[var(--accent)]" aria-hidden="true" />
                    <h3 className="font-display text-[21px] font-600 tracking-[-0.02em] text-[var(--text)] sm:text-[24px]">
                      {group.title}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-[var(--dim)] uppercase">
                    {group.technologies.length} technologies
                  </span>
                </div>
                <p className="mt-3 max-w-[820px] text-[14px] leading-7 text-[var(--muted)]">
                  {group.note}
                </p>

                <ul className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                  {group.technologies.map((tech) => (
                    <li key={tech}>
                      <div className="group flex h-full items-center gap-3 border border-white/10 bg-[var(--surface)]/50 px-3.5 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]/40 hover:bg-[var(--surface)]">
                        <span className="flex h-8 w-8 flex-none items-center justify-center border border-white/10 bg-[var(--bg-2)] text-[var(--accent-cyan)] transition-colors group-hover:border-[var(--accent)]/30 group-hover:text-[var(--accent)]">
                          <TechIcon name={tech} className="h-4 w-4" />
                        </span>
                        <span className="min-w-0 text-[12px] leading-4 font-medium text-[var(--muted)] transition-colors group-hover:text-[var(--text)]">
                          {tech}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
