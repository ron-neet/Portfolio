import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { aboutHighlights, siteConfig } from "@/data/site";

export function Overview() {
  return (
    <section id="overview" className="section-shell bg-[var(--bg-2)]">
      <div className="section-inner">
        <SectionHeader
          index="01"
          eyebrow="Professional Overview"
          title={
            <>
              <span className="block">I build scalable</span>
              <span className="block muted-word">digital experiences<span className="text-[var(--accent)]">.</span></span>
            </>
          }
          description={
            <p>{siteConfig.subheadline}</p>
          }
        />

        <Reveal delay={0.14}>
          <div className="mt-14 grid gap-8 border-y border-white/10 py-8 lg:grid-cols-12 lg:items-center">
            <p className="font-mono text-[11px] tracking-[0.18em] text-[var(--dim)] uppercase lg:col-span-3">
              Practice / Focus
            </p>
            <p className="text-[19px] leading-8 text-[var(--muted)] sm:text-[22px] sm:leading-9 lg:col-span-9">
              Software Developer specializing in full-stack development, backend engineering, and
              DevOps. Based in {siteConfig.location}, working across application code, data layers,
              and deployment workflows.
            </p>
          </div>
        </Reveal>

        <div className="mt-12">
          <Reveal>
            <p className="font-mono text-[10px] tracking-[0.18em] text-[var(--dim)] uppercase">
              Core disciplines
            </p>
          </Reveal>
          <div className="mt-4 divide-y divide-white/10 border-y border-white/10">
            {aboutHighlights.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.05}>
                <div className="group grid gap-3 py-6 transition-colors duration-300 hover:bg-white/[0.02] sm:grid-cols-12 sm:items-baseline sm:gap-8 sm:px-4">
                  <span className="font-mono text-[11px] text-[var(--accent)] sm:col-span-1">
                    0{i + 1}
                  </span>
                  <h3 className="font-display text-[22px] font-600 tracking-[-0.025em] text-[var(--text)] transition-colors group-hover:text-[var(--accent)] sm:col-span-4 sm:text-[26px]">
                    {item.title}
                  </h3>
                  <p className="max-w-[640px] text-[15px] leading-7 text-[var(--muted)] sm:col-span-7">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
