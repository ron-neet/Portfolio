import { ArrowUpRight, Download, Facebook, Github, Instagram, Linkedin } from "lucide-react";
import { siteConfig } from "@/data/site";

const nav = [
  { label: "Home", href: "#home" },
  { label: "Overview", href: "#overview" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "All Projects", href: "#all-projects" },
  { label: "Pipeline", href: "#pipeline" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10 bg-[#080A0C] px-5 pt-16 pb-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-12 pb-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <a href="#home" className="inline-flex items-center gap-3" aria-label="Go to home">
              <span className="relative flex h-10 w-10 items-center justify-center border border-white/15 bg-[var(--surface)] font-display text-[14px] font-bold text-[var(--text)]">
                {siteConfig.shortName}
                <span className="absolute -top-[3px] -right-[3px] h-[5px] w-[5px] bg-[var(--accent)]" />
              </span>
              <span className="font-display text-[20px] font-700 tracking-[-0.03em] text-[var(--text)] uppercase">
                Ronit<span className="text-[var(--accent)]">.</span>
              </span>
            </a>
            <p className="mt-6 max-w-[420px] text-[15px] leading-7 text-[var(--muted)]">
              Software developer building scalable backend systems, clean APIs, and dependable
              deployment workflows.
            </p>
            <a
              href={siteConfig.cvPath}
              download={siteConfig.cvFileName}
              className="btn-ghost mt-7"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
          </div>

          <div className="lg:col-span-3">
            <p className="font-mono text-[10px] tracking-[0.2em] text-[var(--dim)] uppercase">
              Navigate
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[14px] text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="font-mono text-[10px] tracking-[0.2em] text-[var(--dim)] uppercase">
              Connect
            </p>
            <div className="mt-5 space-y-3">
              {[
                { label: "GitHub", href: siteConfig.github },
                { label: "LinkedIn", href: siteConfig.linkedin },
                { label: "Facebook", href: siteConfig.facebook },
                { label: "Instagram", href: siteConfig.instagram },
                { label: "Email", href: `mailto:${siteConfig.email}` },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-2 text-[14px] text-[var(--muted)] transition-colors hover:text-[var(--text)]"
                >
                  <span>{s.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--dim)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                </a>
              ))}
            </div>
            <div className="mt-7 flex items-center gap-2.5">
              {[
                { href: siteConfig.github, label: "GitHub", icon: Github },
                { href: siteConfig.linkedin, label: "LinkedIn", icon: Linkedin },
                { href: siteConfig.facebook, label: "Facebook", icon: Facebook },
                { href: siteConfig.instagram, label: "Instagram", icon: Instagram },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="inline-flex h-10 w-10 items-center justify-center border border-white/12 text-[var(--muted)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 pt-6 font-mono text-[11px] tracking-[0.08em] text-[var(--dim)] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} {siteConfig.name}. Built with care.</p>
          <p className="uppercase">{siteConfig.location}</p>
        </div>
      </div>
    </footer>
  );
}
