import { Award, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { certification, education } from "@/data/site";

export function Education() {
  return (
    <section id="education" className="section-shell bg-[var(--bg-2)]">
      <div className="section-inner">
        <SectionHeader
          index="08"
          eyebrow="Education"
          title={
            <>
              <span className="block">Foundation &amp;</span>
              <span className="block muted-word">
                growth<span className="text-[var(--accent)]">.</span>
              </span>
            </>
          }
          description={
            <p>
              Academic grounding and continuous learning that support my engineering work.
            </p>
          }
        />

        <Reveal delay={0.08}>
          <article className="mt-14 grid gap-8 border-y border-white/10 py-10 lg:grid-cols-12 lg:items-center lg:py-14">
            <div className="flex items-center gap-5 lg:col-span-4">
              <span className="flex h-14 w-14 flex-none items-center justify-center border border-[var(--accent)]/35 bg-[var(--accent)]/[0.06] text-[var(--accent)]">
                <GraduationCap className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[10px] tracking-[0.18em] text-[var(--accent)] uppercase">
                  Degree / 01
                </p>
                <p className="mt-1 font-mono text-[10px] tracking-[0.12em] text-[var(--dim)] uppercase">
                  Academic qualification
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <h3 className="font-display text-[clamp(1.8rem,3.4vw,3rem)] font-600 leading-[1.08] tracking-[-0.035em] text-[var(--text)]">
                {education.degree}
              </h3>
              <div className="mt-8 grid gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-[var(--dim)] uppercase">
                    Institution
                  </p>
                  <p className="mt-2 text-[17px] font-medium text-[var(--text)]">
                    {education.institution}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-[var(--dim)] uppercase">
                    University
                  </p>
                  <p className="mt-2 text-[16px] leading-7 text-[var(--muted)]">
                    {education.university}
                  </p>
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

export function Certifications() {
  return (
    <section id="certifications" className="section-shell bg-[var(--bg)]">
      <div className="section-inner">
        <SectionHeader
          index="09"
          eyebrow="Certifications & Achievements"
          title={
            <>
              <span className="block">Credited</span>
              <span className="block muted-word">
                learning<span className="text-[var(--accent)]">.</span>
              </span>
            </>
          }
          description={
            <p>
              Professional learning and credentials supporting cloud and infrastructure work.
            </p>
          }
        />

        <Reveal delay={0.08}>
          <article className="mt-14 grid gap-8 border-y border-white/10 py-10 lg:grid-cols-12 lg:items-center lg:py-14">
            <div className="flex items-center gap-5 lg:col-span-4">
              <span className="flex h-14 w-14 flex-none items-center justify-center border border-[var(--accent-cyan)]/35 bg-[var(--accent-cyan)]/[0.06] text-[var(--accent-cyan)]">
                <Award className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[10px] tracking-[0.18em] text-[var(--accent)] uppercase">
                  Certification / 01
                </p>
                <p className="mt-1 font-mono text-[10px] tracking-[0.12em] text-[var(--dim)] uppercase">
                  Cloud fundamentals
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <h3 className="font-display text-[clamp(1.8rem,3.4vw,3rem)] font-600 leading-[1.08] tracking-[-0.035em] text-[var(--text)]">
                {certification.name}
              </h3>
              <div className="mt-8 grid gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-[var(--dim)] uppercase">
                    Issuer
                  </p>
                  <p className="mt-2 text-[17px] font-medium text-[var(--text)]">
                    {certification.issuer}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-[var(--dim)] uppercase">
                    Scope
                  </p>
                  <p className="mt-2 text-[15px] leading-7 text-[var(--muted)]">
                    Foundational understanding of AWS cloud concepts, services, security, and
                    pricing.
                  </p>
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
