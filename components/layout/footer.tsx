import { ArrowUpRight, Download, Facebook, Github, Instagram, Linkedin } from "lucide-react";
import { siteConfig } from "@/data/site";

const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[#111] px-5 py-14 text-white sm:px-8 lg:px-12 lg:py-16">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-12 border-b border-white/10 pb-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="font-display text-[42px] font-700 leading-[0.9] tracking-[-0.04em] sm:text-[56px]">
              RONIT<span className="text-[#7ee7c0]">.</span>
            </p>
            <p className="mt-6 max-w-[420px] text-[15px] leading-7 text-white/62">
              Software developer building scalable backend systems, clean APIs, and dependable deployment workflows.
            </p>
            <a href={siteConfig.cvPath} download={siteConfig.cvFileName} className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 font-display text-[11px] font-600 tracking-[0.14em] uppercase text-white transition-all hover:bg-white hover:text-[#111]">
              <Download className="h-4 w-4" />
              Download CV
            </a>
          </div>

          <div className="lg:col-span-3">
            <p className="font-display text-[11px] font-600 tracking-[0.2em] text-white/40 uppercase">Navigate</p>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-[14px] text-white/72 transition-colors hover:text-white">{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="font-display text-[11px] font-600 tracking-[0.2em] text-white/40 uppercase">Connect</p>
            <div className="mt-5 space-y-3">
              {[
                { label: "GitHub", href: siteConfig.github },
                { label: "LinkedIn", href: siteConfig.linkedin },
                { label: "Facebook", href: siteConfig.facebook },
                { label: "Instagram", href: siteConfig.instagram },
                { label: "Email", href: `mailto:${siteConfig.email}` },
              ].map((s) => (
                <a key={s.label} href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined} className="group flex items-center gap-2 text-[14px] text-white/72 transition-colors hover:text-white">
                  <span>{s.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-white/35 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#7ee7c0]" />
                </a>
              ))}
            </div>
            <div className="mt-8 flex items-center gap-3">
              {[
                { href: siteConfig.github, label: "GitHub", icon: Github },
                { href: siteConfig.linkedin, label: "LinkedIn", icon: Linkedin },
                { href: siteConfig.facebook, label: "Facebook", icon: Facebook },
                { href: siteConfig.instagram, label: "Instagram", icon: Instagram },
              ].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#7ee7c0] hover:text-white">
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-white/38">&copy; {year} {siteConfig.name}. Built with care.</p>
          <p className="font-display text-[10px] tracking-[0.18em] text-white/28 uppercase">Kathmandu, Nepal</p>
        </div>
      </div>
    </footer>
  );
}
