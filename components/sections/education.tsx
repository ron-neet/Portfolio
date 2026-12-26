import { Award, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { certification, education } from "@/data/site";

export function Education() {
  return (
    <section id="education" className="relative bg-[#f2eeea] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="section-label">Education</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="display-heading mt-6 text-[clamp(2.2rem,5.8vw,5rem)]">
                <span className="block">Foundation &amp;</span>
                <span className="block text-[#6a6560]">growth<span className="text-[#7ee7c0]">.</span></span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="max-w-[420px] text-[15px] leading-8 text-[#5f5a55] lg:ml-auto">
              Academic grounding and continuous learning that support my engineering work.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal delay={0.05}>
            <article className="group h-full border border-black/[0.08] bg-[#f5f1ec] p-7 transition-all duration-300 hover:bg-white sm:p-9">
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-black/[0.1] bg-white text-[#111]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <span className="font-display text-[11px] tracking-[0.16em] text-[#8a847d]">01</span>
              </div>
              <p className="mt-8 font-display text-[11px] font-600 tracking-[0.2em] text-[#7a756f] uppercase">Degree</p>
              <h3 className="mt-4 font-display text-[28px] font-600 leading-[1.12] tracking-[-0.03em] text-[#111] sm:text-[34px]">
                {education.degree}
              </h3>
              <div className="mt-8 space-y-2 border-t border-black/[0.08] pt-6">
                <p className="text-[16px] font-medium text-[#222]">{education.institution}</p>
                <p className="text-[14px] leading-7 text-[#66605a]">{education.university}</p>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.1}>
            <article className="group h-full border border-black/[0.08] bg-[#f5f1ec] p-7 transition-all duration-300 hover:bg-white sm:p-9">
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-black/[0.1] bg-white text-[#111]">
                  <Award className="h-5 w-5" />
                </div>
                <span className="font-display text-[11px] tracking-[0.16em] text-[#8a847d]">02</span>
              </div>
              <p className="mt-8 font-display text-[11px] font-600 tracking-[0.2em] text-[#7a756f] uppercase">Certification</p>
              <h3 className="mt-4 font-display text-[28px] font-600 leading-[1.12] tracking-[-0.03em] text-[#111] sm:text-[34px]">
                {certification.name}
              </h3>
              <div className="mt-8 space-y-2 border-t border-black/[0.08] pt-6">
                <p className="text-[16px] font-medium text-[#222]">{certification.issuer}</p>
                <p className="text-[14px] leading-7 text-[#66605a]">Foundational understanding of AWS cloud concepts, services, security, and pricing.</p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
