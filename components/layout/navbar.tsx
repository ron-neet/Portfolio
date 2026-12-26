"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Download, X } from "lucide-react";
import { siteConfig } from "@/data/site";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Pipeline", href: "#pipeline" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onResize = () => { if (window.innerWidth >= 1024) setOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    const el = document.getElementById(href.slice(1));
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      history.pushState(null, "", href);
    }
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#f5f1ec]/88 backdrop-blur-md border-b border-black/[0.06]" : "bg-transparent"}`}>
        <nav className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-12" aria-label="Primary">
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); go("#home"); }}
            className="group relative z-10 flex items-center gap-3"
            aria-label="Go to home"
          >
            <span className={`font-display text-[17px] font-700 tracking-[0.18em] uppercase transition-colors duration-300 ${scrolled || open ? "text-[#111]" : "text-white"}`}>
              Ronit<span className="text-[#7ee7c0]">.</span>
            </span>
          </a>

          <div className="hidden items-center gap-8 lg:flex">
            {links.map((l) => {
              const isActive = active === l.href.slice(1);
              return (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => { e.preventDefault(); go(l.href); }}
                  className={`relative font-display text-[15px] font-600 tracking-[0.14em] uppercase transition-colors duration-200 ${
                    scrolled
                      ? isActive ? "text-[#111]" : "text-[#66615b] hover:text-[#111]"
                      : isActive ? "text-white" : "text-white/78 hover:text-white"
                  }`}
                  aria-current={isActive ? "true" : undefined}
                >
                  {l.label}
                  {isActive && <span className={`absolute -bottom-2 left-0 h-px w-full ${scrolled ? "bg-[#111]" : "bg-white"}`} />}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <a
              href={siteConfig.cvPath}
              download={siteConfig.cvFileName}
              className={`hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-3 font-display text-[12px] font-700 tracking-[0.12em] uppercase transition-all duration-300 ${
                scrolled
                  ? "border border-[#111]/15 text-[#111] hover:bg-[#111] hover:text-white"
                  : "border border-white/35 text-white hover:bg-white hover:text-[#111]"
              }`}
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              CV
            </a>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((v) => !v)}
              className={`relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 ${
                open
                  ? "border-[#111]/15 bg-[#111] text-white"
                  : scrolled
                    ? "border-[#111]/15 text-[#111] hover:bg-[#111] hover:text-white"
                    : "border-white/35 text-white hover:bg-white hover:text-[#111]"
              }`}
            >
              {open ? <X className="h-5 w-5" /> : (
                <span className="flex flex-col gap-[5px]" aria-hidden="true">
                  <span className={`block h-[1.5px] w-5 ${open ? "bg-white" : "bg-current"}`} />
                  <span className={`block h-[1.5px] w-5 ${open ? "bg-white" : "bg-current"}`} />
                </span>
              )}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-40 bg-[#f5f1ec]"
          >
            <div className="mx-auto flex h-full max-w-[1600px] flex-col px-5 pt-28 pb-10 sm:px-8 lg:px-12">
              <div className="grid flex-1 gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
                <div>
                  <p className="section-label mb-8">Navigation</p>
                  <div className="flex flex-col">
                    {links.map((l, i) => (
                      <motion.a
                        key={l.href}
                        href={l.href}
                        onClick={(e) => { e.preventDefault(); go(l.href); }}
                        initial={reduce ? false : { opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: reduce ? 0 : 0.04 + i * 0.04, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="group flex items-baseline gap-5 border-b border-black/[0.08] py-4 sm:py-5"
                      >
                        <span className="font-display text-[12px] tracking-[0.16em] text-[#8a847d]">0{i + 1}</span>
                        <span className="font-display text-[clamp(2.2rem,7vw,5rem)] font-700 leading-[0.95] tracking-[-0.04em] text-[#111] transition-transform duration-300 group-hover:translate-x-3">
                          {l.label}
                        </span>
                      </motion.a>
                    ))}
                  </div>
                </div>
                <div className="lg:pb-4">
                  <p className="section-label mb-5">Get in touch</p>
                  <a href={`mailto:${siteConfig.email}`} className="block text-[15px] text-[#333] underline decoration-black/20 underline-offset-4 hover:decoration-[#7ee7c0]">
                    {siteConfig.email}
                  </a>
                  <p className="mt-3 text-[14px] text-[#6a6560]">{siteConfig.location}</p>
                  <div className="mt-8 flex flex-col gap-3">
                    {[
                      { label: "GitHub", href: siteConfig.github },
                      { label: "LinkedIn", href: siteConfig.linkedin },
                      { label: "Facebook", href: siteConfig.facebook },
                      { label: "Instagram", href: siteConfig.instagram },
                    ].map((s) => (
                      <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 text-[14px] text-[#333] hover:text-[#111]">
                        {s.label}
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#888] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#7ee7c0]" />
                      </a>
                    ))}
                  </div>
                  <a href={siteConfig.cvPath} download={siteConfig.cvFileName} className="btn-primary mt-8">
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download CV
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
