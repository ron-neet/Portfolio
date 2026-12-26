import { Reveal } from "@/components/ui/reveal";
import { skillCategories } from "@/data/site";

export function Skills() {
  return (
    <section id="skills" className="relative bg-[#f5f1ec] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="section-label">Skills</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="display-heading mt-6 text-[clamp(2.4rem,6.5vw,5.6rem)]">
                <span className="block">Tools &amp;</span>
                <span className="block text-[#6a6560]">expertise<span className="text-[#7ee7c0]">.</span></span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="max-w-[460px] text-[17px] leading-8 text-[#5f5a55] sm:text-[18px] lg:ml-auto">
              A practical stack shaped by real product work — from backend APIs and databases to deployment pipelines and infrastructure.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-px border border-black/[0.08] bg-black/[0.08] md:grid-cols-2 xl:grid-cols-5">
          {skillCategories.map((cat, i) => (
            <Reveal key={cat.title} delay={i * 0.04}>
              <div className="group h-full bg-[#f5f1ec] p-6 transition-colors duration-300 hover:bg-white sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-display text-[11px] tracking-[0.16em] text-[#8a847d]">0{i + 1}</span>
                  <span className="h-2 w-2 rounded-full bg-[#7ee7c0]/0 transition-colors duration-300 group-hover:bg-[#7ee7c0]" />
                </div>
                <h3 className="mt-8 font-display text-[20px] font-600 leading-[1.15] tracking-[-0.02em] text-[#111]">
                  {cat.title}
                </h3>
                <div className="mt-6 flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span key={skill} className="tag">{skill}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
