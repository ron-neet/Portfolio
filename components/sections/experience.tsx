import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { experiences } from "@/data/site";

export function Experience() {
  return (
    <section id="experience" className="section-shell bg-[var(--bg)]">
      <div className="section-inner">
        <SectionHeader
          index="07"
          eyebrow="Professional Experience"
          title={
            <>
              <span className="block">Where I&apos;ve</span>
              <span className="block muted-word">
                worked<span className="text-[var(--accent)]">.</span>
              </span>
            </>
          }
          description={
            <p>
              Hands-on experience building and shipping production systems — from backend APIs to
              deployment pipelines.
            </p>
          }
        />

        <div className="relative mt-16 border-l border-white/10 pl-6 sm:pl-10">
          {experiences.map((exp, index) => (
            <Reveal key={`${exp.role}-${exp.period}`} delay={index * 0.06}>
              <article className="group relative pb-16 last:pb-0">
                <span
                  className="absolute -left-[31px] top-2 h-3 w-3 rotate-45 border border-[var(--accent)] bg-[var(--bg)] transition-colors group-hover:bg-[var(--accent)] sm:-left-[47px]"
                  aria-hidden="true"
                />
                <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] tracking-[0.16em] text-[var(--muted)] uppercase">
                  <span className="border border-white/15 px-2.5 py-1 text-[var(--accent)]">
                    0{index + 1}
                  </span>
                  <span>{exp.period}</span>
                  <span className="text-[var(--dim)]">·</span>
                  <span className="text-[var(--dim)]">{exp.type}</span>
                </div>

                <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className="lg:col-span-5">
                    <h3 className="font-display text-[clamp(1.8rem,3.2vw,2.8rem)] font-600 leading-[1.08] tracking-[-0.035em] text-[var(--text)]">
                      {exp.role}
                    </h3>
                    <p className="mt-4 text-[17px] font-medium text-[var(--text)]">{exp.company}</p>
                    <p className="mt-1 font-mono text-[11px] tracking-[0.08em] text-[var(--dim)] uppercase">
                      {exp.location}
                    </p>
                  </div>

                  <div className="lg:col-span-7">
                    <p className="font-mono text-[10px] tracking-[0.18em] text-[var(--dim)] uppercase">
                      Key responsibilities
                    </p>
                    <ul className="mt-5 grid gap-x-10 gap-y-3 sm:grid-cols-2">
                      {exp.responsibilities.map((r) => (
                        <li
                          key={r}
                          className="flex gap-3 border-b border-white/[0.06] pb-3 text-[14px] leading-7 text-[var(--muted)] sm:text-[15px]"
                        >
                          <span className="mt-[11px] h-1 w-1 flex-none bg-[var(--accent)]" aria-hidden="true" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
