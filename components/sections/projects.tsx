import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { projects, type Project } from "@/data/site";

const projectImages: Record<string, string> = {
  "Learning Management System": "/images/projects/lms.jpg",
  "School Management System": "/images/projects/sms.jpg",
  "Salon Web Application": "/images/projects/salon.jpg",
  "E-commerce Platform – Softix Shop": "/images/projects/shop.jpg",
  "Personal Finance Tracker": "/images/projects/finance.jpg",
  "Blog Application (Backend)": "/images/projects/blog.jpg",
  "Smart Finance Manager": "/images/projects/smart-finance.jpg",
};

function ProjectPreview({ project, index }: { project: Project; index: number }) {
  const src = projectImages[project.name];
  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-[#d8d2ca]">
      {src ? (
        <Image
          src={src}
          alt={`${project.name} preview`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#1f2238] to-[#3a3f72]" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/0 opacity-70 transition-opacity duration-500 group-hover:opacity-90" />
      <div className="absolute top-5 left-5 flex items-center gap-3">
        <span className="bg-white/92 px-3 py-2 font-display text-[10px] font-600 tracking-[0.16em] text-[#111] uppercase backdrop-blur-sm">Case study</span>
        <span className="font-display text-[10px] tracking-[0.14em] text-white/85 uppercase">0{index + 1}</span>
      </div>
      <div className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/15 text-white backdrop-blur-sm transition-all duration-500 group-hover:scale-110 group-hover:bg-white group-hover:text-[#111]">
        <ArrowUpRight className="h-4 w-4" />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        <p className="font-display text-[11px] tracking-[0.16em] text-white/72 uppercase">{project.imageLabel}</p>
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative bg-[#f5f1ec] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="section-label">Selected projects</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="display-heading mt-6 text-[clamp(2.4rem,6.5vw,5.8rem)]">
                <span className="block">Work that</span>
                <span className="block text-[#6a6560]">ships<span className="text-[#7ee7c0]">.</span></span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-4">
            <p className="max-w-[420px] text-[17px] leading-8 text-[#5f5a55] sm:text-[18px] lg:ml-auto">
              A selection of backend and full-stack systems built with practical architecture, security, and performance in mind.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.name} delay={index * 0.05}>
              <article className="group">
                <ProjectPreview project={project} index={index} />
                <div className="mt-6 flex items-start justify-between gap-6 border-b border-black/[0.1] pb-5">
                  <div>
                    <p className="font-display text-[10px] font-600 tracking-[0.18em] text-[#7a756f] uppercase">{project.context}</p>
                    <h3 className="mt-3 font-display text-[32px] font-600 leading-[1.06] tracking-[-0.03em] text-[#111] sm:text-[40px]">
                      {project.name}
                    </h3>
                  </div>
                  <span className="mt-1 hidden font-display text-[11px] tracking-[0.14em] text-[#8a847d] sm:block">/{String(index + 1).padStart(2, "0")}</span>
                </div>
                <p className="mt-5 max-w-[640px] text-[16px] leading-8 text-[#5f5a55] sm:text-[17px]">{project.description}</p>

                <div className="mt-5">
                  <ul className="space-y-2.5">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex gap-3 text-[14px] leading-7 text-[#66605a] sm:text-[15px]">
                        <span className="mt-[9px] h-1 w-1 flex-none rounded-full bg-[#7ee7c0]" aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tag text-[12px]">{tech}</span>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-5">
                  {project.github ? (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="group/link inline-flex items-center gap-2 font-display text-[12px] font-600 tracking-[0.08em] text-[#111] uppercase">
                      <Github className="h-4 w-4" />
                      <span className="border-b border-black/20 pb-0.5 group-hover/link:border-[#7ee7c0]">Source</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 font-display text-[11px] tracking-[0.08em] text-[#8a847d] uppercase">
                      <Github className="h-4 w-4" />
                      Source on request
                    </span>
                  )}
                  {project.live ? (
                    <a href={project.live} target="_blank" rel="noopener noreferrer" className="group/link inline-flex items-center gap-2 font-display text-[12px] font-600 tracking-[0.08em] text-[#111] uppercase">
                      <span className="border-b border-black/20 pb-0.5 group-hover/link:border-[#7ee7c0]">Live demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="font-display text-[11px] tracking-[0.08em] text-[#8a847d] uppercase">Demo on request</span>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
