import { Reveal } from "@/components/ui/reveal";
import { experiences } from "@/data/site";

export function Experience() {
  return (
    <section id="experience" className="relative bg-[#f2eeea] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="section-label">Experience</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="display-heading mt-6 text-[clamp(2.4rem,6.5vw,5.6rem)]">
                <span className="block">Where I&apos;ve</span>
                <span className="block text-[#6a6560]">worked<span className="text-[#7ee7c0]">.</span></span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="max-w-[460px] text-[17px] leading-8 text-[#5f5a55] sm:text-[18px] lg:ml-auto">
              Hands-on experience building and shipping production systems — from backend APIs to deployment pipelines.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 space-y-0 border-t border-black/[0.1]">
          {experiences.map((exp, index) => (
            <Reveal key={`${exp.role}-${exp.period}`} delay={index * 0.06}>
              <article className="grid gap-8 border-b border-black/[0.1] py-10 lg:grid-cols-12 lg:gap-10 lg:py-12">
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-[11px] tracking-[0.16em] text-[#8a847d]">0{index + 1}</span>
                    <span className="h-px w-8 bg-black/10" />
                    <span className="font-display text-[11px] tracking-[0.12em] text-[#7a756f] uppercase">{exp.period}</span>
                  </div>
                  <h3 className="mt-5 font-display text-[32px] font-600 leading-[1.08] tracking-[-0.03em] text-[#111] sm:text-[40px]">
                    {exp.role}
                  </h3>
                  <p className="mt-4 text-[15px] text-[#333]">{exp.company}</p>
                  <p className="mt-1 text-[13px] text-[#77716b]">{exp.location}</p>
                  <span className="mt-5 inline-flex rounded-full border border-black/[0.1] bg-white/60 px-3 py-1.5 font-display text-[10px] font-600 tracking-[0.14em] text-[#555] uppercase">
                    {exp.type}
                  </span>
                </div>
                <div className="lg:col-span-8">
                  <p className="mb-5 font-display text-[11px] font-600 tracking-[0.18em] text-[#7a756f] uppercase">Key responsibilities</p>
                  <ul className="grid gap-x-10 gap-y-3 sm:grid-cols-2">
                    {exp.responsibilities.map((r) => (
                      <li key={r} className="flex gap-3 text-[15px] leading-7 text-[#55504a] sm:text-[16px]">
                        <span className="mt-[11px] h-1 w-1 flex-none rounded-full bg-[#7ee7c0]" aria-hidden="true" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
