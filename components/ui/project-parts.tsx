import Image from "next/image";
import { ArrowUpRight, Expand, Github, Mail } from "lucide-react";
import { TechIcon } from "@/components/ui/tech-icon";
import { projectImages, siteConfig, type Project } from "@/data/site";

export function ProjectImage({
  project,
  index,
  aspect = "aspect-[4/3]",
  onOpen,
}: {
  project: Project;
  index: number;
  aspect?: string;
  onOpen?: () => void;
}) {
  const src = projectImages[project.name];
  const content = (
    <>
      {src ? (
        <Image
          src={src}
          alt={`${project.name} preview`}
          fill
          sizes="(max-width: 768px) 100vw, 55vw"
          className="object-cover grayscale-[0.35] contrast-[1.05] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-hover:grayscale-0"
        />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-t from-[#080A0C]/80 via-transparent to-[#080A0C]/20" />
      <div className="absolute top-4 left-4 flex items-center gap-3">
        <span className="border border-white/15 bg-[#080A0C]/75 px-2.5 py-1.5 font-mono text-[9px] tracking-[0.18em] text-[var(--accent)] uppercase backdrop-blur-sm">
          Case {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="absolute top-4 right-4 h-4 w-4 border-t border-r border-[var(--accent)]/60 transition-all duration-300 group-hover:h-7 group-hover:w-7 group-hover:border-[var(--accent-cyan)]" />
      <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-4 border-t border-white/15 pt-3">
        <p className="font-mono text-[10px] tracking-[0.16em] text-[var(--text)] uppercase">
          {project.imageLabel}
        </p>
        <span className="font-mono text-[9px] tracking-[0.14em] text-[var(--dim)] uppercase">
          / {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      {onOpen && (
        <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="border border-[var(--accent)]/70 bg-[#080A0C]/80 px-4 py-2 font-mono text-[10px] tracking-[0.16em] text-[var(--accent)] uppercase backdrop-blur-sm">
            View case details
          </span>
        </span>
      )}
    </>
  );

  if (onOpen) {
    return (
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View ${project.name} case details`}
        data-cursor="hover"
        className={`group/img relative ${aspect} block w-full overflow-hidden border border-white/10 bg-[var(--surface)] text-left transition-colors hover:border-[var(--accent)]/40 focus-visible:outline-none focus-visible:border-[var(--accent)]`}
      >
        {content}
      </button>
    );
  }

  return (
    <div className={`group/img relative ${aspect} overflow-hidden border border-white/10 bg-[var(--surface)]`}>
      {content}
    </div>
  );
}

export function ProjectDetails({
  project,
  index,
  titleClass = "text-[clamp(1.8rem,3.2vw,3rem)]",
  hideHeader = false,
  hideDescription = false,
  onOpen,
}: {
  project: Project;
  index: number;
  titleClass?: string;
  hideHeader?: boolean;
  hideDescription?: boolean;
  onOpen?: () => void;
}) {
  const requestLink = (subject: string) =>
    `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}`;

  return (
    <div className="flex flex-col">
      {!hideHeader && (
        <>
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
            <p className="font-mono text-[10px] tracking-[0.18em] text-[var(--accent)] uppercase">
              {project.context}
            </p>
            <span className="font-mono text-[10px] text-[var(--dim)]">
              / {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <h3 className={`mt-6 font-display font-600 leading-[1.06] tracking-[-0.035em] text-[var(--text)] ${titleClass}`}>
            {project.name}
          </h3>
        </>
      )}

      {!hideDescription && (
        <p className="mt-5 max-w-[640px] text-[16px] leading-8 text-[var(--muted)] sm:text-[17px]">
          {project.description}
        </p>
      )}

      <div className="mt-7">
        <p className="font-mono text-[10px] tracking-[0.18em] text-[var(--dim)] uppercase">
          Key features
        </p>
        <ul className="mt-4 space-y-2.5">
          {project.features.map((feature) => (
            <li key={feature} className="flex gap-3 text-[14px] leading-7 text-[var(--muted)] sm:text-[15px]">
              <span className="mt-[10px] h-1 w-1 flex-none bg-[var(--accent)]" aria-hidden="true" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-7 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <span key={tech} className="tag-dark inline-flex items-center gap-2">
            <TechIcon name={tech} className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
            <span>{tech}</span>
          </span>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-white/10 pt-5">
        {onOpen && (
          <button
            type="button"
            onClick={onOpen}
            data-cursor="hover"
            className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-[var(--accent)] uppercase transition-colors hover:text-[var(--accent-cyan)]"
          >
            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
            Case details
          </button>
        )}
        {project.github ? (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover-link"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span className="border-b border-white/20 pb-0.5 group-hover:border-[var(--accent)]">
              Source
            </span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ) : (
          <a
            href={requestLink(`Source request — ${project.name}`)}
            className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-[var(--dim)] uppercase transition-colors hover:text-[var(--accent)]"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            Source on request
          </a>
        )}
        {project.live ? (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="hover-link"
          >
            <span className="border-b border-white/20 pb-0.5 group-hover:border-[var(--accent)]">
              Live demo
            </span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ) : (
          <a
            href={requestLink(`Demo request — ${project.name}`)}
            className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-[var(--dim)] uppercase transition-colors hover:text-[var(--accent)]"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            Demo on request
          </a>
        )}
      </div>
    </div>
  );
}
